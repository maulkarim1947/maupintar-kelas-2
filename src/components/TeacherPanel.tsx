import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FilePlus2,
  Filter,
  KeyRound,
  LogOut,
  Printer,
  RefreshCw,
  Server,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { SUBJECTS } from '../content/subjects.ts';
import { ALL_QUESTIONS } from '../content/bankSoal.ts';
import { MATERI_INTI_LIST } from '../content/materiInti.ts';
import { downloadCompletePrintModule } from '../utils/printModuleGenerator.ts';
import {
  resultToSheetRow,
  SHEETS_HEADERS_15,
  type ExamResultRecord,
  type SubjectId,
} from '../types.ts';
import {
  createMauPintarSpreadsheet,
  findOrCreateMauPintarSpreadsheet,
  getInMemoryGoogleToken,
  getSpreadsheetMetadata,
  initTeacherGoogleAuth,
  pushUnsyncedRecordsToSpreadsheet,
  readRecordsFromSpreadsheet,
  signInTeacherWithGoogle,
  signOutTeacherGoogle,
  type SpreadsheetInfo,
} from '../utils/googleWorkspace.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';
import { QuestionVisuals } from './QuestionVisuals.tsx';

const TEACHER_AVATAR = '/src/assets/images/minecraft_teacher_avatar_1795923552511.jpg';

type DateRangePreset = 'all' | 'today' | '7d' | '30d' | 'custom';

interface PendingConfirmAction {
  title: string;
  description: string;
  confirmLabel: string;
  run: () => Promise<void>;
}

export const TeacherPanel: React.FC = () => {
  // Teacher HMAC session token (kept in memory only)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'loading' | 'needs_setup' | 'env' | 'claimed'>('loading');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeConfirm, setPasscodeConfirm] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Results & settings state
  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [appsScriptUrl, setAppsScriptUrl] = useState('');
  const [hasEnvAppsScriptUrl, setHasEnvAppsScriptUrl] = useState(false);
  const [appsScriptTemplate, setAppsScriptTemplate] = useState('');
  const [showScriptCode, setShowScriptCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [appsStatusMsg, setAppsStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [appsBusy, setAppsBusy] = useState(false);

  // Google Workspace Drive + Sheets state (token in memory only)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleTokenReady, setGoogleTokenReady] = useState(false);
  const [sheetInfo, setSheetInfo] = useState<SpreadsheetInfo | null>(null);
  const [savedSpreadsheetId, setSavedSpreadsheetId] = useState('');
  const [savedSpreadsheetUrl, setSavedSpreadsheetUrl] = useState('');
  const [driveFolderUrl, setDriveFolderUrl] = useState('');
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleStatusMsg, setGoogleStatusMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [confirmModal, setConfirmModal] = useState<PendingConfirmAction | null>(null);
  const [testRowBusy, setTestRowBusy] = useState(false);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [showExplanationBank, setShowExplanationBank] = useState(false);
  const [teacherSubjectFilter, setTeacherSubjectFilter] = useState<SubjectId>('bahasa-indonesia');

  // Analytics Filters & Table State
  const [searchText, setSearchText] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [datePreset, setDatePreset] = useState<DateRangePreset>('all');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  useEffect(() => {
    soundEngine.setCurrentContext(
      'Panel Guru MauPintar. Masukkan passcode guru untuk membuka analitik nilai, pengaturan Apps Script 24 jam, dan sinkronisasi Google Sheets.',
      'id-ID',
      false
    );
  }, []);

  useEffect(() => {
    fetch('/api/teacher/auth-status')
      .then((r) => r.json())
      .then((data: { mode?: 'needs_setup' | 'env' | 'claimed' }) => {
        setAuthMode(data.mode || 'env');
      })
      .catch(() => {
        setAuthMode('env');
      });
  }, []);

  useEffect(() => {
    const unsub = initTeacherGoogleAuth(
      (user) => {
        setGoogleUser(user);
        setGoogleTokenReady(Boolean(getInMemoryGoogleToken()));
      },
      () => {
        setGoogleUser(null);
        setGoogleTokenReady(false);
      }
    );
    return () => unsub();
  }, []);

  const fetchTeacherData = useCallback(async (token: string) => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/teacher/results', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setTeacherToken(null);
        setAuthError('Sesi guru berakhir. Silakan masuk kembali.');
        return;
      }
      const data = (await res.json()) as {
        results?: ExamResultRecord[];
        settings?: {
          appsScriptUrl?: string;
          hasEnvAppsScriptUrl?: boolean;
          spreadsheetId?: string;
          spreadsheetUrl?: string;
          driveFolderUrl?: string;
          appsScriptTemplate?: string;
        };
      };
      setResults(data.results || []);
      if (data.settings) {
        const defaultAppsScriptUrl =
          'https://script.google.com/macros/s/AKfycbzIV4lJi6OodT5ZOEVpc0bUr0Bh0Nsw2cAasjNevqOJmPJdc_yD4uypU50zlUwH-dYpWw/exec';
        const defaultSpreadsheetId = '1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U';
        const defaultSpreadsheetUrl =
          'https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit';
        const defaultDriveFolderUrl = 'https://drive.google.com/drive/my-drive';

        setAppsScriptUrl(data.settings.appsScriptUrl || defaultAppsScriptUrl);
        setHasEnvAppsScriptUrl(Boolean(data.settings.hasEnvAppsScriptUrl));
        setSavedSpreadsheetId(data.settings.spreadsheetId || defaultSpreadsheetId);
        setSavedSpreadsheetUrl(data.settings.spreadsheetUrl || defaultSpreadsheetUrl);
        setDriveFolderUrl(data.settings.driveFolderUrl || defaultDriveFolderUrl);
        setAppsScriptTemplate(data.settings.appsScriptTemplate || '');
      }
    } catch {
      setAppsStatusMsg({ ok: false, text: 'Gagal memuat data dari server.' });
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (authMode === 'needs_setup') {
      if (passcodeInput.trim().length < 4) {
        setAuthError('Passcode minimal 4 karakter.');
        return;
      }
      if (passcodeInput !== passcodeConfirm) {
        setAuthError('Konfirmasi passcode tidak sama.');
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint =
        authMode === 'needs_setup' ? '/api/teacher/setup-passcode' : '/api/teacher/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        soundEngine.playRedstoneAlert();
        setAuthError(data.error || 'Gagal masuk ke Panel Guru.');
        return;
      }
      soundEngine.playEmeraldChime();
      setTeacherToken(data.token);
      setPasscodeInput('');
      setPasscodeConfirm('');
      await fetchTeacherData(data.token);
    } catch {
      setAuthError('Kesalahan jaringan saat menghubungi server.');
    } finally {
      setAuthBusy(false);
    }
  };

  // --- 2-WAY GOOGLE DRIVE + SHEETS SYNC ---
  const executeTwoWaySync = useCallback(
    async (
      googleAccessToken: string,
      overrideSpreadsheet?: SpreadsheetInfo,
      currentServerResults?: ExamResultRecord[]
    ) => {
      if (!teacherToken) return;
      setGoogleBusy(true);
      setGoogleStatusMsg(null);
      try {
        const info =
          overrideSpreadsheet ||
          (await findOrCreateMauPintarSpreadsheet(
            googleAccessToken,
            sheetInfo?.spreadsheetId || savedSpreadsheetId
          ));
        setSheetInfo(info);
        setSavedSpreadsheetId(info.spreadsheetId);
        setSavedSpreadsheetUrl(info.spreadsheetUrl);

        // 1. Tarik data lama dari Google Sheets
        const { records: sheetRecords, existingSessionIds } = await readRecordsFromSpreadsheet(
          googleAccessToken,
          info
        );

        // 2. Gabungkan data Sheet -> Server dulu (anti-duplikat per ID Sesi)
        const preMergeRes = await fetch('/api/teacher/merge-sheets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${teacherToken}`,
          },
          body: JSON.stringify({
            incomingRecords: sheetRecords,
            spreadsheetId: info.spreadsheetId,
            spreadsheetUrl: info.spreadsheetUrl,
          }),
        });
        const preMergeData = (await preMergeRes.json()) as {
          addedFromSheet?: number;
          results?: ExamResultRecord[];
        };
        const mergedResults = preMergeData.results || currentServerResults || results;

        // 3. Kirim data server yang belum ada di Sheet (anti-duplikat per ID Sesi)
        const { pushedIds } = await pushUnsyncedRecordsToSpreadsheet(
          googleAccessToken,
          info,
          mergedResults,
          existingSessionIds
        );

        if (pushedIds.length > 0) {
          const postMergeRes = await fetch('/api/teacher/merge-sheets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${teacherToken}`,
            },
            body: JSON.stringify({
              pushedSessionIds: pushedIds,
              spreadsheetId: info.spreadsheetId,
              spreadsheetUrl: info.spreadsheetUrl,
            }),
          });
          const postMergeData = (await postMergeRes.json()) as {
            results?: ExamResultRecord[];
          };
          setResults(postMergeData.results || mergedResults);
        } else {
          setResults(mergedResults);
        }

        soundEngine.playEmeraldChime();
        setGoogleStatusMsg({
          ok: true,
          text: `Sinkronisasi 2 arah selesai! Ditarik ${preMergeData.addedFromSheet || 0} data baru dari Sheets, dikirim ${pushedIds.length} data baru ke Sheets.`,
        });
      } catch (err) {
        soundEngine.playRedstoneAlert();
        setGoogleStatusMsg({
          ok: false,
          text: err instanceof Error ? err.message : 'Gagal menyinkronkan Google Sheets.',
        });
      } finally {
        setGoogleBusy(false);
      }
    },
    [teacherToken, sheetInfo?.spreadsheetId, savedSpreadsheetId, results]
  );

  const handleGoogleSignIn = async () => {
    soundEngine.playBlockClick();
    setGoogleBusy(true);
    setGoogleStatusMsg(null);
    try {
      const { user, accessToken } = await signInTeacherWithGoogle();
      setGoogleUser(user);
      setGoogleTokenReady(true);
      await executeTwoWaySync(accessToken);
    } catch (err) {
      soundEngine.playRedstoneAlert();
      setGoogleStatusMsg({
        ok: false,
        text: err instanceof Error ? err.message : 'Login Google dibatalkan atau gagal.',
      });
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleCreateNewSpreadsheet = () => {
    const token = getInMemoryGoogleToken();
    if (!token) return;
    setConfirmModal({
      title: 'Buat Spreadsheet Baru di Google Drive?',
      description:
        'Tindakan ini akan membuat file Google Spreadsheet baru bernama "MauPintar SAS Kelas 2 - Rekap Nilai" beserta 15 kolom header dan mengirimkan data nilai saat ini ke file baru tersebut.',
      confirmLabel: 'Ya, Buat Spreadsheet Baru',
      run: async () => {
        setGoogleBusy(true);
        try {
          const fresh = await createMauPintarSpreadsheet(token);
          await executeTwoWaySync(token, fresh, results);
        } finally {
          setGoogleBusy(false);
        }
      },
    });
  };

  const handlePushOnly = () => {
    const token = getInMemoryGoogleToken();
    if (!token) return;
    setConfirmModal({
      title: 'Kirim Data Nilai ke Google Sheets?',
      description:
        'Sistem akan memeriksa ID Sesi pada Google Spreadsheet aktif dan menambahkan seluruh baris nilai baru yang belum tersimpan (anti-duplikat).',
      confirmLabel: 'Ya, Kirim Data Sekarang',
      run: async () => {
        setGoogleBusy(true);
        try {
          const info = sheetInfo
            ? await getSpreadsheetMetadata(token, sheetInfo.spreadsheetId)
            : await findOrCreateMauPintarSpreadsheet(token, savedSpreadsheetId);
          setSheetInfo(info);
          const { existingSessionIds } = await readRecordsFromSpreadsheet(token, info);
          const { pushedIds } = await pushUnsyncedRecordsToSpreadsheet(
            token,
            info,
            results,
            existingSessionIds
          );
          if (pushedIds.length > 0 && teacherToken) {
            const res = await fetch('/api/teacher/merge-sheets', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${teacherToken}`,
              },
              body: JSON.stringify({ pushedSessionIds: pushedIds }),
            });
            const data = (await res.json()) as { results?: ExamResultRecord[] };
            if (data.results) setResults(data.results);
          }
          soundEngine.playEmeraldChime();
          setGoogleStatusMsg({
            ok: true,
            text:
              pushedIds.length > 0
                ? `Berhasil mengirim ${pushedIds.length} baris nilai baru ke Google Sheets.`
                : 'Semua data nilai sudah ada di Google Sheets (tidak ada duplikat).',
          });
        } catch (err) {
          soundEngine.playRedstoneAlert();
          setGoogleStatusMsg({
            ok: false,
            text: err instanceof Error ? err.message : 'Gagal mengirim data ke Sheets.',
          });
        } finally {
          setGoogleBusy(false);
        }
      },
    });
  };

  // --- APPS SCRIPT 24H SETTINGS ---
  const handleSaveAppsScriptUrl = async () => {
    if (!teacherToken) return;
    soundEngine.playBlockClick();
    setAppsBusy(true);
    setAppsStatusMsg(null);
    try {
      const res = await fetch('/api/teacher/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ appsScriptUrl }),
      });
      const data = (await res.json()) as { error?: string; appsScriptUrl?: string };
      if (!res.ok) {
        setAppsStatusMsg({ ok: false, text: data.error || 'Gagal menyimpan URL.' });
      } else {
        setAppsScriptUrl(data.appsScriptUrl || '');
        soundEngine.playEmeraldChime();
        setAppsStatusMsg({ ok: true, text: 'URL Apps Script berhasil disimpan.' });
      }
    } catch {
      setAppsStatusMsg({ ok: false, text: 'Kesalahan jaringan saat menyimpan.' });
    } finally {
      setAppsBusy(false);
    }
  };

  const handleTestAppsScript = async () => {
    if (!teacherToken) return;
    soundEngine.playBlockClick();
    setAppsBusy(true);
    setAppsStatusMsg(null);
    try {
      const res = await fetch('/api/teacher/test-apps-script', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ url: appsScriptUrl }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        soundEngine.playEmeraldChime();
      } else {
        soundEngine.playRedstoneAlert();
      }
      setAppsStatusMsg({ ok: Boolean(data.ok), text: data.message || 'Uji koneksi selesai.' });
    } catch {
      setAppsStatusMsg({ ok: false, text: 'Gagal menguji koneksi Apps Script.' });
    } finally {
      setAppsBusy(false);
    }
  };

  const handleRetryAppsScriptSync = async () => {
    if (!teacherToken) return;
    soundEngine.playBlockClick();
    setAppsBusy(true);
    setAppsStatusMsg(null);
    try {
      const res = await fetch('/api/teacher/sync-apps-script', {
        method: 'POST',
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = (await res.json()) as {
        attempted?: number;
        syncedCount?: number;
        error?: string;
        results?: ExamResultRecord[];
      };
      if (data.results) setResults(data.results);
      setAppsStatusMsg({
        ok: !data.error,
        text: data.error
          ? `Terkirim ${data.syncedCount || 0}/${data.attempted || 0}: ${data.error}`
          : `Berhasil mengirim ${data.syncedCount || 0} data tertunda ke Apps Script.`,
      });
    } catch {
      setAppsStatusMsg({ ok: false, text: 'Gagal mengirim data ke Apps Script.' });
    } finally {
      setAppsBusy(false);
    }
  };

  const handleSendTestRow = async () => {
    if (!teacherToken) return;
    soundEngine.playBlockClick();
    setTestRowBusy(true);
    setAppsStatusMsg(null);
    try {
      const res = await fetch('/api/teacher/send-test-row', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (res.ok && data.ok) {
        soundEngine.playEmeraldChime();
        setAppsStatusMsg({
          ok: true,
          text: data.message || 'Berhasil! 1 baris uji coba telah masuk ke Google Spreadsheet Anda.',
        });
      } else {
        soundEngine.playRedstoneAlert();
        setAppsStatusMsg({
          ok: false,
          text: data.error || 'Gagal mengirim baris uji coba ke Spreadsheet.',
        });
      }
    } catch {
      soundEngine.playRedstoneAlert();
      setAppsStatusMsg({ ok: false, text: 'Kesalahan jaringan saat mengirim baris uji coba.' });
    } finally {
      setTestRowBusy(false);
    }
  };

  // --- ANALYTICS FILTERING ---
  const filteredResults = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const now = Date.now();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return results.filter((r) => {
      if (q) {
        const match =
          r.studentName.toLowerCase().includes(q) || r.className.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (subjectFilter !== 'all' && r.subjectId !== subjectFilter) return false;

      const ts = Date.parse(r.submittedAt);
      if (!Number.isNaN(ts)) {
        if (datePreset === 'today' && ts < todayStart.getTime()) return false;
        if (datePreset === '7d' && ts < now - 1000 * 60 * 60 * 24 * 7) return false;
        if (datePreset === '30d' && ts < now - 1000 * 60 * 60 * 24 * 30) return false;
        if (datePreset === 'custom') {
          if (customStart && ts < Date.parse(customStart)) return false;
          if (customEnd && ts > Date.parse(customEnd) + 86400000 - 1) return false;
        }
      }
      return true;
    });
  }, [results, searchText, subjectFilter, datePreset, customStart, customEnd]);

  const summary = useMemo(() => {
    const total = filteredResults.length;
    if (total === 0) {
      return { total: 0, avgScore: 0, kkmPct: 0, honestPct: 0 };
    }
    const sum = filteredResults.reduce((acc, r) => acc + r.score, 0);
    const kkmPass = filteredResults.filter((r) => r.score >= 75).length;
    const honest = filteredResults.filter((r) => r.cheatStatus === 'Jujur Penuh').length;
    return {
      total,
      avgScore: Math.round(sum / total),
      kkmPct: Math.round((kkmPass / total) * 100),
      honestPct: Math.round((honest / total) * 100),
    };
  }, [filteredResults]);

  const subjectAverages = useMemo(() => {
    return SUBJECTS.map((subj) => {
      const items = filteredResults.filter((r) => r.subjectId === subj.id);
      const avg =
        items.length > 0
          ? Math.round(items.reduce((acc, r) => acc + r.score, 0) / items.length)
          : 0;
      return { id: subj.id, label: subj.shortName, avg, count: items.length };
    });
  }, [filteredResults]);

  const trendPoints = useMemo(() => {
    const chron = [...filteredResults]
      .sort((a, b) => Date.parse(a.submittedAt) - Date.parse(b.submittedAt))
      .slice(-16);
    return chron;
  }, [filteredResults]);

  const handleExportCsv = () => {
    soundEngine.playBlockClick();
    const escapeCell = (val: string | number) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };
    const lines = [
      SHEETS_HEADERS_15.map(escapeCell).join(','),
      ...filteredResults.map((r) => resultToSheetRow(r).map(escapeCell).join(',')),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-sas-kelas2-maupintar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // --- LOGIN / SETUP SCREEN ---
  if (!teacherToken) {
    return (
      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="mc-card bg-white overflow-hidden">
          <div className="bg-[#5C3A1B] text-white px-6 py-5 border-b-3 border-[#2D332B] flex items-center gap-4">
            <img
              src={TEACHER_AVATAR}
              alt="Avatar Guru MauPintar"
              className="w-16 h-16 object-cover border-3 border-white shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-bold text-amber-200">Akses Terproteksi HMAC</p>
              <h1 className="font-pixel text-lg sm:text-xl">Panel Analitik Guru</h1>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
            <p className="text-sm text-[#4A5248]">
              Masukkan passcode guru MauPintar untuk membuka laporan nilai siswa, catatan fokus pengawas layar, serta pengaturan sinkronisasi 24 jam Google Sheets &amp; Apps Script.
            </p>

            <div>
              <label htmlFor="teacher-pass" className="block text-sm font-bold text-[#1E241E] mb-1">
                Passcode Guru
              </label>
              <input
                id="teacher-pass"
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Masukkan passcode guru..."
                className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border-3 border-[#2D332B] focus:outline-none focus:border-[#1F9D55]"
                autoFocus
              />
            </div>

            {authError && (
              <div className="bg-[#FEF2F2] border-2 border-[#DC2626] p-3 text-sm font-bold text-[#991B1B]">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full mc-btn mc-btn-emerald py-3 text-sm"
            >
              <KeyRound className="w-4 h-4" />
              <span>{authBusy ? 'Memverifikasi...' : 'Masuk ke Panel Guru'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Teacher Header Bar */}
      <div className="mc-card bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={TEACHER_AVATAR}
            alt="Avatar Guru MauPintar"
            className="w-14 h-14 object-cover border-3 border-[#2D332B] shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-xs font-bold text-[#14532D]">
              Dashboard Analitik &amp; Sinkronisasi 24 Jam
            </p>
            <h1 className="font-pixel text-lg sm:text-xl text-[#1E241E]">
              Panel Guru MauPintar
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchTeacherData(teacherToken)}
            disabled={loadingData}
            className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredResults.length === 0}
            className="mc-btn mc-btn-diamond px-3.5 py-2 text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV (15 Kolom)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              downloadCompletePrintModule(MATERI_INTI_LIST, SUBJECTS);
            }}
            className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs sm:text-sm flex items-center gap-1.5"
            title={`Unduh 1 File Modul Cetak Siswa (Semua ${SUBJECTS.length} Mapel, Maks 2 Hal/Mapel)`}
          >
            <Printer className="w-4 h-4" />
            <span>Unduh Modul Cetak Siswa</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              setTeacherToken(null);
            }}
            className="mc-btn mc-btn-redstone px-3.5 py-2 text-xs sm:text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* 24-Hour Always-Active Spreadsheet Connection Status (Hero Card) */}
      <div className="mc-card bg-[#ECFDF5] border-3 border-[#1F9D55] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 bg-[#1F9D55] border-2 border-[#14532D] flex items-center justify-center shrink-0 shadow-sm">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-pixel text-xs bg-[#14532D] text-white px-2.5 py-1 uppercase tracking-wider">
                  Status 24 Jam: Folder Drive Aktif
                </span>
                <span className="text-xs font-bold text-[#14532D] bg-white/90 border border-[#1F9D55] px-2 py-0.5">
                  Tersimpan di Google Drive Anda
                </span>
              </div>
              <h2 className="font-pixel text-base sm:text-lg text-[#14532D] mt-1.5">
                Folder Google Drive "MauPintar - SAS Kelas 2" &amp; Rekap Per Mapel (A-Z)
              </h2>
              <p className="text-xs sm:text-sm text-[#2D332B] mt-1 leading-relaxed max-w-3xl">
                Sistem otomatis membuat dan menulis ke folder Google Drive Anda <strong>"MauPintar - SAS Kelas 2"</strong>. Setiap siswa menyelesaikan latihan/simulasi dari perangkat mana pun, file langsung masuk ke subfolder mapel masing-masing—tersusun rapi berurutan abjad nama anak (A–Z), lengkap dengan spreadsheet 15 kolom dan file teks catatan jawaban &amp; kecurangan per anak. <strong>Tanpa perlu login Google atau setup ulang di HP/laptop lain!</strong>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={driveFolderUrl || 'https://drive.google.com/drive/my-drive'}
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm shadow-sm"
            >
              <span>Buka Folder Drive</span>
              <ExternalLink className="w-4 h-4 ml-1.5" />
            </a>
            <a
              href={savedSpreadsheetUrl || 'https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit'}
              target="_blank"
              rel="noopener noreferrer"
              className="mc-btn mc-btn-diamond px-3.5 py-2.5 text-xs sm:text-sm"
            >
              <span>Buka Spreadsheet</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
            <button
              type="button"
              disabled={testRowBusy}
              onClick={handleSendTestRow}
              className="mc-btn mc-btn-oak px-3.5 py-2.5 text-xs sm:text-sm"
              title="Kirim 1 baris uji coba untuk memeriksa penulisan otomatis ke Drive"
            >
              <CloudUpload className="w-4 h-4" />
              <span>{testRowBusy ? 'Mengirim...' : 'Tes Tulis ke Drive'}</span>
            </button>
          </div>
        </div>

        {/* Info Badges & Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t-2 border-[#1F9D55]/30 text-xs">
          <div className="bg-white/85 p-3 border border-[#1F9D55]/40 space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>Struktur Folder Drive Guru</span>
            </p>
            <p className="font-mono text-[11px] text-[#4A5248]">
              📁 MauPintar - SAS Kelas 2 &gt; 📁 [Nama Mapel] &gt; 📊 Rekap &amp; 📝 [.txt Siswa]
            </p>
            <p className="text-[11px] text-[#14532D]">
              Pengurutan: <span className="font-bold">Otomatis Abjad Nama Siswa (A – Z)</span>
            </p>
          </div>

          <div className="bg-white/85 p-3 border border-[#1F9D55]/40 space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>Status Koneksi 24 Jam</span>
            </p>
            <p className="font-mono text-[11px] text-[#4A5248] truncate select-all">
              {appsScriptUrl || 'https://script.google.com/macros/s/.../exec'}
            </p>
            <p className="text-[11px] text-[#14532D]">
              Mode: <span className="font-bold text-[#14532D]">Aktif 24 Jam Tanpa Login Guru di Perangkat Lain</span>
            </p>
          </div>
        </div>

        {/* Status Message */}
        {appsStatusMsg && (
          <div
            className={`p-3 border-2 text-xs sm:text-sm font-semibold flex items-center gap-2 ${
              appsStatusMsg.ok
                ? 'bg-white border-[#1F9D55] text-[#14532D]'
                : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
            }`}
          >
            {appsStatusMsg.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1F9D55]" />
            ) : (
              <ShieldAlert className="w-4 h-4 shrink-0 text-[#DC2626]" />
            )}
            <span>{appsStatusMsg.text}</span>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="mc-card-stone p-4 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[190px]">
          <label htmlFor="filter-search" className="block text-xs font-bold text-[#1E241E] mb-1">
            Cari Nama Siswa / Kelas
          </label>
          <input
            id="filter-search"
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Ketik nama atau kelas (2A)..."
            className="w-full px-3 py-2 text-sm bg-white border-2 border-[#3B4239] focus:outline-none focus:border-[#1F9D55]"
          />
        </div>

        <div className="min-w-[180px]">
          <label htmlFor="filter-subject" className="block text-xs font-bold text-[#1E241E] mb-1">
            Filter Mata Pelajaran
          </label>
          <select
            id="filter-subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as 'all' | SubjectId)}
            className="w-full px-3 py-2 text-sm bg-white border-2 border-[#3B4239]"
          >
            <option value="all">Semua {SUBJECTS.length} Mapel</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[160px]">
          <label htmlFor="filter-range" className="block text-xs font-bold text-[#1E241E] mb-1">
            Rentang Waktu
          </label>
          <select
            id="filter-range"
            value={datePreset}
            onChange={(e) => setDatePreset(e.target.value as DateRangePreset)}
            className="w-full px-3 py-2 text-sm bg-white border-2 border-[#3B4239]"
          >
            <option value="all">Semua Waktu</option>
            <option value="today">Hari Ini</option>
            <option value="7d">7 Hari Terakhir</option>
            <option value="30d">30 Hari Terakhir</option>
            <option value="custom">Pilih Tanggal</option>
          </select>
        </div>

        {datePreset === 'custom' && (
          <>
            <div>
              <label className="block text-xs font-bold text-[#1E241E] mb-1">Dari</label>
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="px-2.5 py-2 text-sm bg-white border-2 border-[#3B4239]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E241E] mb-1">Sampai</label>
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="px-2.5 py-2 text-sm bg-white border-2 border-[#3B4239]"
              />
            </div>
          </>
        )}

        <div className="text-xs font-bold text-[#3B4239] flex items-center gap-1.5 py-2">
          <Filter className="w-4 h-4" />
          <span>{filteredResults.length} sesi tampil</span>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="mc-card bg-white p-4">
          <p className="text-xs font-bold text-[#4A5248]">Total Sesi Ujian</p>
          <p className="font-pixel text-2xl sm:text-3xl text-[#1E241E] font-mono-num mt-1">
            {summary.total}
          </p>
        </div>
        <div className="mc-card bg-white p-4">
          <p className="text-xs font-bold text-[#4A5248]">Rata-rata Nilai</p>
          <p className="font-pixel text-2xl sm:text-3xl text-[#0284C7] font-mono-num mt-1">
            {summary.avgScore}
          </p>
        </div>
        <div className="mc-card bg-white p-4">
          <p className="text-xs font-bold text-[#4A5248]">Tuntas KKM 75</p>
          <p className="font-pixel text-2xl sm:text-3xl text-[#1F9D55] font-mono-num mt-1">
            {summary.kkmPct}%
          </p>
        </div>
        <div className="mc-card bg-white p-4">
          <p className="text-xs font-bold text-[#4A5248]">Status Jujur Penuh</p>
          <p className="font-pixel text-2xl sm:text-3xl text-[#B47B44] font-mono-num mt-1">
            {summary.honestPct}%
          </p>
        </div>
      </div>

      {/* Two Charts: Trend vs KKM 75 + Bar per Mapel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Trend Chart */}
        <div className="mc-card bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-pixel text-sm text-[#1E241E]">Grafik Tren Nilai vs KKM 75</h2>
            <span className="text-xs font-bold text-[#DC2626]">Garis Putus = KKM 75</span>
          </div>

          {trendPoints.length === 0 ? (
            <div className="h-48 flex items-center justify-center bg-[#FAF7F0] border-2 border-dashed border-[#D6D2C8] text-sm text-[#4A5248]">
              Belum ada data ujian pada filter ini.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 500 200" className="w-full h-48">
                {/* Grid lines */}
                {[0, 25, 50, 75, 100].map((v) => {
                  const y = 175 - (v / 100) * 150;
                  return (
                    <g key={v}>
                      <line
                        x1="36"
                        y1={y}
                        x2="485"
                        y2={y}
                        stroke={v === 75 ? '#DC2626' : '#E5DEC9'}
                        strokeWidth={v === 75 ? 2 : 1}
                        strokeDasharray={v === 75 ? '5 4' : undefined}
                      />
                      <text
                        x="6"
                        y={y + 4}
                        fontSize="10"
                        fill={v === 75 ? '#DC2626' : '#4A5248'}
                        fontWeight="700"
                      >
                        {v}
                      </text>
                    </g>
                  );
                })}

                {/* Polyline */}
                {trendPoints.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="3"
                    points={trendPoints
                      .map((p, idx) => {
                        const x = 45 + (idx / (trendPoints.length - 1)) * 430;
                        const y = 175 - (p.score / 100) * 150;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}

                {/* Points */}
                {trendPoints.map((p, idx) => {
                  const x =
                    trendPoints.length === 1
                      ? 260
                      : 45 + (idx / (trendPoints.length - 1)) * 430;
                  const y = 175 - (p.score / 100) * 150;
                  return (
                    <g key={p.sessionId}>
                      <rect
                        x={x - 5}
                        y={y - 5}
                        width="10"
                        height="10"
                        fill={p.score >= 75 ? '#1F9D55' : '#DC2626'}
                        stroke="#1E241E"
                        strokeWidth="1.5"
                      />
                      <title>{`${p.studentName} (${p.subjectName}): ${p.score}`}</title>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Bar Chart per Mapel */}
        <div className="mc-card bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-pixel text-sm text-[#1E241E]">Rata-rata Nilai per Mapel</h2>
            <span className="text-xs font-bold text-[#14532D]">Skala 0 – 100</span>
          </div>

          <div className="space-y-2.5">
            {subjectAverages.map((item) => (
              <div key={item.id} className="flex items-center gap-3 text-xs">
                <span className="w-24 font-bold text-[#1E241E] truncate shrink-0">
                  {item.label}
                </span>
                <div className="flex-1 h-6 bg-[#EAE7DF] border-2 border-[#3B4239] relative">
                  {/* KKM 75 marker */}
                  <div
                    className="absolute top-0 bottom-0 border-r-2 border-dashed border-[#DC2626] z-10"
                    style={{ left: '75%' }}
                    title="Target KKM 75"
                  />
                  <div
                    className={`h-full transition-all ${
                      item.avg >= 75 ? 'bg-[#1F9D55]' : item.count > 0 ? 'bg-[#D97706]' : 'bg-transparent'
                    }`}
                    style={{ width: `${item.avg}%` }}
                  />
                </div>
                <span className="w-16 text-right font-mono-num font-bold text-[#1E241E] shrink-0">
                  {item.count > 0 ? `${item.avg} (${item.count})` : '-'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Exam History Table */}
      <div className="mc-card bg-white overflow-hidden">
        <div className="px-5 py-4 bg-[#EAE7DF] border-b-3 border-[#3B4239] flex items-center justify-between">
          <h2 className="font-pixel text-sm sm:text-base text-[#1E241E]">
            Riwayat Hasil Ujian &amp; Pengawasan (Klik Baris untuk Rincian)
          </h2>
        </div>

        {filteredResults.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#4A5248]">
            Belum ada riwayat ujian yang cocok dengan filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FAF7F0] border-b-2 border-[#2D332B] text-[#1E241E]">
                  <th className="py-3 px-4 font-extrabold">Waktu</th>
                  <th className="py-3 px-4 font-extrabold">Siswa</th>
                  <th className="py-3 px-4 font-extrabold">Kelas</th>
                  <th className="py-3 px-4 font-extrabold">Mapel</th>
                  <th className="py-3 px-4 font-extrabold text-right">Nilai</th>
                  <th className="py-3 px-4 font-extrabold">Kejujuran</th>
                  <th className="py-3 px-4 font-extrabold text-right">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9]">
                {filteredResults.map((r) => {
                  const isOpen = expandedRowId === r.sessionId;
                  return (
                    <React.Fragment key={r.sessionId}>
                      <tr
                        onClick={() => {
                          soundEngine.playBlockClick();
                          setExpandedRowId(isOpen ? null : r.sessionId);
                        }}
                        className="hover:bg-[#FAF7F0] cursor-pointer"
                      >
                        <td className="py-3 px-4 font-mono-num text-xs text-[#4A5248] whitespace-nowrap">
                          {new Date(r.submittedAt).toLocaleString('id-ID', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#1E241E]">{r.studentName}</td>
                        <td className="py-3 px-4 font-bold text-[#4A5248]">{r.className}</td>
                        <td className="py-3 px-4 text-[#1E241E]">{r.subjectName}</td>
                        <td className="py-3 px-4 text-right font-mono-num font-extrabold">
                          <span
                            className={r.score >= 75 ? 'text-[#14532D]' : 'text-[#991B1B]'}
                          >
                            {r.score}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-xs font-bold ${
                              r.cheatStatus === 'Jujur Penuh'
                                ? 'text-[#14532D]'
                                : r.cheatStatus === 'Perlu Perhatian'
                                  ? 'text-[#92400E]'
                                  : 'text-[#991B1B]'
                            }`}
                          >
                            {r.cheatStatus} ({r.totalCheats})
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 inline" />
                          ) : (
                            <ChevronDown className="w-4 h-4 inline" />
                          )}
                        </td>
                      </tr>

                      {isOpen && (
                        <tr className="bg-[#FAF7F0]">
                          <td colSpan={7} className="p-4 border-t border-[#D6D2C8]">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                              <div className="space-y-1">
                                <p className="font-extrabold text-[#1E241E]">Hasil Jawaban</p>
                                <p>
                                  Mode:{' '}
                                  {r.mode === 'simulasi' ? 'Simulasi Penuh (30)' : 'Latihan Cepat (10)'}
                                </p>
                                <p>Status KKM 75: {r.kkmStatus}</p>
                                <p className="font-mono-num">
                                  No. Benar:{' '}
                                  {r.correctQuestionNumbers.length > 0
                                    ? r.correctQuestionNumbers.join(', ')
                                    : '-'}
                                </p>
                                <p className="font-mono-num">
                                  No. Salah:{' '}
                                  {r.wrongQuestionNumbers.length > 0
                                    ? r.wrongQuestionNumbers.join(', ')
                                    : '-'}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <p className="font-extrabold text-[#1E241E]">
                                  Rincian Pengawas Layar
                                </p>
                                <p className="font-mono-num">
                                  Keluar Tab / Aplikasi: {r.cheats.tabBlur}
                                </p>
                                <p className="font-mono-num">
                                  Split-Screen / Fullscreen: {r.cheats.screenResize}
                                </p>
                                <p className="font-mono-num">
                                  Salin / Tempel / Pintasan: {r.cheats.shortcutCopy}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <p className="font-extrabold text-[#1E241E]">Sinkronisasi</p>
                                <p className="font-mono-num">ID Sesi: {r.sessionId}</p>
                                <p>
                                  Apps Script 24 Jam:{' '}
                                  {r.appsScriptSynced ? 'Terkirim' : r.appsScriptError || 'Tertunda'}
                                </p>
                                <p>
                                  Google Sheets Guru:{' '}
                                  {r.sheetsSynced ? 'Tersinkron' : 'Belum ditarik/kirim'}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Teacher Question Explanation Bank Card */}
      <div className="mc-card bg-white p-5 space-y-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playBlockClick();
            setShowExplanationBank((v) => !v);
          }}
          className="w-full flex items-center justify-between text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FAF7F0] border-2 border-[#2D332B] flex items-center justify-center shrink-0 group-hover:bg-[#EAE7DF]">
              <BookOpen className="w-5 h-5 text-[#0284C7]" />
            </div>
            <div>
              <h2 className="font-pixel text-sm sm:text-base text-[#1E241E]">
                Bank Pembahasan &amp; Kunci Soal Lengkap per Mapel (Panel Guru)
              </h2>
              <p className="text-xs text-[#4A5248] mt-0.5">
                {showExplanationBank
                  ? 'Klik untuk menutup bank pembahasan soal.'
                  : 'Klik untuk melihat pemetaan lengkap soal, kunci jawaban, dan pembahasan rinci untuk setiap mata pelajaran.'}
              </p>
            </div>
          </div>
          <div className="p-2 bg-[#FAF7F0] border-2 border-[#2D332B] shrink-0">
            {showExplanationBank ? (
              <ChevronUp className="w-5 h-5 text-[#1E241E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#1E241E]" />
            )}
          </div>
        </button>

        {showExplanationBank && (
          <div className="pt-4 border-t-2 border-[#E5DEC9] space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#1E241E]">Pilih Mata Pelajaran:</span>
              <select
                value={teacherSubjectFilter}
                onChange={(e) => setTeacherSubjectFilter(e.target.value as SubjectId)}
                className="px-3 py-1.5 text-xs bg-[#FAF7F0] border-2 border-[#3B4239] font-bold text-[#1E241E]"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {ALL_QUESTIONS.filter((q) => q.subjectId === teacherSubjectFilter).map((q) => {
                const correctText = q.options[q.correctIndex] || '';
                return (
                  <div key={q.id} className="p-4 bg-[#FAF7F0] border-2 border-[#D6D2C8] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-pixel text-[#0284C7]">Soal No. {q.number}</span>
                      <span className="font-bold text-[#14532D] bg-[#ECFDF5] px-2 py-0.5 border border-[#1F9D55]">
                        Kunci: {q.correctIndex === 0 ? 'A' : q.correctIndex === 1 ? 'B' : q.correctIndex === 2 ? 'C' : 'D'}. {correctText}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1E241E] leading-relaxed whitespace-pre-line">
                      {q.prompt}
                    </p>
                    <QuestionVisuals prompt={q.prompt} table={q.table} compact />
                    <div className="text-xs space-y-1 pl-3 border-l-3 border-[#0284C7]">
                      <p className="font-bold text-[#4A5248]">Pilihan Jawaban:</p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[#1E241E]">
                        {q.options.map((opt, idx) => (
                          <li key={idx} className={idx === q.correctIndex ? 'font-bold text-[#14532D]' : ''}>
                            {idx === 0 ? 'A' : idx === 1 ? 'B' : idx === 2 ? 'C' : 'D'}. {opt}
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-[#1E241E]">
                        <span className="font-extrabold text-[#074366]">Pembahasan Rinci: </span>
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Advanced Settings & Google Drive Accordion */}
      <div className="mc-card bg-white p-5 space-y-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playBlockClick();
            setShowAdvancedSettings((v) => !v);
          }}
          className="w-full flex items-center justify-between text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FAF7F0] border-2 border-[#2D332B] flex items-center justify-center shrink-0 group-hover:bg-[#EAE7DF]">
              <Server className="w-5 h-5 text-[#5C3A1B]" />
            </div>
            <div>
              <h2 className="font-pixel text-sm sm:text-base text-[#1E241E]">
                Pengaturan Lanjutan &amp; Opsi Cadangan Google Drive
              </h2>
              <p className="text-xs text-[#4A5248] mt-0.5">
                {showAdvancedSettings
                  ? 'Klik untuk menutup pengaturan lanjutan ini.'
                  : 'Klik jika ingin mengganti URL script, menyalin kode Apps Script baru, atau menggunakan Google Drive langsung (opsional).'}
              </p>
            </div>
          </div>
          <div className="p-2 bg-[#FAF7F0] border-2 border-[#2D332B] shrink-0">
            {showAdvancedSettings ? (
              <ChevronUp className="w-5 h-5 text-[#1E241E]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#1E241E]" />
            )}
          </div>
        </button>

        {showAdvancedSettings && (
          <div className="pt-4 border-t-2 border-[#E5DEC9] space-y-6">
            {/* Part 1: Apps Script Configuration */}
            <div className="space-y-4">
              <div>
                <h3 className="font-pixel text-xs sm:text-sm text-[#1E241E]">
                  1. Ganti APPS_SCRIPT_URL (Simpan 24 Jam Tanpa Guru Login)
                </h3>
                <p className="text-xs text-[#4A5248] mt-0.5">
                  Setiap kali siswa menekan Kumpulkan, server otomatis mengirim 15 kolom nilai ke URL Apps Script di bawah ini.
                  {hasEnvAppsScriptUrl && ' (Terdeteksi default dari env APPS_SCRIPT_URL).'}
                </p>
              </div>

              {/* 24-Hour Zero-Login Guide Box */}
              <div className="bg-[#FAF7F0] border-2 border-[#B47B44] p-4 text-xs sm:text-sm space-y-2">
                <p className="font-extrabold text-[#5C3A1B]">
                  Panduan Menghubungkan Google Apps Script Baru:
                </p>
                <ol className="list-decimal pl-5 space-y-1 text-[#1E241E] leading-relaxed">
                  <li>Buka file Google Spreadsheet baru di Google Drive Anda.</li>
                  <li>Klik menu <strong>Ekstensi (Extensions)</strong> &gt; <strong>Apps Script</strong>.</li>
                  <li>Hapus seluruh kode bawaan, lalu klik tombol <strong>Salin Kode Google Apps Script</strong> di bawah dan tempel.</li>
                  <li>Klik tombol biru <strong>Terapkan (Deploy)</strong> &gt; <strong>Deployment baru</strong> &gt; pilih jenis <strong>Aplikasi Web</strong>.</li>
                  <li>Penting: <em>Jalankan sebagai</em> = <strong>Saya (email guru)</strong>, dan <em>Siapa yang memiliki akses</em> = <strong>Siapa saja (Anyone)</strong>.</li>
                  <li>Klik <strong>Terapkan</strong>, berikan izin akses Google, lalu salin <strong>URL Aplikasi Web</strong> (/exec).</li>
                  <li>Tempel URL pada kolom di bawah lalu klik <strong>Simpan URL</strong>. Selesai! Pengaturan langsung aktif permanen 24 jam.</li>
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  value={appsScriptUrl}
                  onChange={(e) => setAppsScriptUrl(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAF7F0] border-2 border-[#2D332B] font-mono-num focus:outline-none focus:border-[#1F9D55]"
                />
                <button
                  type="button"
                  disabled={appsBusy}
                  onClick={handleSaveAppsScriptUrl}
                  className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm shrink-0"
                >
                  Simpan URL
                </button>
                <button
                  type="button"
                  disabled={appsBusy}
                  onClick={handleTestAppsScript}
                  className="mc-btn mc-btn-diamond px-4 py-2 text-xs sm:text-sm shrink-0"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Uji Koneksi</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={appsBusy}
                  onClick={handleRetryAppsScriptSync}
                  className="mc-btn mc-btn-oak px-3.5 py-2 text-xs"
                >
                  <CloudUpload className="w-4 h-4" />
                  <span>Kirim Data Tertunda ke Apps Script</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playBlockClick();
                    navigator.clipboard?.writeText(appsScriptTemplate);
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 2500);
                  }}
                  className="mc-btn mc-btn-stone px-3.5 py-2 text-xs"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copiedCode ? 'Kode Apps Script Disalin!' : 'Salin Kode Google Apps Script'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowScriptCode((v) => !v)}
                  className="text-xs font-bold text-[#074366] underline cursor-pointer"
                >
                  {showScriptCode ? 'Sembunyikan Kode Script' : 'Lihat Kode Script'}
                </button>
              </div>

              {showScriptCode && (
                <pre className="p-4 bg-[#1E241E] text-[#ECFDF5] text-xs font-mono-num overflow-x-auto border-2 border-[#2D332B]">
                  {appsScriptTemplate}
                </pre>
              )}
            </div>

            {/* Part 2: Optional Direct Google Drive / Google Sheets Sign-In */}
            <div className="pt-5 border-t-2 border-[#E5DEC9] space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-pixel text-xs sm:text-sm text-[#1E241E]">
                      2. Akses Google Drive Guru Langsung (Fitur Cadangan / Tambahan)
                    </h3>
                    <span className="text-[10px] font-bold bg-[#FAF7F0] border border-[#B47B44] text-[#B47B44] px-1.5 py-0.5">
                      OPSIONAL
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5248] mt-1">
                    Nilai siswa sudah 100% otomatis masuk ke Spreadsheet Anda lewat Apps Script 24 jam di atas tanpa login ini. Opsi login Google ini hanya diperlukan jika Anda ingin membuat file spreadsheet baru secara langsung dari Google Drive Anda atau melakukan penarikan data manual 2 arah di peramban ini.
                  </p>
                </div>

                <div className="shrink-0">
                  {!googleTokenReady ? (
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={googleBusy}
                      className="gsi-material-button"
                    >
                      <div className="gsi-material-button-icon">
                        <svg viewBox="0 0 48 48" className="w-full h-full block">
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                        </svg>
                      </div>
                      <span>{googleBusy ? 'Menghubungkan...' : 'Sign in with Google'}</span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-[#14532D] px-2.5 py-1.5 bg-[#ECFDF5] border-2 border-[#1F9D55]">
                        Google: {googleUser?.email || 'Terhubung'}
                      </span>
                      <button
                        type="button"
                        onClick={() => signOutTeacherGoogle()}
                        className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
                      >
                        Putus Google
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {googleTokenReady && (
                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t-2 border-[#E5DEC9]">
                  <button
                    type="button"
                    disabled={googleBusy}
                    onClick={handleCreateNewSpreadsheet}
                    className="mc-btn mc-btn-oak px-3.5 py-2 text-xs"
                  >
                    <FilePlus2 className="w-4 h-4" />
                    <span>Buat Spreadsheet Baru di Drive</span>
                  </button>

                  <button
                    type="button"
                    disabled={googleBusy}
                    onClick={handlePushOnly}
                    className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs"
                  >
                    <CloudUpload className="w-4 h-4" />
                    <span>Kirim Data via OAuth</span>
                  </button>

                  <button
                    type="button"
                    disabled={googleBusy}
                    onClick={() => {
                      const token = getInMemoryGoogleToken();
                      if (token) executeTwoWaySync(token);
                    }}
                    className="mc-btn mc-btn-diamond px-3.5 py-2 text-xs"
                  >
                    <RefreshCw className={`w-4 h-4 ${googleBusy ? 'animate-spin' : ''}`} />
                    <span>Tarik &amp; Sinkronkan 2 Arah</span>
                  </button>
                </div>
              )}

              {googleStatusMsg && (
                <div
                  className={`p-3 border-2 text-xs sm:text-sm font-semibold ${
                    googleStatusMsg.ok
                      ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
                      : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                  }`}
                >
                  {googleStatusMsg.text}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialog for Mutating Google Drive/Sheets Actions */}
      {confirmModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-card max-w-md w-full bg-white p-6 space-y-4">
            <h3 className="font-pixel text-base text-[#1E241E]">{confirmModal.title}</h3>
            <p className="text-sm text-[#4A5248] leading-relaxed">{confirmModal.description}</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="mc-btn mc-btn-stone px-4 py-2 text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={async () => {
                  const action = confirmModal.run;
                  setConfirmModal(null);
                  await action();
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
