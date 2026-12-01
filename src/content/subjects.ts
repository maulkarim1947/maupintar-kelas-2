import type { SubjectId, SubjectMeta } from '../types.ts';

export const INSTITUTION_NAME = 'MauPintar';
export const GRADE_LABEL = 'Kelas 2 SD';
export const REGION_LABEL = 'Kabupaten Sidoarjo';
export const EXAM_PERIOD_LABEL = 'SAS Ganjil Kurikulum Merdeka';

export const CLASS_OPTIONS = ['2A', '2B', '2C', '2D', '2E'] as const;

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'bahasa-indonesia',
    name: 'Bahasa Indonesia',
    shortName: 'B. Indonesia',
    description: 'Perasaan tokoh (Mimi Marah, Kacamata Kadek), EYD V, SPOK, kata depan di, serta keluarga & Noken.',
    accent: 'emerald',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'bahasa-inggris',
    name: 'Bahasa Inggris',
    shortName: 'B. Inggris',
    description: 'My Next Words Grade 2: Fruits, Do You Like, Classroom Objects, Numbers 11–20, Prepositions, & Family.',
    accent: 'diamond',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'bahasa-jawa',
    name: 'Bahasa Jawa',
    shortName: 'B. Jawa',
    description: 'Alam semesta, swara jejeg-miring, dolanan tradhisional, basa krama alus, J-W-L-K, lan teks narasi.',
    accent: 'oak',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'btq',
    name: 'Baca Tulis Al-Qur’an (BTQ)',
    shortName: 'BTQ',
    description: 'Menulis & menyambung huruf hijaiah, 6 huruf pemutus, harakat, mad thabi’i, Al-Fatihah, dan Al-Ikhlas.',
    accent: 'lapis',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'matematika',
    name: 'Matematika',
    shortName: 'Matematika',
    description: 'Bilangan puluhan-satuan, perbandingan, hitung maju-mundur, bangun datar, bangun ruang, posisi, dan pola.',
    accent: 'copper',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'pai',
    name: 'PAI & Budi Pekerti',
    shortName: 'PAI',
    description: 'Surah An-Nas, makharijul huruf, 4 Asmaulhusna, akhlak terpuji, azan-iqamah, salat fardu, dan Nabi Nuh a.s.',
    accent: 'gold',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'pjok',
    name: 'PJOK',
    shortName: 'PJOK',
    description: 'Gerak lokomotor, nonlokomotor, manipulatif, fair play, kolaborasi tim, kecepatan, kelentukan, & keseimbangan.',
    accent: 'redstone',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'pancasila',
    name: 'Pendidikan Pancasila',
    shortName: 'Pancasila',
    description: 'Aturan keluarga, lambang Garuda Pancasila, makna bulu 17-8-45, 5 sila, pengamalan, dan tokoh perumus.',
    accent: 'emerald',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'seni-musik',
    name: 'Seni Musik',
    shortName: 'Seni Musik',
    description: 'Bunyi alam & buatan, timbre, media bunyi, ketukan & birama 2/4–4/4, alat musik ritmis-melodis, & lagu anak.',
    accent: 'diamond',
    speechLang: 'id-ID',
    questionCount: 30,
  },
  {
    id: 'seni-rupa',
    name: 'Seni Rupa',
    shortName: 'Seni Rupa',
    description: 'Garis & bidang organis-geometris, warna primer-sekunder, 2D/3D, teknik ATM, dussel, kolase, cubit, dan pilin.',
    accent: 'stone',
    speechLang: 'id-ID',
    questionCount: 30,
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectMeta> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectMeta>
);
