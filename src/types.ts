export type SubjectId =
  | 'bahasa-indonesia'
  | 'bahasa-inggris'
  | 'bahasa-jawa'
  | 'btq'
  | 'matematika'
  | 'pai'
  | 'pjok'
  | 'pancasila'
  | 'seni-musik'
  | 'seni-rupa';

export type ExamMode = 'simulasi' | 'latihan';

export type CheatCategory = 'tab_blur' | 'screen_resize' | 'shortcut_copy';

export type CheatStatus = 'Jujur Penuh' | 'Perlu Perhatian' | 'Pelanggaran Fokus';

export type BlockAccent =
  | 'emerald'
  | 'oak'
  | 'diamond'
  | 'gold'
  | 'stone'
  | 'redstone'
  | 'lapis'
  | 'copper';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  accent: BlockAccent;
  speechLang: 'id-ID' | 'en-US';
  questionCount: number;
}

export interface QuestionTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface Question {
  id: string;
  number: number;
  subjectId: SubjectId;
  prompt: string;
  table?: QuestionTable;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ShuffledQuestion {
  id: string;
  originalNumber: number;
  displayOrder: number;
  prompt: string;
  table?: QuestionTable;
  /** Options in shuffled display order */
  options: Array<{
    label: string;
    text: string;
    originalIndex: number;
  }>;
  correctOriginalIndex: number;
  explanation: string;
}

export interface StudySource {
  title: string;
  publisher: string;
  url: string;
}

export interface StudyTableRow {
  topic: string;
  definition: string;
  details: string[];
  exampleOrTip: string;
}

export interface StudyChapter {
  id: string;
  title: string;
  atpGoal?: string;
  summary: string;
  conceptTable: StudyTableRow[];
  keyConcepts: string[];
  rulesAndFormulas: string[];
  thinkingPattern: string;
}

export interface StudyGuide {
  subjectId: SubjectId;
  overview: string;
  cpFaseA?: string;
  chapters: StudyChapter[];
  sources: StudySource[];
}

export interface StudentProfile {
  name: string;
  className: string;
}

export interface CheatBreakdown {
  tabBlur: number;
  screenResize: number;
  shortcutCopy: number;
}

export interface CheatEventLog {
  timestamp: string;
  category: CheatCategory;
  detail: string;
}

export interface ExamDraft {
  sessionId: string;
  studentName: string;
  className: string;
  subjectId: SubjectId;
  subjectName: string;
  mode: ExamMode;
  startedAt: string;
  durationSeconds: number;
  remainingSeconds: number;
  questions: ShuffledQuestion[];
  /** Map from question id to chosen originalIndex */
  answers: Record<string, number>;
  cheats: CheatBreakdown;
  cheatEvents: CheatEventLog[];
  updatedAt: string;
}

export interface ExamResultRecord {
  sessionId: string;
  submittedAt: string;
  studentName: string;
  className: string;
  subjectId: SubjectId;
  subjectName: string;
  mode: ExamMode;
  totalQuestions: number;
  correctCount: number;
  score: number;
  kkmStatus: 'Tuntas KKM 75' | 'Belum Tuntas (<75)';
  correctQuestionNumbers: number[];
  wrongQuestionNumbers: number[];
  totalCheats: number;
  cheats: CheatBreakdown;
  cheatStatus: CheatStatus;
  attemptNumber?: number;
  appsScriptSynced?: boolean;
  appsScriptError?: string;
  sheetsSynced?: boolean;
}

export const SHEETS_HEADERS_15 = [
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
  'ID Sesi',
] as const;

export function resultToSheetRow(r: ExamResultRecord): (string | number)[] {
  return [
    r.submittedAt,
    r.studentName,
    r.className,
    r.subjectName,
    r.mode === 'simulasi' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)',
    r.score,
    r.kkmStatus,
    r.correctQuestionNumbers.length > 0 ? r.correctQuestionNumbers.join(', ') : '-',
    r.wrongQuestionNumbers.length > 0 ? r.wrongQuestionNumbers.join(', ') : '-',
    r.totalCheats,
    r.cheats.tabBlur,
    r.cheats.screenResize,
    r.cheats.shortcutCopy,
    r.cheatStatus,
    r.sessionId,
  ];
}
