import fs from 'fs';
import path from 'path';
import type { ExamDraft, ExamResultRecord } from '../src/types.ts';

export interface StoreConfig {
  appsScriptUrlOverride?: string;
  teacherPasscodeHash?: string;
  spreadsheetId?: string;
  spreadsheetUrl?: string;
  rootFolderUrl?: string;
}

export interface StoreData {
  results: ExamResultRecord[];
  drafts: Record<string, ExamDraft>;
  config: StoreConfig;
}

export const PERMANENT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzIV4lJi6OodT5ZOEVpc0bUr0Bh0Nsw2cAasjNevqOJmPJdc_yD4uypU50zlUwH-dYpWw/exec';
export const PERMANENT_SPREADSHEET_ID =
  '1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U';
export const PERMANENT_SPREADSHEET_URL =
  'https://docs.google.com/spreadsheets/d/1_bzdAZWkCIYzxh-3Hmp2n4RTBdjBLunUxz4C67d5C5U/edit';
export const DEFAULT_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/my-drive';

const DEFAULT_STORE: StoreData = {
  results: [],
  drafts: {},
  config: {
    spreadsheetId: PERMANENT_SPREADSHEET_ID,
    spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
    appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
    rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL,
  },
};

const PRIMARY_DIR = path.resolve(process.cwd(), 'data');
const PRIMARY_FILE = path.join(PRIMARY_DIR, 'store.json');
const TMP_FILE = '/tmp/maupintar-store.json';

let resolvedWriteFile: string | null = null;
let memoryFallbackStore: StoreData | null = null;

function safeParseStore(raw: string): StoreData {
  try {
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const cfg = parsed.config && typeof parsed.config === 'object' ? parsed.config : {};
    return {
      results: Array.isArray(parsed.results) ? parsed.results : [],
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      config: {
        ...cfg,
        spreadsheetId: cfg.spreadsheetId || PERMANENT_SPREADSHEET_ID,
        spreadsheetUrl: cfg.spreadsheetUrl || PERMANENT_SPREADSHEET_URL,
        appsScriptUrlOverride: cfg.appsScriptUrlOverride || PERMANENT_APPS_SCRIPT_URL,
        rootFolderUrl: cfg.rootFolderUrl || DEFAULT_DRIVE_FOLDER_URL,
      },
    };
  } catch {
    return {
      results: [],
      drafts: {},
      config: {
        spreadsheetId: PERMANENT_SPREADSHEET_ID,
        spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
        appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
        rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL,
      },
    };
  }
}

function getWritableStorePath(): string {
  if (resolvedWriteFile) return resolvedWriteFile;

  // Try primary data/store.json first
  try {
    if (!fs.existsSync(PRIMARY_DIR)) {
      fs.mkdirSync(PRIMARY_DIR, { recursive: true });
    }
    if (!fs.existsSync(PRIMARY_FILE)) {
      fs.writeFileSync(PRIMARY_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
    } else {
      fs.accessSync(PRIMARY_FILE, fs.constants.W_OK);
    }
    resolvedWriteFile = PRIMARY_FILE;
    return resolvedWriteFile;
  } catch {
    // Fallback to /tmp on read-only serverless filesystems (e.g., Vercel)
    try {
      if (!fs.existsSync(TMP_FILE)) {
        if (fs.existsSync(PRIMARY_FILE)) {
          fs.copyFileSync(PRIMARY_FILE, TMP_FILE);
        } else {
          fs.writeFileSync(TMP_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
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

export function readStore(): StoreData {
  if (memoryFallbackStore) {
    return memoryFallbackStore;
  }
  const target = getWritableStorePath();
  try {
    if (fs.existsSync(target)) {
      const raw = fs.readFileSync(target, 'utf8');
      return safeParseStore(raw);
    }
    if (fs.existsSync(PRIMARY_FILE)) {
      const raw = fs.readFileSync(PRIMARY_FILE, 'utf8');
      return safeParseStore(raw);
    }
  } catch {
    // Ignore read errors and return clean default
  }
  return {
    results: [],
    drafts: {},
    config: {
      spreadsheetId: PERMANENT_SPREADSHEET_ID,
      spreadsheetUrl: PERMANENT_SPREADSHEET_URL,
      appsScriptUrlOverride: PERMANENT_APPS_SCRIPT_URL,
      rootFolderUrl: DEFAULT_DRIVE_FOLDER_URL,
    },
  };
}

export function writeStore(data: StoreData): void {
  const target = getWritableStorePath();
  const payload = JSON.stringify(data, null, 2);
  try {
    const tmpTarget = `${target}.${process.pid}.tmp`;
    fs.writeFileSync(tmpTarget, payload, 'utf8');
    fs.renameSync(tmpTarget, target);
    memoryFallbackStore = null;
  } catch {
    try {
      fs.writeFileSync(TMP_FILE, payload, 'utf8');
      resolvedWriteFile = TMP_FILE;
      memoryFallbackStore = null;
    } catch {
      memoryFallbackStore = data;
    }
  }
}
