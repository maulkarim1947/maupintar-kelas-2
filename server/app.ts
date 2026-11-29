import express from 'express';
import { SUBJECT_MAP } from '../src/content/subjects.ts';
import type { CheatStatus, ExamDraft, ExamResultRecord, SubjectId } from '../src/types.ts';
import {
  getEffectiveAppsScriptUrl,
  getEffectiveDriveFolderUrl,
  getEffectiveSpreadsheetId,
  getEffectiveSpreadsheetUrl,
  GOOGLE_APPS_SCRIPT_TEMPLATE,
  sendResultToAppsScript,
  testAppsScriptConnection,
  validateAppsScriptUrl,
} from './appsScript.ts';
import {
  claimInitialPasscode,
  getPasscodeMode,
  issueTeacherToken,
  requireTeacherAuth,
  verifyTeacherPasscode,
} from './auth.ts';
import { readStore, writeStore } from './storage.ts';

function computeCheatStatus(total: number): CheatStatus {
  if (total <= 0) return 'Jujur Penuh';
  if (total <= 2) return 'Perlu Perhatian';
  return 'Pelanggaran Fokus';
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'maupintar-sas-kelas2' });
  });

  // --- PUBLIC STUDENT ROUTES (NO GOOGLE LOGIN / PASSCODE REQUIRED) ---

  app.post('/api/sessions/draft', (req, res) => {
    const draft = req.body as Partial<ExamDraft>;
    if (
      !draft ||
      typeof draft.sessionId !== 'string' ||
      !draft.sessionId.trim() ||
      typeof draft.studentName !== 'string' ||
      typeof draft.subjectId !== 'string'
    ) {
      res.status(400).json({ error: 'Data draf sesi tidak valid.' });
      return;
    }

    const store = readStore();
    store.drafts[draft.sessionId] = {
      ...(draft as ExamDraft),
      updatedAt: new Date().toISOString(),
    };

    // Prune old drafts (> 24 hours) so storage stays tidy
    const cutoff = Date.now() - 1000 * 60 * 60 * 24;
    for (const [sid, d] of Object.entries(store.drafts)) {
      const t = Date.parse(d.updatedAt || '');
      if (!Number.isNaN(t) && t < cutoff) {
        delete store.drafts[sid];
      }
    }

    writeStore(store);
    res.json({ ok: true, savedAt: store.drafts[draft.sessionId].updatedAt });
  });

  app.get('/api/sessions/draft/:sessionId', (req, res) => {
    const sessionId = String(req.params.sessionId || '').trim();
    if (!sessionId) {
      res.status(400).json({ error: 'ID sesi tidak valid.' });
      return;
    }
    const store = readStore();
    const draft = store.drafts[sessionId];
    if (!draft) {
      res.status(404).json({ error: 'Draf sesi tidak ditemukan.' });
      return;
    }
    res.json({ ok: true, draft });
  });

  app.post('/api/results', async (req, res) => {
    const body = req.body as Partial<ExamResultRecord>;
    if (
      !body ||
      typeof body.sessionId !== 'string' ||
      !body.sessionId.trim() ||
      typeof body.studentName !== 'string' ||
      !body.studentName.trim() ||
      typeof body.className !== 'string' ||
      !body.className.trim() ||
      typeof body.subjectId !== 'string'
    ) {
      res.status(400).json({ error: 'Data hasil ujian tidak lengkap.' });
      return;
    }

    const subjectMeta = SUBJECT_MAP[body.subjectId as SubjectId];
    if (!subjectMeta) {
      res.status(400).json({ error: 'Mata pelajaran tidak dikenali.' });
      return;
    }

    const store = readStore();
    const existing = store.results.find((r) => r.sessionId === body.sessionId);
    if (existing) {
      res.json({ ok: true, result: existing, duplicate: true });
      return;
    }

    const tabBlur = Math.max(0, Number(body.cheats?.tabBlur || 0));
    const screenResize = Math.max(0, Number(body.cheats?.screenResize || 0));
    const shortcutCopy = Math.max(0, Number(body.cheats?.shortcutCopy || 0));
    const totalCheats = tabBlur + screenResize + shortcutCopy;
    const score = Math.max(0, Math.min(100, Math.round(Number(body.score || 0))));

    const record: ExamResultRecord = {
      sessionId: body.sessionId.trim(),
      submittedAt: body.submittedAt || new Date().toISOString(),
      studentName: body.studentName.trim().slice(0, 80),
      className: body.className.trim().slice(0, 24),
      subjectId: subjectMeta.id,
      subjectName: subjectMeta.name,
      mode: body.mode === 'latihan' ? 'latihan' : 'simulasi',
      totalQuestions: Math.max(1, Number(body.totalQuestions || 30)),
      correctCount: Math.max(0, Number(body.correctCount || 0)),
      score,
      kkmStatus: score >= 75 ? 'Tuntas KKM 75' : 'Belum Tuntas (<75)',
      correctQuestionNumbers: Array.isArray(body.correctQuestionNumbers)
        ? body.correctQuestionNumbers.map(Number).filter((n) => !Number.isNaN(n))
        : [],
      wrongQuestionNumbers: Array.isArray(body.wrongQuestionNumbers)
        ? body.wrongQuestionNumbers.map(Number).filter((n) => !Number.isNaN(n))
        : [],
      totalCheats,
      cheats: { tabBlur, screenResize, shortcutCopy },
      cheatStatus: computeCheatStatus(totalCheats),
      appsScriptSynced: false,
      sheetsSynced: false,
    };

    // Attempt 24-hour Apps Script sync (max 8s timeout)
    const syncResult = await sendResultToAppsScript(record);
    record.appsScriptSynced = syncResult.ok;
    if (!syncResult.ok && syncResult.error) {
      record.appsScriptError = syncResult.error;
    }

    store.results.unshift(record);
    delete store.drafts[record.sessionId];
    writeStore(store);

    // Auto-flush any past unsynced records in the background if Apps Script is reachable
    if (syncResult.ok) {
      const pending = store.results.filter((r) => !r.appsScriptSynced && r.sessionId !== record.sessionId);
      if (pending.length > 0) {
        (async () => {
          for (const item of pending.slice(0, 5)) {
            const outcome = await sendResultToAppsScript(item);
            if (outcome.ok) {
              item.appsScriptSynced = true;
              delete item.appsScriptError;
            }
          }
          writeStore(store);
        })().catch(() => {});
      }
    }

    res.json({ ok: true, result: record });
  });

  // --- TEACHER AUTH ROUTES ---

  app.get('/api/teacher/auth-status', (_req, res) => {
    res.json({
      ok: true,
      configured: true,
    });
  });

  app.post('/api/teacher/setup-passcode', (req, res) => {
    const passcode = String((req.body as { passcode?: string })?.passcode || '');
    const claimed = claimInitialPasscode(passcode);
    if (!claimed.ok) {
      res.status(400).json({ error: claimed.error || 'Gagal menyimpan sandi awal.' });
      return;
    }
    const { token, expiresAt } = issueTeacherToken();
    res.json({ ok: true, token, expiresAt });
  });

  app.post('/api/teacher/login', (req, res) => {
    const passcode = String((req.body as { passcode?: string })?.passcode || '');
    if (!verifyTeacherPasscode(passcode)) {
      res.status(401).json({ error: 'Passcode guru salah.' });
      return;
    }
    const { token, expiresAt } = issueTeacherToken();
    res.json({ ok: true, token, expiresAt });
  });

  // --- PROTECTED TEACHER ROUTES ---

  app.get('/api/teacher/results', requireTeacherAuth, (_req, res) => {
    const store = readStore();
    const envUrl = (process.env.APPS_SCRIPT_URL || '').trim();
    const effectiveUrl = getEffectiveAppsScriptUrl();
    const spreadsheetId = getEffectiveSpreadsheetId();
    const spreadsheetUrl = getEffectiveSpreadsheetUrl();
    const driveFolderUrl = getEffectiveDriveFolderUrl();
    res.json({
      ok: true,
      results: store.results,
      settings: {
        appsScriptUrl: effectiveUrl,
        hasEnvAppsScriptUrl: envUrl.length > 0,
        spreadsheetId,
        spreadsheetUrl,
        driveFolderUrl,
        appsScriptTemplate: GOOGLE_APPS_SCRIPT_TEMPLATE,
      },
    });
  });

  app.post('/api/teacher/settings', requireTeacherAuth, (req, res) => {
    const body = req.body as {
      appsScriptUrl?: string;
      spreadsheetId?: string;
      spreadsheetUrl?: string;
    };
    const store = readStore();

    if (typeof body.appsScriptUrl === 'string') {
      const trimmed = body.appsScriptUrl.trim();
      if (trimmed === '') {
        store.config.appsScriptUrlOverride = '';
      } else {
        const check = validateAppsScriptUrl(trimmed);
        if (!check.valid) {
          res.status(400).json({ error: check.error });
          return;
        }
        store.config.appsScriptUrlOverride = check.url;
      }
    }

    if (typeof body.spreadsheetId === 'string' && body.spreadsheetId.trim()) {
      store.config.spreadsheetId = body.spreadsheetId.trim();
    }
    if (typeof body.spreadsheetUrl === 'string' && body.spreadsheetUrl.trim()) {
      store.config.spreadsheetUrl = body.spreadsheetUrl.trim();
    }

    writeStore(store);
    res.json({
      ok: true,
      appsScriptUrl: getEffectiveAppsScriptUrl(),
      spreadsheetId: getEffectiveSpreadsheetId(),
      spreadsheetUrl: getEffectiveSpreadsheetUrl(),
    });
  });

  app.post('/api/teacher/test-apps-script', requireTeacherAuth, async (req, res) => {
    const candidate = String((req.body as { url?: string })?.url || getEffectiveAppsScriptUrl());
    const result = await testAppsScriptConnection(candidate);
    res.status(result.ok ? 200 : 400).json(result);
  });

  app.post('/api/teacher/send-test-row', requireTeacherAuth, async (_req, res) => {
    const testSessionId = `uji-koneksi-${Date.now()}`;
    const testRecord: ExamResultRecord = {
      sessionId: testSessionId,
      submittedAt: new Date().toISOString(),
      studentName: 'Guru MauPintar (Uji Sistem)',
      className: '2A',
      subjectId: 'matematika',
      subjectName: 'Matematika',
      mode: 'simulasi',
      totalQuestions: 30,
      correctCount: 30,
      score: 100,
      kkmStatus: 'Tuntas KKM 75',
      correctQuestionNumbers: [1, 2, 3, 4, 5],
      wrongQuestionNumbers: [],
      totalCheats: 0,
      cheats: { tabBlur: 0, screenResize: 0, shortcutCopy: 0 },
      cheatStatus: 'Jujur Penuh',
      appsScriptSynced: false,
      sheetsSynced: false,
    };

    const outcome = await sendResultToAppsScript(testRecord);
    if (outcome.ok) {
      res.json({
        ok: true,
        sessionId: testSessionId,
        message: 'Baris uji coba berhasil ditulis langsung ke Google Spreadsheet Anda!',
      });
    } else {
      res.status(400).json({
        ok: false,
        error: outcome.error || 'Gagal mengirim baris uji coba ke Google Apps Script.',
      });
    }
  });

  app.post('/api/teacher/sync-apps-script', requireTeacherAuth, async (_req, res) => {
    const store = readStore();
    const pending = store.results.filter((r) => !r.appsScriptSynced);
    let syncedCount = 0;
    let lastError = '';

    for (const item of pending) {
      const outcome = await sendResultToAppsScript(item);
      if (outcome.ok) {
        item.appsScriptSynced = true;
        delete item.appsScriptError;
        syncedCount++;
      } else if (outcome.error) {
        item.appsScriptError = outcome.error;
        lastError = outcome.error;
      }
    }

    writeStore(store);
    res.json({
      ok: syncedCount === pending.length,
      attempted: pending.length,
      syncedCount,
      error: lastError || undefined,
      results: store.results,
    });
  });

  app.post('/api/teacher/merge-sheets', requireTeacherAuth, (req, res) => {
    const body = req.body as {
      incomingRecords?: ExamResultRecord[];
      pushedSessionIds?: string[];
      spreadsheetId?: string;
      spreadsheetUrl?: string;
    };
    const store = readStore();
    const existingIds = new Set(store.results.map((r) => r.sessionId));

    if (Array.isArray(body.pushedSessionIds)) {
      const pushedSet = new Set(body.pushedSessionIds.map(String));
      for (const r of store.results) {
        if (pushedSet.has(r.sessionId)) {
          r.sheetsSynced = true;
        }
      }
    }

    let addedFromSheet = 0;
    if (Array.isArray(body.incomingRecords)) {
      for (const rec of body.incomingRecords) {
        if (!rec || !rec.sessionId || existingIds.has(rec.sessionId)) continue;
        existingIds.add(rec.sessionId);
        store.results.push({
          ...rec,
          sheetsSynced: true,
        });
        addedFromSheet++;
      }
    }

    // Sort newest first
    store.results.sort(
      (a, b) => Date.parse(b.submittedAt || '') - Date.parse(a.submittedAt || '')
    );

    if (typeof body.spreadsheetId === 'string' && body.spreadsheetId.trim()) {
      store.config.spreadsheetId = body.spreadsheetId.trim();
    }
    if (typeof body.spreadsheetUrl === 'string' && body.spreadsheetUrl.trim()) {
      store.config.spreadsheetUrl = body.spreadsheetUrl.trim();
    }

    writeStore(store);
    res.json({
      ok: true,
      addedFromSheet,
      results: store.results,
    });
  });

  return app;
}
