import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CloudCheck,
  CloudOff,
  Download,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { ExamDraft, ExamResultRecord } from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface ExamResultViewProps {
  result: ExamResultRecord;
  draft: ExamDraft;
  onBackToSubjects: () => void;
  onOpenMateri: () => void;
}

const TROPHY_IMG = '/src/assets/images/minecraft_trophy_reward_1795923554064.jpg';

export const ExamResultView: React.FC<ExamResultViewProps> = ({
  result,
  draft,
  onBackToSubjects,
  onOpenMateri,
}) => {
  const [showReview, setShowReview] = useState(true);

  useEffect(() => {
    soundEngine.setCurrentContext(
      `Ujian ${result.subjectName} selesai. Nilai kamu ${result.score}. Status ${result.kkmStatus}. Status kejujuran ${result.cheatStatus}.`,
      'id-ID',
      true
    );
  }, [result]);

  const handleDownloadCertificate = () => {
    soundEngine.playBlockClick();
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FAF7F0';
    ctx.fillRect(0, 0, 800, 600);

    // Outer border
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#2D332B';
    ctx.strokeRect(4, 4, 792, 592);

    // Top banner
    ctx.fillStyle = '#14532D';
    ctx.fillRect(12, 12, 776, 90);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('BIMBINGAN BELAJAR MAUPINTAR KELAS 2', 400, 50);

    ctx.fillStyle = '#A7F3D0';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('SERTIFIKAT KELULUSAN & HASIL UJIAN SAS', 400, 78);

    // Content box
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(30, 120, 740, 440);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#3B4239';
    ctx.strokeRect(30, 120, 740, 440);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E241E';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`Nama Siswa : ${result.studentName}`, 60, 165);
    ctx.fillText(`Kelas      : ${result.className}`, 60, 205);
    ctx.fillText(`Mata Pel.  : ${result.subjectName}`, 60, 245);
    ctx.fillText(`Mode Ujian : ${result.mode === 'simulasi' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)'}`, 60, 285);
    ctx.fillText(`Percobaan  : Ke-${result.attemptNumber || 1}`, 60, 325);
    ctx.fillText(`Kejujuran  : ${result.cheatStatus} (${result.totalCheats} pelanggaran)`, 60, 365);

    // Score big badge
    ctx.fillStyle = '#ECFDF5';
    ctx.fillRect(520, 150, 220, 150);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1F9D55';
    ctx.strokeRect(520, 150, 220, 150);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#14532D';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('NILAI AKHIR', 630, 185);

    ctx.fillStyle = result.score >= 75 ? '#14532D' : '#DC2626';
    ctx.font = 'bold 54px monospace';
    ctx.fillText(String(result.score), 630, 250);

    ctx.fillStyle = '#4A5248';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(result.kkmStatus, 630, 280);

    // Readiness Recommendation Banner
    const isReady = result.score >= 75;
    ctx.fillStyle = isReady ? '#D4EDDA' : '#F8D7DA';
    ctx.fillRect(60, 405, 680, 115);
    ctx.lineWidth = 2;
    ctx.strokeStyle = isReady ? '#155724' : '#721C24';
    ctx.strokeRect(60, 405, 680, 115);

    ctx.textAlign = 'center';
    ctx.fillStyle = isReady ? '#155724' : '#721C24';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(isReady ? '🎉 SIAP MENGHADAPI SAS BESOK! Pertahankan prestasimu!' : '💪 PERLU BELAJAR LAGI! Ayo ulangi materi inti agar siap ujian!', 400, 440);

    ctx.fillStyle = '#1E241E';
    ctx.font = '13px sans-serif';
    ctx.fillText(
      isReady
        ? 'Kamu telah menguasai kompetensi dasar bab ini dengan sangat baik.'
        : 'Silakan pelajari kembali "Materi Inti Wajib Paham" di aplikasi MauPintar sebelum ujian besok.',
      400,
      475
    );

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sertifikat_Nilai_MauPintar_${result.studentName.replace(/\s+/g, '_')}_${result.subjectId}_Ke${result.attemptNumber || 1}.png`;
    a.click();
  };

  useEffect(() => {
    // Auto-download certificate backup on completion mount
    const timer = setTimeout(() => {
      handleDownloadCertificate();
    }, 800);
    return () => clearTimeout(timer);
  }, [result]);

  const passed = result.score >= 75;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Result Hero Card */}
      <div className="mc-card bg-white overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 bg-[#FAF7F0] border-b-3 md:border-b-0 md:border-r-3 border-[#2D332B] relative min-h-[240px]">
          <img
            src={TROPHY_IMG}
            alt="Trofi Hasil Ujian MauPintar Bergaya Minecraft"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-xs font-bold text-amber-200">
              {result.studentName} · {result.className} (Percobaan ke-{result.attemptNumber || 1})
            </p>
            <h1 className="font-pixel text-lg sm:text-xl">{result.subjectName}</h1>
          </div>
        </div>

        <div className="md:col-span-7 p-6 space-y-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#4A5248]">
                {result.mode === 'simulasi' ? 'Simulasi Penuh (30 Soal)' : 'Latihan Cepat (10 Soal)'}
              </p>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="font-pixel text-4xl sm:text-5xl text-[#1E241E] font-mono-num">
                  {result.score}
                </span>
                <span className="text-sm font-bold text-[#4A5248]">/ 100</span>
              </div>
              <p
                className={`mt-2 text-sm font-extrabold ${
                  passed ? 'text-[#14532D]' : 'text-[#991B1B]'
                }`}
              >
                {result.kkmStatus} · Benar {result.correctCount} dari {result.totalQuestions} soal
              </p>
            </div>

            <div className="border-2 border-[#2D332B] bg-[#FAF7F0] px-3.5 py-2.5 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-extrabold text-[#1E241E]">
                <ShieldCheck className="w-4 h-4 text-[#1F9D55]" />
                <span>{result.cheatStatus}</span>
              </div>
              <p className="text-[#4A5248] font-mono-num">
                Total Catatan Layar: {result.totalCheats}
              </p>
              <p className="text-[#4A5248] font-mono-num">
                Tab: {result.cheats.tabBlur} · Layar: {result.cheats.screenResize} · Pintasan:{' '}
                {result.cheats.shortcutCopy}
              </p>
            </div>
          </div>

          {/* Readiness Box */}
          <div
            className={`p-3.5 border-2 text-xs sm:text-sm font-bold flex items-start gap-2.5 ${
              passed
                ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
                : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
            }`}
          >
            {passed ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-[#1F9D55] mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0 text-[#DC2626] mt-0.5" />
            )}
            <div>
              <p className="font-pixel text-xs">
                {passed ? '🎉 SIAP MENGHADAPI SAS BESOK!' : '💪 PERLU BELAJAR LAGI!'}
              </p>
              <p className="text-xs font-semibold mt-0.5 leading-relaxed">
                {passed
                  ? 'Nilai kamu sudah tuntas KKM 75. Pertahankan semangat belajarmu!'
                  : 'Nilai belum mencapai KKM 75. Silakan pelajari kembali "Materi Inti Wajib Paham" sebelum ujian besok.'}
              </p>
            </div>
          </div>

          {/* Sync Status */}
          <div className="border-2 border-[#D6D2C8] bg-[#FAF7F0] p-3 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[#1E241E]">
              File PNG Selesai &amp; Otomatis Terunduh sebagai Backup Perangkat.
            </span>
            {result.appsScriptSynced ? (
              <span className="flex items-center gap-1.5 font-bold text-[#14532D]">
                <CloudCheck className="w-4 h-4 text-[#1F9D55]" />
                <span>Terkirim ke Drive Guru</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 font-semibold text-[#5C3A1B]">
                <CloudOff className="w-4 h-4 text-[#B47B44]" />
                <span>Tersimpan di server (tersinkronisasi)</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadCertificate}
              className="mc-btn mc-btn-diamond px-4 py-2.5 text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Ulang Kartu Hasil (PNG)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onBackToSubjects();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Pilih Mapel Lain</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onOpenMateri();
              }}
              className="mc-btn mc-btn-oak px-4 py-2.5 text-sm"
            >
              <BookOpen className="w-4 h-4" />
              <span>Pelajari Materi Inti</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Answer Review */}
      <div className="mc-card bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => {
            soundEngine.playBlockClick();
            setShowReview((v) => !v);
          }}
          className="w-full px-5 py-4 bg-[#EAE7DF] border-b-3 border-[#3B4239] flex items-center justify-between cursor-pointer"
        >
          <span className="font-pixel text-sm sm:text-base text-[#1E241E]">
            Kunci Jawaban &amp; Pembahasan Lengkap ({draft.questions.length} Soal)
          </span>
          {showReview ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {showReview && (
          <div className="divide-y-2 divide-[#E5DEC9]">
            {draft.questions.map((q) => {
              const chosenOriginal = draft.answers[q.id];
              const isCorrect =
                chosenOriginal !== undefined && chosenOriginal === q.correctOriginalIndex;
              const chosenOpt = q.options.find((o) => o.originalIndex === chosenOriginal);
              const correctOpt = q.options.find(
                (o) => o.originalIndex === q.correctOriginalIndex
              );

              return (
                <div key={q.id} className="p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-extrabold text-[#1E241E]">
                      No. {q.displayOrder} (Bank Soal #{q.originalNumber})
                    </p>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-extrabold text-[#14532D] shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-[#1F9D55]" />
                        <span>Benar</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-extrabold text-[#991B1B] shrink-0">
                        <XCircle className="w-4 h-4 text-[#DC2626]" />
                        <span>{chosenOpt ? 'Kurang Tepat' : 'Tidak Dijawab'}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-[#1E241E] font-medium leading-relaxed">
                    {q.prompt}
                  </p>

                  <div className="text-xs sm:text-sm space-y-1 bg-[#FAF7F0] p-3 border-2 border-[#D6D2C8]">
                    <p>
                      <span className="font-bold text-[#4A5248]">Jawaban Kamu: </span>
                      <span className={isCorrect ? 'font-bold text-[#14532D]' : 'font-bold text-[#991B1B]'}>
                        {chosenOpt ? `${chosenOpt.label}. ${chosenOpt.text}` : 'Kosong'}
                      </span>
                    </p>
                    {!isCorrect && correctOpt && (
                      <p>
                        <span className="font-bold text-[#4A5248]">Kunci Benar: </span>
                        <span className="font-bold text-[#14532D]">
                          {correctOpt.label}. {correctOpt.text}
                        </span>
                      </p>
                    )}
                    <p className="text-[#1E241E] pt-1">
                      <span className="font-bold">Pembahasan: </span>
                      {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
