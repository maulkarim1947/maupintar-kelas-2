import net from 'net';
import { resultToSheetRow, SHEETS_HEADERS_15, type ExamResultRecord } from '../src/types.ts';
import { DEFAULT_DRIVE_FOLDER_URL, readStore, writeStore } from './storage.ts';

export const PERMANENT_DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzIV4lJi6OodT5ZOEVpc0bUr0Bh0Nsw2cAasjNevqOJmPJdc_yD4uypU50zlUwH-dYpWw/exec';
export const PERMANENT_DEFAULT_SPREADSHEET_ID =
  '1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U';
export const PERMANENT_DEFAULT_SPREADSHEET_URL =
  'https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit';

const APPS_SCRIPT_TIMEOUT_MS = 8000;

export function getEffectiveAppsScriptUrl(): string {
  const store = readStore();
  const override = (store.config.appsScriptUrlOverride || '').trim();
  if (override) return override;
  const env = (process.env.APPS_SCRIPT_URL || '').trim();
  if (env) return env;
  return PERMANENT_DEFAULT_APPS_SCRIPT_URL;
}

export function getEffectiveSpreadsheetId(): string {
  const store = readStore();
  return (store.config.spreadsheetId || '').trim() || PERMANENT_DEFAULT_SPREADSHEET_ID;
}

export function getEffectiveSpreadsheetUrl(): string {
  const store = readStore();
  return (store.config.spreadsheetUrl || '').trim() || PERMANENT_DEFAULT_SPREADSHEET_URL;
}

export function getEffectiveDriveFolderUrl(): string {
  const store = readStore();
  return (store.config.rootFolderUrl || '').trim() || DEFAULT_DRIVE_FOLDER_URL;
}

export function validateAppsScriptUrl(rawUrl: string): { valid: boolean; url?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'URL Apps Script tidak boleh kosong.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: 'Format URL tidak valid.' };
  }
  if (parsed.protocol !== 'https:') {
    return { valid: false, error: 'URL Apps Script wajib menggunakan HTTPS.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.startsWith('169.254.') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.')
  ) {
    return { valid: false, error: 'Host internal atau privat tidak diperbolehkan.' };
  }
  if (net.isIP(host) !== 0) {
    return { valid: false, error: 'Gunakan domain resmi Apps Script (script.google.com).' };
  }
  const allowedHosts = ['script.google.com', 'script.googleusercontent.com'];
  const isAllowed = allowedHosts.some((h) => host === h || host.endsWith(`.${h}`));
  if (!isAllowed) {
    return {
      valid: false,
      error: 'Domain harus berasal dari script.google.com atau script.googleusercontent.com.',
    };
  }
  return { valid: true, url: parsed.toString() };
}

function looksLikeHtmlLoginPage(text: string, contentType: string): boolean {
  const lower = text.trim().toLowerCase();
  if (contentType.toLowerCase().includes('text/html')) return true;
  if (
    lower.startsWith('<!doctype') ||
    lower.startsWith('<html') ||
    lower.includes('accounts.google.com') ||
    lower.includes('servicelogin')
  ) {
    return true;
  }
  return false;
}

export async function testAppsScriptConnection(
  rawUrl: string
): Promise<{ ok: boolean; status?: number; message: string; payload?: unknown }> {
  const check = validateAppsScriptUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, message: check.error || 'URL tidak valid.' };
  }

  try {
    const res = await fetch(check.url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(APPS_SCRIPT_TIMEOUT_MS),
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    if (looksLikeHtmlLoginPage(text, contentType)) {
      return {
        ok: false,
        status: res.status,
        message:
          'Apps Script mengembalikan halaman HTML/login Google, bukan JSON. Pastikan akses Web App diatur ke "Siapa saja / Anyone" dan deploy ulang versi baru.',
      };
    }

    try {
      const json = JSON.parse(text);
      return {
        ok: res.ok,
        status: res.status,
        message: res.ok
          ? 'Koneksi Apps Script berhasil dan merespons JSON valid!'
          : `Apps Script merespons HTTP ${res.status}.`,
        payload: json,
      };
    } catch {
      return {
        ok: false,
        status: res.status,
        message: 'Respons Apps Script bukan JSON yang valid.',
      };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Gagal terhubung ke Apps Script.';
    return {
      ok: false,
      message: msg.includes('Timeout') || msg.includes('abort')
        ? 'Waktu koneksi habis (maksimal 8 detik).'
        : `Gagal menghubungi Apps Script: ${msg}`,
    };
  }
}

export async function sendResultToAppsScript(
  result: ExamResultRecord
): Promise<{ ok: boolean; error?: string }> {
  const rawUrl = getEffectiveAppsScriptUrl();
  if (!rawUrl) {
    return { ok: false, error: 'APPS_SCRIPT_URL belum diatur.' };
  }
  const check = validateAppsScriptUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, error: check.error || 'URL Apps Script tidak valid.' };
  }

  const rowValues = resultToSheetRow(result);
  const body = JSON.stringify({
    action: 'appendResult',
    headers: SHEETS_HEADERS_15,
    sessionId: result.sessionId,
    row: rowValues,
    record: result,
  });

  try {
    const res = await fetch(check.url, {
      method: 'POST',
      redirect: 'follow',
      signal: AbortSignal.timeout(APPS_SCRIPT_TIMEOUT_MS),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body,
    });
    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    if (looksLikeHtmlLoginPage(text, contentType)) {
      return {
        ok: false,
        error: 'Apps Script mengembalikan halaman HTML login. Atur akses deploy ke Anyone.',
      };
    }

    try {
      const json = JSON.parse(text) as {
        ok?: boolean;
        status?: string;
        error?: string;
        rootFolderUrl?: string;
        mapelFolderUrl?: string;
        studentFileUrl?: string;
      };
      if (!res.ok || json.ok === false) {
        return { ok: false, error: json.error || `HTTP ${res.status}` };
      }
      if (json.rootFolderUrl && typeof json.rootFolderUrl === 'string') {
        const store = readStore();
        if (store.config.rootFolderUrl !== json.rootFolderUrl) {
          store.config.rootFolderUrl = json.rootFolderUrl;
          writeStore(store);
        }
      }
      return { ok: true };
    } catch {
      return res.ok ? { ok: true } : { ok: false, error: `HTTP ${res.status}` };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Kesalahan jaringan Apps Script.';
    return { ok: false, error: msg };
  }
}

export const GOOGLE_APPS_SCRIPT_TEMPLATE = `/**
 * Google Apps Script Web App — MauPintar SAS Kelas 2 (Drive Folders & Sheets Auto-Sync 24 Jam)
 *
 * FITUR OTOMATIS:
 * 1. Membuat Folder Utama di Google Drive Guru: "MauPintar - SAS Kelas 2"
 * 2. Membuat Subfolder Otomatis per Mata Pelajaran (10 Mapel: B. Indonesia, B. Jawa, BTQ, Matematika, PAI, PJOK, Pancasila, Seni Rupa, B. Inggris, Seni Musik)
 * 3. Di dalam setiap folder mapel:
 *    a. Spreadsheet Rekap Nilai ("Rekap Nilai - [Nama Mapel]") dengan 15 kolom, otomatis diurutkan sesuai ABJAD NAMA SISWA (A-Z)
 *    b. Lembar Catatan Hasil Ujian & Pengawas Kejujuran Lengkap per Siswa (".txt")
 * 4. Di folder utama:
 *    - Master Spreadsheet "00_Master_Rekap_Semua_Mapel"
 * 5. Bekerja 24 jam nonstop tanpa guru harus membuka web ataupun login!
 *
 * PANDUAN MEMPERBARUI KODE APPS SCRIPT:
 * 1. Buka Google Apps Script Anda (script.google.com).
 * 2. Ganti seluruh isi kode dengan kode ini, lalu klik Simpan (ikon disket).
 * 3. Klik tombol biru 'Terapkan' (Deploy) di pojok kanan atas > 'Kelola deployment' (Manage deployments).
 * 4. Klik ikon pensil (Edit) > pada dropdown Versi pilih 'Versi baru' (New version).
 * 5. Klik 'Terapkan' (Deploy). Selesai! URL script tetap sama dan langsung otomatis membuat folder di Drive Anda.
 */

const ROOT_FOLDER_NAME = 'MauPintar - SAS Kelas 2';
const HEADERS = [
  'Waktu Kirim',
  'Nama Siswa',
  'Kelas',
  'Mata Pelajaran',
  'Mode',
  'Nilai Akhir (0-100)',
  'Status KKM 75',
  'Daftar Nomor Soal Benar',
  'Daftar Nomor Soal Salah',
  'Total Kecurangan',
  'Rincian Keluar Tab/Aplikasi',
  'Rincian Split-Screen/Keluar Fullscreen',
  'Rincian Salin/Tempel/Pintasan',
  'Status Kejujuran',
  'ID Sesi'
];

function getOrCreateRootFolder_() {
  const folders = DriveApp.getFoldersByName(ROOT_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(ROOT_FOLDER_NAME);
}

function getOrCreateMapelFolder_(rootFolder, subjectName) {
  const safeName = (subjectName || 'Umum').trim();
  const folders = rootFolder.getFoldersByName(safeName);
  if (folders.hasNext()) {
    return folders.next();
  }
  return rootFolder.createFolder(safeName);
}

function getOrCreateMapelSheet_(mapelFolder, subjectName) {
  const safeName = (subjectName || 'Umum').trim();
  const title = 'Rekap Nilai - ' + safeName;
  const files = mapelFolder.getFilesByName(title);
  let ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(title);
    const driveFile = DriveApp.getFileById(ss.getId());
    driveFile.moveTo(mapelFolder);
  }
  let sheet = ss.getSheetByName('Rekap Nilai');
  if (!sheet) {
    sheet = ss.getSheets()[0] || ss.insertSheet('Rekap Nilai');
    sheet.setName('Rekap Nilai');
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#D4EDDA');
  }
  return { ss: ss, sheet: sheet };
}

function getOrCreateMasterSheet_(rootFolder) {
  const title = '00_Master_Rekap_Semua_Mapel';
  const files = rootFolder.getFilesByName(title);
  let ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(title);
    const driveFile = DriveApp.getFileById(ss.getId());
    driveFile.moveTo(rootFolder);
  }
  let sheet = ss.getSheetByName('Semua Mapel');
  if (!sheet) {
    sheet = ss.getSheets()[0] || ss.insertSheet('Semua Mapel');
    sheet.setName('Semua Mapel');
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#CCE5FF');
  }
  return { ss: ss, sheet: sheet };
}

function saveStudentDetailReport_(mapelFolder, record, row) {
  const studentName = String(record.studentName || row[1] || 'Siswa').trim();
  const className = String(record.className || row[2] || '').trim();
  const score = String(record.score !== undefined ? record.score : row[5]);
  const cheatStatus = String(record.cheatStatus || row[13] || 'Jujur Penuh');
  const fileName = '[' + (className || 'Kelas 2') + '] ' + studentName + ' - Nilai ' + score + ' (' + cheatStatus + ').txt';

  const reportText = [
    '================================================================================',
    'LEMBAR CATATAN HASIL UJIAN SISWA — BIMBINGAN BELAJAR MAUPINTAR KELAS 2',
    '================================================================================',
    'Nama Lengkap Siswa : ' + studentName,
    'Kelas              : ' + (className || '-'),
    'Mata Pelajaran     : ' + (record.subjectName || row[3]),
    'Mode Ujian         : ' + (row[4] === 'latihan' ? 'Latihan Cepat (10 Soal)' : 'Simulasi Penuh (30 Soal)'),
    'Waktu Selesai      : ' + (record.submittedAt || row[0]),
    'Nilai Akhir        : ' + score + ' / 100',
    'Status KKM 75      : ' + (row[6] || (Number(score) >= 75 ? 'Tuntas KKM 75' : 'Belum Tuntas (<75)')),
    'ID Sesi Ujian      : ' + (record.sessionId || row[14]),
    '',
    '--------------------------------------------------------------------------------',
    '1. RINGKASAN JAWABAN SISWA',
    '--------------------------------------------------------------------------------',
    'Total Soal         : ' + (record.totalQuestions || 30) + ' butir',
    'Jawaban Benar      : ' + (record.correctCount || 0) + ' butir',
    'Daftar Nomor Benar : ' + (Array.isArray(record.correctQuestionNumbers) ? record.correctQuestionNumbers.join(', ') : (row[7] || '-')),
    'Daftar Nomor Salah : ' + (Array.isArray(record.wrongQuestionNumbers) ? record.wrongQuestionNumbers.join(', ') : (row[8] || '-')),
    '',
    '--------------------------------------------------------------------------------',
    '2. CATATAN PENGAWAS KEJURUAN / AI DETECTOR LAYAR',
    '--------------------------------------------------------------------------------',
    'Status Kejujuran   : ' + cheatStatus,
    'Total Pelanggaran  : ' + (record.totalCheats || row[9] || 0) + ' kali',
    '- Keluar Tab / App : ' + (record.cheats?.tabBlur || row[10] || 0) + ' kali',
    '- Split-Screen/Full: ' + (record.cheats?.screenResize || row[11] || 0) + ' kali',
    '- Salin/Tempel/Key : ' + (record.cheats?.shortcutCopy || row[12] || 0) + ' kali',
    '',
    'Catatan Pengawas:',
    'Data terekam otomatis oleh sistem anti-kecurangan MauPintar selama ujian berlangsung.',
    '================================================================================'
  ].join('\\n');

  const existingFiles = mapelFolder.getFilesByName(fileName);
  if (existingFiles.hasNext()) {
    const existingFile = existingFiles.next();
    existingFile.setContent(reportText);
    return existingFile;
  }
  return mapelFolder.createFile(fileName, reportText, MimeType.PLAIN_TEXT);
}

function doGet() {
  try {
    const rootFolder = getOrCreateRootFolder_();
    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        service: 'MauPintar SAS Kelas 2 Drive & Sheets Sync',
        rootFolderName: rootFolder.getName(),
        rootFolderUrl: rootFolder.getUrl(),
        timestamp: new Date().toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
  } catch (lockErr) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: 'Server sibuk (lock timeout), silakan coba lagi.' })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  try {
    let raw = '';
    if (e && e.postData && e.postData.contents) {
      raw = e.postData.contents;
    } else if (e && e.parameter && e.parameter.data) {
      raw = e.parameter.data;
    }

    let payload = {};
    if (raw) {
      try {
        payload = JSON.parse(raw);
      } catch (pErr) {
        payload = {};
      }
    }

    const row = payload.row;
    const record = payload.record || {};
    const sessionId = String(payload.sessionId || (Array.isArray(row) ? row[14] : '') || '').trim();
    if (!Array.isArray(row) || row.length < 15 || !sessionId) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Payload tidak lengkap atau ID Sesi kosong.' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const subjectName = String(record.subjectName || row[3] || 'Umum').trim();

    // 1. Folder Utama & Subfolder Mapel
    const rootFolder = getOrCreateRootFolder_();
    const mapelFolder = getOrCreateMapelFolder_(rootFolder, subjectName);

    // 2. Spreadsheet Mapel
    const mapelObj = getOrCreateMapelSheet_(mapelFolder, subjectName);
    const mapelSheet = mapelObj.sheet;
    const lastRow = mapelSheet.getLastRow();

    let duplicate = false;
    if (lastRow > 1) {
      const existingIds = mapelSheet.getRange(2, 15, lastRow - 1, 1).getValues().flat().map(String);
      if (existingIds.indexOf(sessionId) !== -1) {
        duplicate = true;
      }
    }

    if (!duplicate) {
      mapelSheet.appendRow(row);
      // Urutkan siswa berdasarkan Nama Siswa (Kolom 2 / B, A-Z)
      const newLastRow = mapelSheet.getLastRow();
      if (newLastRow > 2) {
        mapelSheet.getRange(2, 1, newLastRow - 1, HEADERS.length).sort({ column: 2, ascending: true });
      }
    }

    // 3. Simpan Catatan Hasil Ujian Siswa (.txt) di dalam folder mapel
    const studentFile = saveStudentDetailReport_(mapelFolder, record, row);

    // 4. Update juga Master Spreadsheet di Folder Utama
    try {
      const masterObj = getOrCreateMasterSheet_(rootFolder);
      const masterSheet = masterObj.sheet;
      const masterLastRow = masterSheet.getLastRow();
      let masterDup = false;
      if (masterLastRow > 1) {
        const masterIds = masterSheet.getRange(2, 15, masterLastRow - 1, 1).getValues().flat().map(String);
        if (masterIds.indexOf(sessionId) !== -1) masterDup = true;
      }
      if (!masterDup) {
        masterSheet.appendRow(row);
      }
    } catch (ignoreMaster) {}

    return ContentService.createTextOutput(
      JSON.stringify({
        ok: true,
        appended: !duplicate,
        duplicate: duplicate,
        sessionId: sessionId,
        rootFolderName: rootFolder.getName(),
        rootFolderUrl: rootFolder.getUrl(),
        mapelFolderName: mapelFolder.getName(),
        mapelFolderUrl: mapelFolder.getUrl(),
        studentFileName: studentFile.getName(),
        studentFileUrl: studentFile.getUrl()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}`;
