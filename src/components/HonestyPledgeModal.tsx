import React, { useEffect, useState } from 'react';
import { CheckSquare, Maximize2, ShieldCheck, Square, X } from 'lucide-react';
import type { ExamMode, StudentProfile, SubjectMeta } from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface HonestyPledgeModalProps {
  subject: SubjectMeta;
  mode: ExamMode;
  student: StudentProfile;
  onCancel: () => void;
  onConfirmStart: (useFullscreen: boolean) => void;
}

const PLEDGES = [
  'Saya berjanji mengerjakan soal dengan jujur tanpa membuka buku, catatan, atau dibantu orang lain.',
  'Saya berjanji tetap berada di layar ujian (tidak pindah tab, tidak split-screen, dan tidak menyalin teks).',
  'Saya siap nilai dan catatan pengawasan layar dikirim otomatis ke guru bimbingan belajar MauPintar.',
] as const;

export const HonestyPledgeModal: React.FC<HonestyPledgeModalProps> = ({
  subject,
  mode,
  student,
  onCancel,
  onConfirmStart,
}) => {
  // Automatically reset whenever subject changes
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [useFullscreen, setUseFullscreen] = useState(true);

  useEffect(() => {
    setChecked([false, false, false]);
    soundEngine.setCurrentContext(
      `Persiapan ujian ${subject.name}. Centang tiga ikrar kejujuran sebelum menekan tombol Mulai Ujian.`,
      'id-ID',
      true
    );
  }, [subject.id, subject.name]);

  const togglePledge = (idx: 0 | 1 | 2) => {
    soundEngine.playBlockClick();
    setChecked((prev) => {
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[idx] = !next[idx];
      return next;
    });
  };

  const allChecked = checked[0] && checked[1] && checked[2];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pledge-title"
    >
      <div className="mc-card max-w-xl w-full bg-white overflow-hidden my-auto">
        <div className="bg-[#1F9D55] text-white px-5 py-4 border-b-3 border-[#124E2B] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 shrink-0" />
            <div>
              <p className="text-xs font-bold text-emerald-100">
                {student.name} · {student.className}
              </p>
              <h2 id="pledge-title" className="font-pixel text-base sm:text-lg">
                Ikrar Kejujuran Ujian
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              onCancel();
            }}
            className="p-1.5 bg-[#124E2B] hover:bg-black/30 text-white cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="bg-[#FAF7F0] border-2 border-[#D6D2C8] p-3.5 text-sm">
            <p className="font-bold text-[#1E241E]">
              {subject.name} —{' '}
              {mode === 'simulasi'
                ? 'Simulasi Penuh (30 Soal · 45 Menit)'
                : 'Latihan Cepat (10 Soal · 15 Menit)'}
            </p>
            <p className="text-xs text-[#4A5248] mt-0.5">
              Urutan soal dan pilihan jawaban akan diacak otomatis untuk sesi ini.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-extrabold text-[#1E241E]">
              Wajib centang 3 Ikrar Kejujuran:
            </p>
            {PLEDGES.map((text, idx) => {
              const i = idx as 0 | 1 | 2;
              const isChecked = checked[i];
              return (
                <button
                  key={text}
                  type="button"
                  onClick={() => togglePledge(i)}
                  className={`w-full text-left p-3.5 border-3 flex items-start gap-3 transition-colors cursor-pointer ${
                    isChecked
                      ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
                      : 'bg-[#FAF7F0] border-[#4A5248] text-[#1E241E] hover:bg-[#F1ECE1]'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-[#1F9D55] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-[#4A5248] shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm font-medium leading-snug">{text}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playBlockClick();
              setUseFullscreen((v) => !v);
            }}
            className={`w-full text-left p-3.5 border-3 flex items-center justify-between gap-3 cursor-pointer ${
              useFullscreen
                ? 'bg-[#EFF6FF] border-[#0284C7] text-[#074366]'
                : 'bg-[#FAF7F0] border-[#4A5248] text-[#4A5248]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Maximize2 className="w-5 h-5 shrink-0" />
              <div>
                <p className="text-sm font-bold">Mode Layar Penuh (Disarankan)</p>
                <p className="text-xs opacity-85">
                  Membantu fokus mengerjakan soal tanpa gangguan aplikasi lain
                </p>
              </div>
            </div>
            <span className="text-xs font-extrabold px-2 py-1 border-2 border-current">
              {useFullscreen ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onCancel();
              }}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={!allChecked}
              onClick={() => {
                soundEngine.playEmeraldChime();
                onConfirmStart(useFullscreen);
              }}
              className="mc-btn mc-btn-emerald px-5 py-2.5 text-sm"
            >
              Mulai Ujian Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
