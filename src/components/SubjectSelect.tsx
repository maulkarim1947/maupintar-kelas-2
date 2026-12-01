import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Download, Play, Printer, RotateCcw, UserCog, Zap } from 'lucide-react';
import { SUBJECTS } from '../content/subjects.ts';
import { MATERI_INTI_LIST } from '../content/materiInti.ts';
import { downloadCompletePrintModule } from '../utils/printModuleGenerator.ts';
import type { BlockAccent, ExamDraft, ExamMode, StudentProfile, SubjectId } from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface SubjectSelectProps {
  student: StudentProfile;
  savedDraft: ExamDraft | null;
  onChangeIdentity: () => void;
  onStartRequest: (subjectId: SubjectId, mode: ExamMode) => void;
  onResumeDraft: (draft: ExamDraft) => void;
  onDiscardDraft: () => void;
  onOpenMateri: (subjectId: SubjectId) => void;
}

const ACCENT_STYLES: Record<BlockAccent, string> = {
  emerald: 'bg-[#1F9D55] text-white border-[#124E2B]',
  oak: 'bg-[#B47B44] text-white border-[#5C3A1B]',
  diamond: 'bg-[#0284C7] text-white border-[#074366]',
  lapis: 'bg-[#2563EB] text-white border-[#1E3A8A]',
  gold: 'bg-[#D97706] text-white border-[#78350F]',
  redstone: 'bg-[#DC2626] text-white border-[#7F1D1D]',
  copper: 'bg-[#C2410C] text-white border-[#7C2D12]',
  stone: 'bg-[#57534E] text-white border-[#292524]',
};

export const SubjectSelect: React.FC<SubjectSelectProps> = ({
  student,
  savedDraft,
  onChangeIdentity,
  onStartRequest,
  onResumeDraft,
  onDiscardDraft,
  onOpenMateri,
}) => {
  const [selectedMode, setSelectedMode] = useState<ExamMode>('simulasi');

  useEffect(() => {
    soundEngine.setCurrentContext(
      `Halo ${student.name} dari kelas ${student.className}. Pilih mode ujian dan mata pelajaran yang ingin kamu kerjakan, atau pelajari Materi Inti terlebih dahulu.`,
      'id-ID',
      true
    );
  }, [student.name, student.className]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Student Greeting + Mode Switcher */}
      <div className="mc-card p-5 sm:p-6 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <p className="text-xs font-bold text-[#14532D] mb-1">
            Peserta Ujian Aktif · {student.className}
          </p>
          <h1 className="font-pixel text-xl sm:text-2xl text-[#1E241E]">
            Halo, {student.name}!
          </h1>
          <p className="text-sm text-[#4A5248] mt-1">
            Pilih mode ujian lalu klik salah satu dari {SUBJECTS.length} mata pelajaran SAS Ganjil Kelas 2.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-[#EAE7DF] p-1.5 border-3 border-[#3B4239]">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                setSelectedMode('simulasi');
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                selectedMode === 'simulasi'
                  ? 'bg-[#1F9D55] text-white border-2 border-[#124E2B]'
                  : 'text-[#3B4239] hover:text-[#1E241E]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Simulasi Penuh (30 Soal · 45 Menit)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                setSelectedMode('latihan');
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                selectedMode === 'latihan'
                  ? 'bg-[#0284C7] text-white border-2 border-[#074366]'
                  : 'text-[#3B4239] hover:text-[#1E241E]'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Latihan Cepat (10 Soal · 15 Menit)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              onChangeIdentity();
            }}
            className="mc-btn mc-btn-stone px-3.5 py-2.5 text-xs sm:text-sm"
          >
            <UserCog className="w-4 h-4" />
            <span>Ganti Nama/Kelas</span>
          </button>
        </div>
      </div>

      {/* Resume Unfinished Exam Draft Banner */}
      {savedDraft && (
        <div className="mc-card-oak p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#7C2D12]">
              Progres Tersimpan Otomatis · {savedDraft.subjectName}
            </p>
            <h2 className="text-base sm:text-lg font-extrabold text-[#1E241E]">
              Lanjutkan ujian yang belum selesai?
            </h2>
            <p className="text-sm text-[#5C3A1B]">
              Terjawab {Object.keys(savedDraft.answers).length} dari {savedDraft.questions.length} soal
              · Sisa waktu {Math.floor(savedDraft.remainingSeconds / 60)} menit{' '}
              {savedDraft.remainingSeconds % 60} detik.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playEmeraldChime();
                onResumeDraft(savedDraft);
              }}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Lanjutkan Ujian</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onDiscardDraft();
              }}
              className="mc-btn mc-btn-stone px-3.5 py-2.5 text-sm"
            >
              Hapus Draf
            </button>
          </div>
        </div>
      )}

      {/* Quick Preparation & Printable Study Module Banner */}
      <div className="mc-card bg-[#EFF6FF] border-3 border-[#0284C7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-[#0284C7] shrink-0" />
          <div>
            <p className="font-pixel text-xs sm:text-sm text-[#074366]">
              PERSIAPKAN DIRI SEBELUM SIMULASI SAS
            </p>
            <p className="text-xs text-[#2D332B] mt-0.5">
              Tersedia rangkuman materi standar Kemendikbud &amp; modul siap cetak A4 (maksimal 2 halaman per mapel).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              downloadCompletePrintModule(MATERI_INTI_LIST, SUBJECTS);
            }}
            className="mc-btn mc-btn-diamond px-3 py-1.5 text-xs flex items-center gap-1.5"
            title={`Unduh 1 File Modul Cetak Lengkap ${SUBJECTS.length} Mapel (${SUBJECTS.length * 2} Halaman)`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Unduh Modul Cetak (1 File)</span>
          </button>
        </div>
      </div>

      {/* Subject Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SUBJECTS.map((subj, idx) => (
          <div key={subj.id} className="mc-card flex flex-col justify-between overflow-hidden">
            <div>
              <div className={`px-4 py-3 border-b-3 ${ACCENT_STYLES[subj.accent]}`}>
                <p className="text-xs font-bold opacity-90">
                  Mapel {String(idx + 1).padStart(2, '0')} · {subj.questionCount} Bank Soal
                </p>
                <h3 className="font-pixel text-base leading-snug mt-0.5">{subj.name}</h3>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#4A5248] leading-relaxed">{subj.description}</p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-1 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlockClick();
                  onStartRequest(subj.id, selectedMode);
                }}
                className="w-full mc-btn mc-btn-emerald py-2.5 text-sm"
              >
                <Play className="w-4 h-4" />
                <span>
                  {selectedMode === 'simulasi' ? 'Mulai Simulasi (30)' : 'Mulai Latihan (10)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlockClick();
                  onOpenMateri(subj.id);
                }}
                className="w-full mc-btn mc-btn-stone py-2 text-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Baca Materi Inti</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
