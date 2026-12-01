import React, { useEffect, useState } from 'react';
import { ShieldAlert, ArrowRight, UserCheck } from 'lucide-react';
import { CLASS_OPTIONS, EXAM_PERIOD_LABEL, GRADE_LABEL, REGION_LABEL, SUBJECTS } from '../content/subjects.ts';
import { ALL_QUESTIONS } from '../content/bankSoal.ts';
import type { StudentProfile } from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface StudentGateProps {
  initialStudent: StudentProfile | null;
  onComplete: (profile: StudentProfile) => void;
  onOpenTeacherPanel: () => void;
}

const WELCOME_BANNER = '/src/assets/images/minecraft_welcome_banner_1795923552946.jpg';

export const StudentGate: React.FC<StudentGateProps> = ({
  initialStudent,
  onComplete,
  onOpenTeacherPanel,
}) => {
  const [name, setName] = useState(initialStudent?.name || '');
  const [selectedClass, setSelectedClass] = useState<string>(
    initialStudent?.className && CLASS_OPTIONS.includes(initialStudent.className as '2A')
      ? initialStudent.className
      : initialStudent?.className
        ? 'MANUAL'
        : '2A'
  );
  const [manualClass, setManualClass] = useState(
    initialStudent?.className && !CLASS_OPTIONS.includes(initialStudent.className as '2A')
      ? initialStudent.className
      : ''
  );
  const [error, setError] = useState('');

  useEffect(() => {
    soundEngine.setCurrentContext(
      'Selamat datang di Simulasi Ujian SAS Ganjil Kelas 2 Bimbingan Belajar MauPintar. Silakan isi nama lengkap dan pilih kelas kamu untuk mulai belajar.',
      'id-ID',
      true
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const finalClass =
      selectedClass === 'MANUAL' ? manualClass.trim().toUpperCase() : selectedClass;

    if (cleanName.length < 2) {
      soundEngine.playRedstoneAlert();
      setError('Mohon tulis Nama Lengkap kamu terlebih dahulu.');
      return;
    }
    if (!finalClass) {
      soundEngine.playRedstoneAlert();
      setError('Mohon pilih atau ketik Kelas kamu (contoh: 2A).');
      return;
    }

    soundEngine.playEmeraldChime();
    onComplete({ name: cleanName, className: finalClass });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Welcome Minecraft Banner & Hero */}
        <div className="lg:col-span-7 mc-card overflow-hidden flex flex-col">
          <div className="relative h-56 sm:h-72 bg-[#2B593F] overflow-hidden border-b-3 border-[#2D332B]">
            <img
              src={WELCOME_BANNER}
              alt="Ilustrasi Dunia Belajar MauPintar Bergaya Minecraft"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
              <img
                src="/logo-maupintar.png"
                alt="Logo MauPintar Transparan"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-md shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-white">
                <p className="text-xs sm:text-sm font-semibold text-emerald-200">
                  {GRADE_LABEL} · {REGION_LABEL}
                </p>
                <h1 className="font-pixel text-lg sm:text-2xl leading-snug text-balance">
                  Petualangan Ujian SAS MauPintar
                </h1>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 bg-[#FAF7F0]">
            <div>
              <h2 className="text-lg font-extrabold text-[#1E241E] mb-2">
                {EXAM_PERIOD_LABEL}
              </h2>
              <p className="text-sm sm:text-base text-[#4A5248] leading-relaxed">
                Berlatih {SUBJECTS.length} mata pelajaran lengkap ({ALL_QUESTIONS.length} soal dan pembahasan) serta baca ringkasan{' '}
                <strong className="text-[#1E241E]">Materi Inti Wajib Paham</strong> dengan suara pemandu.
                Siswa langsung masuk memakai nama dan kelas tanpa perlu login Google.
              </p>
            </div>

            {/* Mandatory Honest Exam / AI Detector Warning */}
            <div className="bg-[#FEF2F2] border-3 border-[#991B1B] p-4 flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-[#DC2626] shrink-0 mt-0.5" />
              <div className="text-sm text-[#7F1D1D] leading-relaxed">
                <p className="font-extrabold text-[#991B1B] mb-1">
                  Peringatan Pengawas Layar &amp; AI Detector
                </p>
                <p>
                  Sistem ini dilengkapi pengawas layar otomatis. Pindah tab, membuka aplikasi lain,
                  split-screen, keluar dari layar penuh, klik kanan, atau salin-tempel teks akan{' '}
                  <strong>tercatat otomatis</strong> dan dikirim langsung ke laporan guru MauPintar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Student Identity Form */}
        <div className="lg:col-span-5 mc-card p-5 sm:p-7 flex flex-col justify-between bg-white">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center gap-3 border-b-2 border-[#E5DEC9] pb-4">
              <div className="w-10 h-10 bg-[#1F9D55] border-2 border-[#124E2B] flex items-center justify-center text-white shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-pixel text-base sm:text-lg text-[#1E241E]">
                  Gerbang Masuk Siswa
                </h2>
                <p className="text-xs text-[#4A5248]">
                  Isi data diri yang benar sebelum memilih mata pelajaran
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-bold text-[#1E241E] mb-1.5"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="student-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Contoh: Wulan Ayu Lestari"
                className="w-full px-3.5 py-3 text-base bg-[#FAF7F0] border-3 border-[#2D332B] focus:outline-none focus:border-[#1F9D55]"
                autoComplete="name"
              />
            </div>

            <div>
              <span className="block text-sm font-bold text-[#1E241E] mb-2">
                Pilih Kelas
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CLASS_OPTIONS.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      soundEngine.playBlockClick();
                      setSelectedClass(cls);
                      setError('');
                    }}
                    className={`mc-btn py-2.5 text-sm ${
                      selectedClass === cls ? 'mc-btn-diamond' : 'mc-btn-stone'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playBlockClick();
                    setSelectedClass('MANUAL');
                    setError('');
                  }}
                  className={`mc-btn py-2.5 text-sm ${
                    selectedClass === 'MANUAL' ? 'mc-btn-oak' : 'mc-btn-stone'
                  }`}
                >
                  Lainnya
                </button>
              </div>

              {selectedClass === 'MANUAL' && (
                <div className="mt-3">
                  <label
                    htmlFor="manual-class"
                    className="block text-xs font-bold text-[#4A5248] mb-1"
                  >
                    Ketik Nama Kelas Manual
                  </label>
                  <input
                    id="manual-class"
                    type="text"
                    value={manualClass}
                    onChange={(e) => {
                      setManualClass(e.target.value);
                      setError('');
                    }}
                    placeholder="Contoh: 2F"
                    maxLength={12}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border-3 border-[#6E4726] focus:outline-none focus:border-[#1F9D55]"
                  />
                </div>
              )}
            </div>

            {error && (
              <div className="bg-[#FEF2F2] border-2 border-[#DC2626] px-3 py-2 text-sm font-bold text-[#991B1B]">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full mc-btn mc-btn-emerald py-3.5 text-base"
            >
              <span>Masuk &amp; Pilih Mapel</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t-2 border-[#E5DEC9] flex items-center justify-between text-xs text-[#4A5248]">
            <span>Khusus Pengajar MauPintar</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onOpenTeacherPanel();
              }}
              className="font-bold text-[#5C3A1B] underline hover:text-[#1E241E] cursor-pointer"
            >
              Buka Panel Guru
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
