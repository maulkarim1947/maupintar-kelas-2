import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  resultToSheetRow,
  SHEETS_HEADERS_15,
  type CheatStatus,
  type ExamResultRecord,
  type SubjectId,
} from '../types.ts';
import { SUBJECTS } from '../content/subjects.ts';

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/drive.file');
provider.addScope('https://www.googleapis.com/auth/spreadsheets');

// Access token disimpan HANYA di memori browser (dilarang localStorage/sessionStorage)
let cachedAccessToken: string | null = null;
let isSigningIn = false;

export const DEFAULT_SPREADSHEET_TITLE = 'MauPintar SAS Kelas 2 - Rekap Nilai';

export function initTeacherGoogleAuth(
  onSignedIn?: (user: User, token: string) => void,
  onSignedOut?: () => void
) {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onSignedIn?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      if (!user) cachedAccessToken = null;
      onSignedOut?.();
    }
  });
}

export async function signInTeacherWithGoogle(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive & Sheets tidak diterima dari Firebase Auth.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getInMemoryGoogleToken(): string | null {
  return cachedAccessToken;
}

export async function signOutTeacherGoogle(): Promise<void> {
  cachedAccessToken = null;
  await signOut(auth);
}

export interface SpreadsheetInfo {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  sheetTabName: string;
}

async function googleFetch(url: string, token: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new Error('Sesi token Google berakhir. Silakan klik Sign in with Google lagi.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg =
      (data as { error?: { message?: string } })?.error?.message ||
      `Google API error HTTP ${res.status}`;
    throw new Error(errMsg);
  }
  return data;
}

export async function createMauPintarSpreadsheet(token: string): Promise<SpreadsheetInfo> {
  const created = (await googleFetch('https://sheets.googleapis.com/v4/spreadsheets', token, {
    method: 'POST',
    body: JSON.stringify({
      properties: {
        title: `${DEFAULT_SPREADSHEET_TITLE}`,
      },
      sheets: [
        {
          properties: {
            title: 'Rekap Nilai',
          },
        },
      ],
    }),
  })) as {
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: Array<{ properties?: { title?: string } }>;
  };

  const tabName = created.sheets?.[0]?.properties?.title || 'Rekap Nilai';

  // Tulis 15 header kolom di baris 1
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${created.spreadsheetId}/values/${encodeURIComponent(
      `${tabName}!A1:O1`
    )}?valueInputOption=USER_ENTERED`,
    token,
    {
      method: 'PUT',
      body: JSON.stringify({
        values: [Array.from(SHEETS_HEADERS_15)],
      }),
    }
  );

  return {
    spreadsheetId: created.spreadsheetId,
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${created.spreadsheetId}/edit`,
    title: created.properties?.title || DEFAULT_SPREADSHEET_TITLE,
    sheetTabName: tabName,
  };
}

export async function getSpreadsheetMetadata(
  token: string,
  spreadsheetId: string
): Promise<SpreadsheetInfo> {
  const meta = (await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title`,
    token
  )) as {
    spreadsheetId: string;
    spreadsheetUrl?: string;
    properties?: { title?: string };
    sheets?: Array<{ properties?: { title?: string } }>;
  };

  const tabName = meta.sheets?.[0]?.properties?.title || 'Rekap Nilai';
  return {
    spreadsheetId: meta.spreadsheetId,
    spreadsheetUrl:
      meta.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${meta.spreadsheetId}/edit`,
    title: meta.properties?.title || DEFAULT_SPREADSHEET_TITLE,
    sheetTabName: tabName,
  };
}

export async function findOrCreateMauPintarSpreadsheet(
  token: string,
  preferredId?: string
): Promise<SpreadsheetInfo> {
  if (preferredId && preferredId.trim()) {
    try {
      return await getSpreadsheetMetadata(token, preferredId.trim());
    } catch {
      // If preferred spreadsheet was deleted or inaccessible, search Drive below
    }
  }

  const query = encodeURIComponent(
    `name = '${DEFAULT_SPREADSHEET_TITLE}' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`
  );
  const driveRes = (await googleFetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,webViewLink)&pageSize=5`,
    token
  )) as {
    files?: Array<{ id: string; name: string; webViewLink?: string }>;
  };

  if (driveRes.files && driveRes.files.length > 0) {
    return getSpreadsheetMetadata(token, driveRes.files[0].id);
  }

  return createMauPintarSpreadsheet(token);
}

function parseNumberList(raw: unknown): number[] {
  const s = String(raw || '').trim();
  if (!s || s === '-') return [];
  return s
    .split(',')
    .map((part) => Number(part.trim()))
    .filter((n) => !Number.isNaN(n) && n > 0);
}

function resolveSubjectId(subjectName: string): SubjectId {
  const lower = subjectName.toLowerCase();
  const found = SUBJECTS.find(
    (s) => s.name.toLowerCase() === lower || s.shortName.toLowerCase() === lower
  );
  if (found) return found.id;
  if (lower.includes('inggris') || lower.includes('english')) return 'bahasa-inggris';
  if (lower.includes('jawa')) return 'bahasa-jawa';
  if (lower.includes('btq') || lower.includes('qur')) return 'btq';
  if (lower.includes('matematika')) return 'matematika';
  if (lower.includes('pai') || lower.includes('agama')) return 'pai';
  if (lower.includes('pjok') || lower.includes('jasmani')) return 'pjok';
  if (lower.includes('pancasila') || lower.includes('pkn')) return 'pancasila';
  if (lower.includes('musik')) return 'seni-musik';
  if (lower.includes('seni')) return 'seni-rupa';
  return 'bahasa-indonesia';
}

export async function readRecordsFromSpreadsheet(
  token: string,
  info: SpreadsheetInfo
): Promise<{ records: ExamResultRecord[]; existingSessionIds: Set<string> }> {
  // Pastikan header baris 1 terisi jika sheet kosong
  const range = encodeURIComponent(`${info.sheetTabName}!A1:O2000`);
  const res = (await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${info.spreadsheetId}/values/${range}`,
    token
  )) as { values?: string[][] };

  const rows = res.values || [];
  if (rows.length === 0) {
    await googleFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${info.spreadsheetId}/values/${encodeURIComponent(
        `${info.sheetTabName}!A1:O1`
      )}?valueInputOption=USER_ENTERED`,
      token,
      {
        method: 'PUT',
        body: JSON.stringify({ values: [Array.from(SHEETS_HEADERS_15)] }),
      }
    );
    return { records: [], existingSessionIds: new Set() };
  }

  const records: ExamResultRecord[] = [];
  const existingSessionIds = new Set<string>();

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.length < 2) continue;
    const sessionId = String(row[14] || '').trim();
    if (!sessionId) continue;
    existingSessionIds.add(sessionId);

    const score = Math.max(0, Math.min(100, Math.round(Number(row[5] || 0))));
    const tabBlur = Math.max(0, Number(row[10] || 0));
    const screenResize = Math.max(0, Number(row[11] || 0));
    const shortcutCopy = Math.max(0, Number(row[12] || 0));
    const totalCheats = Math.max(0, Number(row[9] || tabBlur + screenResize + shortcutCopy));
    const modeText = String(row[4] || '').toLowerCase();
    const isLatihan = modeText.includes('latihan') || modeText.includes('10');
    const correctNums = parseNumberList(row[7]);
    const wrongNums = parseNumberList(row[8]);
    const subjectName = String(row[3] || 'Bahasa Indonesia');
    const cheatStatusRaw = String(row[13] || '');
    const cheatStatus: CheatStatus =
      cheatStatusRaw === 'Pelanggaran Fokus' || totalCheats >= 3
        ? 'Pelanggaran Fokus'
        : cheatStatusRaw === 'Perlu Perhatian' || totalCheats >= 1
          ? 'Perlu Perhatian'
          : 'Jujur Penuh';

    records.push({
      sessionId,
      submittedAt: String(row[0] || new Date().toISOString()),
      studentName: String(row[1] || 'Siswa'),
      className: String(row[2] || '2A'),
      subjectId: resolveSubjectId(subjectName),
      subjectName,
      mode: isLatihan ? 'latihan' : 'simulasi',
      totalQuestions: correctNums.length + wrongNums.length || (isLatihan ? 10 : 30),
      correctCount: correctNums.length,
      score,
      kkmStatus: score >= 75 ? 'Tuntas KKM 75' : 'Belum Tuntas (<75)',
      correctQuestionNumbers: correctNums,
      wrongQuestionNumbers: wrongNums,
      totalCheats,
      cheats: { tabBlur, screenResize, shortcutCopy },
      cheatStatus,
      sheetsSynced: true,
    });
  }

  return { records, existingSessionIds };
}

export async function pushUnsyncedRecordsToSpreadsheet(
  token: string,
  info: SpreadsheetInfo,
  allResults: ExamResultRecord[],
  existingSessionIds: Set<string>
): Promise<{ pushedIds: string[] }> {
  const toPush = allResults.filter((r) => !existingSessionIds.has(r.sessionId));
  if (toPush.length === 0) {
    return { pushedIds: [] };
  }

  const values = toPush.map((r) => resultToSheetRow(r));
  const range = encodeURIComponent(`${info.sheetTabName}!A1:O1`);
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${info.spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({ values }),
    }
  );

  return { pushedIds: toPush.map((r) => r.sessionId) };
}
