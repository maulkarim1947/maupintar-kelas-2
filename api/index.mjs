// server/app.ts
import express from "express";

// src/content/subjects.ts
var SUBJECTS = [
  {
    id: "bahasa-indonesia",
    name: "Bahasa Indonesia",
    shortName: "B. Indonesia",
    description: "Perasaan tokoh (Mimi Marah, Kacamata Kadek), EYD V, SPOK, kata depan di, serta keluarga & Noken.",
    accent: "emerald",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "bahasa-inggris",
    name: "Bahasa Inggris",
    shortName: "B. Inggris",
    description: "My Next Words Grade 2: Fruits, Do You Like, Classroom Objects, Numbers 11\u201320, Prepositions, & Family.",
    accent: "diamond",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "bahasa-jawa",
    name: "Bahasa Jawa",
    shortName: "B. Jawa",
    description: "Alam semesta, swara jejeg-miring, dolanan tradhisional, basa krama alus, J-W-L-K, lan teks narasi.",
    accent: "oak",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "btq",
    name: "Baca Tulis Al-Qur\u2019an (BTQ)",
    shortName: "BTQ",
    description: "Menulis & menyambung huruf hijaiah, 6 huruf pemutus, harakat, mad thabi\u2019i, Al-Fatihah, dan Al-Ikhlas.",
    accent: "lapis",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "matematika",
    name: "Matematika",
    shortName: "Matematika",
    description: "Bilangan puluhan-satuan, perbandingan, hitung maju-mundur, bangun datar, bangun ruang, posisi, dan pola.",
    accent: "copper",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "pai",
    name: "PAI & Budi Pekerti",
    shortName: "PAI",
    description: "Surah An-Nas, makharijul huruf, 4 Asmaulhusna, akhlak terpuji, azan-iqamah, salat fardu, dan Nabi Nuh a.s.",
    accent: "gold",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "pjok",
    name: "PJOK",
    shortName: "PJOK",
    description: "Gerak lokomotor, nonlokomotor, manipulatif, fair play, kolaborasi tim, kecepatan, kelentukan, & keseimbangan.",
    accent: "redstone",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "pancasila",
    name: "Pendidikan Pancasila",
    shortName: "Pancasila",
    description: "Aturan keluarga, lambang Garuda Pancasila, makna bulu 17-8-45, 5 sila, pengamalan, dan tokoh perumus.",
    accent: "emerald",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "seni-musik",
    name: "Seni Musik",
    shortName: "Seni Musik",
    description: "Bunyi alam & buatan, timbre, media bunyi, ketukan & birama 2/4\u20134/4, alat musik ritmis-melodis, & lagu anak.",
    accent: "diamond",
    speechLang: "id-ID",
    questionCount: 30
  },
  {
    id: "seni-rupa",
    name: "Seni Rupa",
    shortName: "Seni Rupa",
    description: "Garis & bidang organis-geometris, warna primer-sekunder, 2D/3D, teknik ATM, dussel, kolase, cubit, dan pilin.",
    accent: "stone",
    speechLang: "id-ID",
    questionCount: 30
  }
];
var SUBJECT_MAP = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {}
);

// server/appsScript.ts
import net from "net";

// src/types.ts
var SHEETS_HEADERS_15 = [
  "Waktu Kirim",
  "Nama Siswa",
  "Kelas",
  "Mata Pelajaran",
  "Mode",
  "Nilai Akhir (0-100)",
  "Status KKM 75",
  "Daftar Nomor Soal Benar",
  "Daftar Nomor Soal Salah",
  "Total Kecurangan",
  "Rincian Keluar Tab/Aplikasi",
  "Rincian Split-Screen/Keluar Fullscreen",
  "Rincian Salin/Tempel/Pintasan",
  "Status Kejujuran",
  "ID Sesi"
];
function resultToSheetRow(r) {
  return [
    r.submittedAt,
    r.studentName,
    r.className,
    r.subjectName,
    r.mode === "simulasi" ? "Simulasi Penuh (30 Soal)" : "Latihan Cepat (10 Soal)",
    r.score,
    r.kkmStatus,
    r.correctQuestionNumbers.length > 0 ? r.correctQuestionNumbers.join(", ") : "-",
    r.wrongQuestionNumbers.length > 0 ? r.wrongQuestionNumbers.join(", ") : "-",
    r.totalCheats,
    r.cheats.tabBlur,
    r.cheats.screenResize,
    r.cheats.shortcutCopy,
    r.cheatStatus,
    r.sessionId
  ];
}

// server/storage.ts
import fs from "fs";
import path from "path";
var PERMANENT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzIV4lJi6OodT5ZOEVpc0bUr0Bh0Nsw2cAasjNevqOJmPJdc_yD4uypU50zlUwH-dYpWw/exec";
var PERMANENT_SPREADSHEET_ID = "1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U";
var PERMANENT_SPREADSHEET_URL = "https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit";
var DEFAULT_DRIVE_FOLDER_URL = "https://drive.google.com/drive/my-drive";
var DEFAULT_STORE = {
  results: [],
  drafts: {},
  config: {
    spreadsheetId: PERMANENT_SPREADSHEET_ID,
    spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
    appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
    rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL
  }
};
var PRIMARY_DIR = path.resolve(process.cwd(), "data");
var PRIMARY_FILE = path.join(PRIMARY_DIR, "store.json");
var TMP_FILE = "/tmp/maupintar-store.json";
var resolvedWriteFile = null;
var memoryFallbackStore = null;
function safeParseStore(raw) {
  try {
    const parsed = JSON.parse(raw);
    const cfg = parsed.config && typeof parsed.config === "object" ? parsed.config : {};
    return {
      results: Array.isArray(parsed.results) ? parsed.results : [],
      drafts: parsed.drafts && typeof parsed.drafts === "object" ? parsed.drafts : {},
      config: {
        ...cfg,
        spreadsheetId: cfg.spreadsheetId || PERMANENT_SPREADSHEET_ID,
        spreadsheetUrl: cfg.spreadsheetUrl || PERMANENT_SPREADSHEET_URL,
        appsScriptUrlOverride: cfg.appsScriptUrlOverride || PERMANENT_APPS_SCRIPT_URL,
        rootFolderUrl: cfg.rootFolderUrl || DEFAULT_DRIVE_FOLDER_URL
      }
    };
  } catch {
    return {
      results: [],
      drafts: {},
      config: {
        spreadsheetId: PERMANENT_SPREADSHEET_ID,
        spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
        appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
        rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL
      }
    };
  }
}
function getWritableStorePath() {
  if (resolvedWriteFile) return resolvedWriteFile;
  try {
    if (!fs.existsSync(PRIMARY_DIR)) {
      fs.mkdirSync(PRIMARY_DIR, { recursive: true });
    }
    if (!fs.existsSync(PRIMARY_FILE)) {
      fs.writeFileSync(PRIMARY_FILE, JSON.stringify(DEFAULT_STORE, null, 2), "utf8");
    } else {
      fs.accessSync(PRIMARY_FILE, fs.constants.W_OK);
    }
    resolvedWriteFile = PRIMARY_FILE;
    return resolvedWriteFile;
  } catch {
    try {
      if (!fs.existsSync(TMP_FILE)) {
        if (fs.existsSync(PRIMARY_FILE)) {
          fs.copyFileSync(PRIMARY_FILE, TMP_FILE);
        } else {
          fs.writeFileSync(TMP_FILE, JSON.stringify(DEFAULT_STORE, null, 2), "utf8");
        }
      }
      resolvedWriteFile = TMP_FILE;
      return resolvedWriteFile;
    } catch {
      resolvedWriteFile = TMP_FILE;
      return resolvedWriteFile;
    }
  }
}
function readStore() {
  if (memoryFallbackStore) {
    return memoryFallbackStore;
  }
  const target = getWritableStorePath();
  try {
    if (fs.existsSync(target)) {
      const raw = fs.readFileSync(target, "utf8");
      return safeParseStore(raw);
    }
    if (fs.existsSync(PRIMARY_FILE)) {
      const raw = fs.readFileSync(PRIMARY_FILE, "utf8");
      return safeParseStore(raw);
    }
  } catch {
  }
  return {
    results: [],
    drafts: {},
    config: {
      spreadsheetId: PERMANENT_SPREADSHEET_ID,
      spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
      appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
      rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL
    }
  };
}
function writeStore(data) {
  const target = getWritableStorePath();
  const payload = JSON.stringify(data, null, 2);
  try {
    const tmpTarget = `${target}.${process.pid}.tmp`;
    fs.writeFileSync(tmpTarget, payload, "utf8");
    fs.renameSync(tmpTarget, target);
    memoryFallbackStore = null;
  } catch {
    try {
      fs.writeFileSync(TMP_FILE, payload, "utf8");
      resolvedWriteFile = TMP_FILE;
      memoryFallbackStore = null;
    } catch {
      memoryFallbackStore = data;
    }
  }
}

// server/appsScript.ts
var PERMANENT_DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzIV4lJi6OodT5ZOEVpc0bUr0Bh0Nsw2cAasjNevqOJmPJdc_yD4uypU50zlUwH-dYpWw/exec";
var PERMANENT_DEFAULT_SPREADSHEET_ID = "1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U";
var PERMANENT_DEFAULT_SPREADSHEET_URL = "https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit";
var APPS_SCRIPT_TIMEOUT_MS = 8e3;
function getEffectiveAppsScriptUrl() {
  const store = readStore();
  const override = (store.config.appsScriptUrlOverride || "").trim();
  if (override) return override;
  const env = (process.env.APPS_SCRIPT_URL || "").trim();
  if (env) return env;
  return PERMANENT_DEFAULT_APPS_SCRIPT_URL;
}
function getEffectiveSpreadsheetId() {
  const store = readStore();
  return (store.config.spreadsheetId || "").trim() || PERMANENT_DEFAULT_SPREADSHEET_ID;
}
function getEffectiveSpreadsheetUrl() {
  const store = readStore();
  return (store.config.spreadsheetUrl || "").trim() || PERMANENT_DEFAULT_SPREADSHEET_URL;
}
function getEffectiveDriveFolderUrl() {
  const store = readStore();
  return (store.config.rootFolderUrl || "").trim() || DEFAULT_DRIVE_FOLDER_URL;
}
function validateAppsScriptUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: "URL Apps Script tidak boleh kosong." };
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Format URL tidak valid." };
  }
  if (parsed.protocol !== "https:") {
    return { valid: false, error: "URL Apps Script wajib menggunakan HTTPS." };
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0" || host === "::1" || host.endsWith(".local") || host.startsWith("169.254.") || host.startsWith("10.") || host.startsWith("192.168.")) {
    return { valid: false, error: "Host internal atau privat tidak diperbolehkan." };
  }
  if (net.isIP(host) !== 0) {
    return { valid: false, error: "Gunakan domain resmi Apps Script (script.google.com)." };
  }
  const allowedHosts = ["script.google.com", "script.googleusercontent.com"];
  const isAllowed = allowedHosts.some((h) => host === h || host.endsWith(`.${h}`));
  if (!isAllowed) {
    return {
      valid: false,
      error: "Domain harus berasal dari script.google.com atau script.googleusercontent.com."
    };
  }
  return { valid: true, url: parsed.toString() };
}
function looksLikeHtmlLoginPage(text, contentType) {
  const lower = text.trim().toLowerCase();
  if (contentType.toLowerCase().includes("text/html")) return true;
  if (lower.startsWith("<!doctype") || lower.startsWith("<html") || lower.includes("accounts.google.com") || lower.includes("servicelogin")) {
    return true;
  }
  return false;
}
async function testAppsScriptConnection(rawUrl) {
  const check = validateAppsScriptUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, message: check.error || "URL tidak valid." };
  }
  try {
    const res = await fetch(check.url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(APPS_SCRIPT_TIMEOUT_MS),
      headers: { Accept: "application/json" }
    });
    const contentType = res.headers.get("content-type") || "";
    const text = await res.text();
    if (looksLikeHtmlLoginPage(text, contentType)) {
      return {
        ok: false,
        status: res.status,
        message: 'Apps Script mengembalikan halaman HTML/login Google, bukan JSON. Pastikan akses Web App diatur ke "Siapa saja / Anyone" dan deploy ulang versi baru.'
      };
    }
    try {
      const json = JSON.parse(text);
      return {
        ok: res.ok,
        status: res.status,
        message: res.ok ? "Koneksi Apps Script berhasil dan merespons JSON valid!" : `Apps Script merespons HTTP ${res.status}.`,
        payload: json
      };
    } catch {
      return {
        ok: false,
        status: res.status,
        message: "Respons Apps Script bukan JSON yang valid."
      };
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Gagal terhubung ke Apps Script.";
    return {
      ok: false,
      message: msg.includes("Timeout") || msg.includes("abort") ? "Waktu koneksi habis (maksimal 8 detik)." : `Gagal menghubungi Apps Script: ${msg}`
    };
  }
}
async function sendResultToAppsScript(result) {
  const rawUrl = getEffectiveAppsScriptUrl();
  if (!rawUrl) {
    return { ok: false, error: "APPS_SCRIPT_URL belum diatur." };
  }
  const check = validateAppsScriptUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, error: check.error || "URL Apps Script tidak valid." };
  }
  const rowValues = resultToSheetRow(result);
  const body = JSON.stringify({
    action: "appendResult",
    headers: SHEETS_HEADERS_15,
    sessionId: result.sessionId,
    row: rowValues,
    record: result
  });
  try {
    const res = await fetch(check.url, {
      method: "POST",
      redirect: "follow",
      signal: AbortSignal.timeout(APPS_SCRIPT_TIMEOUT_MS),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body
    });
    const contentType = res.headers.get("content-type") || "";
    const text = await res.text();
    if (looksLikeHtmlLoginPage(text, contentType)) {
      return {
        ok: false,
        error: "Apps Script mengembalikan halaman HTML login. Atur akses deploy ke Anyone."
      };
    }
    try {
      const json = JSON.parse(text);
      if (!res.ok || json.ok === false) {
        return { ok: false, error: json.error || `HTTP ${res.status}` };
      }
      if (json.rootFolderUrl && typeof json.rootFolderUrl === "string") {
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
    const msg = err instanceof Error ? err.message : "Kesalahan jaringan Apps Script.";
    return { ok: false, error: msg };
  }
}
var GOOGLE_APPS_SCRIPT_TEMPLATE = `/**
 * Google Apps Script Web App \u2014 MauPintar SAS Kelas 2 (Drive Folders & Sheets Auto-Sync 24 Jam)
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
    'LEMBAR CATATAN HASIL UJIAN SISWA \u2014 BIMBINGAN BELAJAR MAUPINTAR KELAS 2',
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

// server/auth.ts
import crypto from "crypto";
var EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32).toString("hex");
function getSigningKey() {
  const envSecret = (process.env.SESSION_SECRET || "").trim();
  if (envSecret) return envSecret;
  const envPass = (process.env.TEACHER_PASSCODE || "").trim();
  const pass = envPass || FIXED_TEACHER_PASSCODE;
  return crypto.createHash("sha256").update(`maupintar:${pass}`).digest("hex");
}
function sha256(value) {
  return crypto.createHash("sha256").update(value).digest();
}
var FIXED_TEACHER_PASSCODE = "mausan9502";
function getEffectiveTeacherPasscode() {
  const envPass = (process.env.TEACHER_PASSCODE || "").trim();
  if (envPass.length > 0) return envPass;
  return FIXED_TEACHER_PASSCODE;
}
function verifyTeacherPasscode(candidate) {
  const trimmed = candidate.trim();
  if (!trimmed) return false;
  const target = getEffectiveTeacherPasscode();
  return crypto.timingSafeEqual(sha256(trimmed), sha256(target));
}
function claimInitialPasscode(_newPasscode) {
  return { ok: false, error: "Sandi guru sudah ditetapkan secara permanen." };
}
function issueTeacherToken() {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + 1e3 * 60 * 60 * 12;
  const payloadObj = { role: "teacher", iat: issuedAt, exp: expiresAt };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSigningKey()).update(payloadB64).digest("base64url");
  return { token: `${payloadB64}.${sig}`, expiresAt };
}
function verifyTeacherToken(token) {
  if (!token || !token.includes(".")) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;
  const expectedSig = crypto.createHmac("sha256", getSigningKey()).update(payloadB64).digest("base64url");
  const sigBuf = Buffer.from(sigB64);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (payload.role !== "teacher") return false;
    if (!payload.exp || Date.now() > payload.exp) return false;
    return true;
  } catch {
    return false;
  }
}
function requireTeacherAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Sesi guru diperlukan. Silakan masuk terlebih dahulu." });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyTeacherToken(token)) {
    res.status(401).json({ error: "Token sesi guru tidak valid atau sudah kedaluwarsa." });
    return;
  }
  next();
}

// server/app.ts
function computeCheatStatus(total) {
  if (total <= 0) return "Jujur Penuh";
  if (total <= 2) return "Perlu Perhatian";
  return "Pelanggaran Fokus";
}
function createApp() {
  const app2 = express();
  app2.use(express.json({ limit: "1mb" }));
  app2.use("/api", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store, max-age=0");
    next();
  });
  app2.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "maupintar-sas-kelas2" });
  });
  app2.post("/api/sessions/draft", (req, res) => {
    const draft = req.body;
    if (!draft || typeof draft.sessionId !== "string" || !draft.sessionId.trim() || typeof draft.studentName !== "string" || typeof draft.subjectId !== "string") {
      res.status(400).json({ error: "Data draf sesi tidak valid." });
      return;
    }
    const store = readStore();
    store.drafts[draft.sessionId] = {
      ...draft,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    const cutoff = Date.now() - 1e3 * 60 * 60 * 24;
    for (const [sid, d] of Object.entries(store.drafts)) {
      const t = Date.parse(d.updatedAt || "");
      if (!Number.isNaN(t) && t < cutoff) {
        delete store.drafts[sid];
      }
    }
    writeStore(store);
    res.json({ ok: true, savedAt: store.drafts[draft.sessionId].updatedAt });
  });
  app2.get("/api/sessions/draft/:sessionId", (req, res) => {
    const sessionId = String(req.params.sessionId || "").trim();
    if (!sessionId) {
      res.status(400).json({ error: "ID sesi tidak valid." });
      return;
    }
    const store = readStore();
    const draft = store.drafts[sessionId];
    if (!draft) {
      res.status(404).json({ error: "Draf sesi tidak ditemukan." });
      return;
    }
    res.json({ ok: true, draft });
  });
  app2.post("/api/results", async (req, res) => {
    const body = req.body;
    if (!body || typeof body.sessionId !== "string" || !body.sessionId.trim() || typeof body.studentName !== "string" || !body.studentName.trim() || typeof body.className !== "string" || !body.className.trim() || typeof body.subjectId !== "string") {
      res.status(400).json({ error: "Data hasil ujian tidak lengkap." });
      return;
    }
    const subjectMeta = SUBJECT_MAP[body.subjectId];
    if (!subjectMeta) {
      res.status(400).json({ error: "Mata pelajaran tidak dikenali." });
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
    const record = {
      sessionId: body.sessionId.trim(),
      submittedAt: body.submittedAt || (/* @__PURE__ */ new Date()).toISOString(),
      studentName: body.studentName.trim().slice(0, 80),
      className: body.className.trim().slice(0, 24),
      subjectId: subjectMeta.id,
      subjectName: subjectMeta.name,
      mode: body.mode === "latihan" ? "latihan" : "simulasi",
      totalQuestions: Math.max(1, Number(body.totalQuestions || 30)),
      correctCount: Math.max(0, Number(body.correctCount || 0)),
      score,
      kkmStatus: score >= 75 ? "Tuntas KKM 75" : "Belum Tuntas (<75)",
      correctQuestionNumbers: Array.isArray(body.correctQuestionNumbers) ? body.correctQuestionNumbers.map(Number).filter((n) => !Number.isNaN(n)) : [],
      wrongQuestionNumbers: Array.isArray(body.wrongQuestionNumbers) ? body.wrongQuestionNumbers.map(Number).filter((n) => !Number.isNaN(n)) : [],
      totalCheats,
      cheats: { tabBlur, screenResize, shortcutCopy },
      cheatStatus: computeCheatStatus(totalCheats),
      appsScriptSynced: false,
      sheetsSynced: false
    };
    const syncResult = await sendResultToAppsScript(record);
    record.appsScriptSynced = syncResult.ok;
    if (!syncResult.ok && syncResult.error) {
      record.appsScriptError = syncResult.error;
    }
    store.results.unshift(record);
    delete store.drafts[record.sessionId];
    writeStore(store);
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
        })().catch(() => {
        });
      }
    }
    res.json({ ok: true, result: record });
  });
  app2.get("/api/teacher/auth-status", (_req, res) => {
    res.json({
      ok: true,
      configured: true
    });
  });
  app2.post("/api/teacher/setup-passcode", (req, res) => {
    const passcode = String(req.body?.passcode || "");
    const claimed = claimInitialPasscode(passcode);
    if (!claimed.ok) {
      res.status(400).json({ error: claimed.error || "Gagal menyimpan sandi awal." });
      return;
    }
    const { token, expiresAt } = issueTeacherToken();
    res.json({ ok: true, token, expiresAt });
  });
  app2.post("/api/teacher/login", (req, res) => {
    const passcode = String(req.body?.passcode || "");
    if (!verifyTeacherPasscode(passcode)) {
      res.status(401).json({ error: "Passcode guru salah." });
      return;
    }
    const { token, expiresAt } = issueTeacherToken();
    res.json({ ok: true, token, expiresAt });
  });
  app2.get("/api/teacher/results", requireTeacherAuth, (_req, res) => {
    const store = readStore();
    const envUrl = (process.env.APPS_SCRIPT_URL || "").trim();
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
        appsScriptTemplate: GOOGLE_APPS_SCRIPT_TEMPLATE
      }
    });
  });
  app2.post("/api/teacher/settings", requireTeacherAuth, (req, res) => {
    const body = req.body;
    const store = readStore();
    if (typeof body.appsScriptUrl === "string") {
      const trimmed = body.appsScriptUrl.trim();
      if (trimmed === "") {
        store.config.appsScriptUrlOverride = "";
      } else {
        const check = validateAppsScriptUrl(trimmed);
        if (!check.valid) {
          res.status(400).json({ error: check.error });
          return;
        }
        store.config.appsScriptUrlOverride = check.url;
      }
    }
    if (typeof body.spreadsheetId === "string" && body.spreadsheetId.trim()) {
      store.config.spreadsheetId = body.spreadsheetId.trim();
    }
    if (typeof body.spreadsheetUrl === "string" && body.spreadsheetUrl.trim()) {
      store.config.spreadsheetUrl = body.spreadsheetUrl.trim();
    }
    writeStore(store);
    res.json({
      ok: true,
      appsScriptUrl: getEffectiveAppsScriptUrl(),
      spreadsheetId: getEffectiveSpreadsheetId(),
      spreadsheetUrl: getEffectiveSpreadsheetUrl()
    });
  });
  app2.post("/api/teacher/test-apps-script", requireTeacherAuth, async (req, res) => {
    const candidate = String(req.body?.url || getEffectiveAppsScriptUrl());
    const result = await testAppsScriptConnection(candidate);
    res.status(result.ok ? 200 : 400).json(result);
  });
  app2.post("/api/teacher/send-test-row", requireTeacherAuth, async (_req, res) => {
    const testSessionId = `uji-koneksi-${Date.now()}`;
    const testRecord = {
      sessionId: testSessionId,
      submittedAt: (/* @__PURE__ */ new Date()).toISOString(),
      studentName: "Guru MauPintar (Uji Sistem)",
      className: "2A",
      subjectId: "matematika",
      subjectName: "Matematika",
      mode: "simulasi",
      totalQuestions: 30,
      correctCount: 30,
      score: 100,
      kkmStatus: "Tuntas KKM 75",
      correctQuestionNumbers: [1, 2, 3, 4, 5],
      wrongQuestionNumbers: [],
      totalCheats: 0,
      cheats: { tabBlur: 0, screenResize: 0, shortcutCopy: 0 },
      cheatStatus: "Jujur Penuh",
      appsScriptSynced: false,
      sheetsSynced: false
    };
    const outcome = await sendResultToAppsScript(testRecord);
    if (outcome.ok) {
      res.json({
        ok: true,
        sessionId: testSessionId,
        message: "Baris uji coba berhasil ditulis langsung ke Google Spreadsheet Anda!"
      });
    } else {
      res.status(400).json({
        ok: false,
        error: outcome.error || "Gagal mengirim baris uji coba ke Google Apps Script."
      });
    }
  });
  app2.post("/api/teacher/sync-apps-script", requireTeacherAuth, async (_req, res) => {
    const store = readStore();
    const pending = store.results.filter((r) => !r.appsScriptSynced);
    let syncedCount = 0;
    let lastError = "";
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
      error: lastError || void 0,
      results: store.results
    });
  });
  app2.post("/api/teacher/merge-sheets", requireTeacherAuth, (req, res) => {
    const body = req.body;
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
          sheetsSynced: true
        });
        addedFromSheet++;
      }
    }
    store.results.sort(
      (a, b) => Date.parse(b.submittedAt || "") - Date.parse(a.submittedAt || "")
    );
    if (typeof body.spreadsheetId === "string" && body.spreadsheetId.trim()) {
      store.config.spreadsheetId = body.spreadsheetId.trim();
    }
    if (typeof body.spreadsheetUrl === "string" && body.spreadsheetUrl.trim()) {
      store.config.spreadsheetUrl = body.spreadsheetUrl.trim();
    }
    writeStore(store);
    res.json({
      ok: true,
      addedFromSheet,
      results: store.results
    });
  });
  return app2;
}

// server/vercel-entry.ts
var app = createApp();
var vercel_entry_default = app;
export {
  vercel_entry_default as default
};
