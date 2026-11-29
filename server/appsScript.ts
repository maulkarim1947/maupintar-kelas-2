import net from 'net';
import { resultToSheetRow, SHEETS_HEADERS_15, type ExamResultRecord } from '../src/types.ts';
import { readStore } from './storage.ts';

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
      const json = JSON.parse(text) as { ok?: boolean; status?: string; error?: string };
      if (!res.ok || json.ok === false) {
        return { ok: false, error: json.error || `HTTP ${res.status}` };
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
 * Google Apps Script Web App — MauPintar SAS Kelas 2 (24 Jam Auto-Sync)
 * Fitur: LockService anti-duplikat per ID Sesi + Format 15 Kolom Otomatis
 *
 * PANDUAN AKTIVASI 24 JAM TANPA GURU HARUS LOGIN:
 * 1. Buat Spreadsheet Google baru (atau buka yang sudah ada).
 * 2. Klik menu 'Ekstensi' (Extensions) > 'Apps Script'.
 * 3. Hapus seluruh kode bawaan, lalu tempel (Paste) seluruh kode ini.
 * 4. Klik ikon 'Simpan' (ikon disket).
 * 5. Klik tombol biru 'Terapkan' (Deploy) di pojok kanan atas > 'Deployment baru' (New deployment).
 * 6. Klik ikon gerigi di sebelah 'Pilih jenis' > pilih 'Aplikasi Web' (Web app).
 * 7. Konfigurasi penting:
 *    - Deskripsi: MauPintar 24 Jam
 *    - Jalankan sebagai (Execute as): Saya (Me - email akun Google guru)
 *    - Siapa yang memiliki akses (Who has access): Siapa saja (Anyone)  <-- WAJIB PILIH 'SIAPA SAJA'
 * 8. Klik 'Terapkan' (Deploy) lalu berikan izin akses Google (Akses Lanjutan > Buka projek).
 * 9. Salin 'URL Aplikasi Web' (yang berakhiran /exec).
 * 10. Tempel URL tersebut ke kolom APPS_SCRIPT_URL di Panel Guru MauPintar lalu klik 'Simpan URL' & 'Uji Koneksi'.
 * SELESAI! Nilai siswa akan masuk otomatis ke spreadsheet 24 jam nonstop tanpa guru harus membuka web ataupun login.
 */
const SHEET_NAME = 'Rekap Nilai';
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

function getOrInitSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0] || ss.insertSheet(SHEET_NAME);
    sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function doGet() {
  const sheet = getOrInitSheet_();
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      service: 'MauPintar SAS Kelas 2 Apps Script',
      totalRows: Math.max(0, sheet.getLastRow() - 1),
      timestamp: new Date().toISOString()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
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
    const sessionId = String(payload.sessionId || (Array.isArray(row) ? row[14] : '') || '').trim();
    if (!Array.isArray(row) || row.length < 15 || !sessionId) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Payload tidak lengkap atau ID Sesi kosong.' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrInitSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existingIds = sheet.getRange(2, 15, lastRow - 1, 1).getValues().flat().map(String);
      if (existingIds.indexOf(sessionId) !== -1) {
        return ContentService.createTextOutput(
          JSON.stringify({ ok: true, duplicate: true, sessionId: sessionId })
        ).setMimeType(ContentService.MimeType.JSON);
      }
    }

    sheet.appendRow(row);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, appended: true, sessionId: sessionId })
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
