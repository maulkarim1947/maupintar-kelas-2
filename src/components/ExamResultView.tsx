import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CloudCheck,
  CloudOff,
  Download,
  Eye,
  FileImage,
  RefreshCw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { ExamDraft, ExamResultRecord } from '../types.ts';
import {
  canShareFiles,
  downloadCertificate,
  generateVerificationCode,
  getCertificateDataUrl,
  shareCertificateToDevice,
} from '../utils/certificateGenerator.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';
import { QuestionVisuals } from './QuestionVisuals.tsx';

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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [autoDownloadState, setAutoDownloadState] = useState<'idle' | 'downloading' | 'completed' | 'blocked'>('downloading');
  const [downloadFormat, setDownloadFormat] = useState<'png' | 'jpeg'>('png');
  const [isDownloadingManual, setIsDownloadingManual] = useState(false);
  const [showFullCertificate, setShowFullCertificate] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const verificationCode = generateVerificationCode(result);
  const passed = result.score >= 75;
  const isMobileShareSupported = typeof window !== 'undefined' && canShareFiles();

  // TTS audio announcement on completion
  useEffect(() => {
    soundEngine.setCurrentContext(
      `Ujian ${result.subjectName} selesai. Nilai kamu ${result.score}. Status ${result.kkmStatus}. Status kejujuran ${result.cheatStatus}. File lembar nilai berstempel resmi MauPintar otomatis terunduh ke perangkat Anda.`,
      'id-ID',
      true
    );
  }, [result]);

  // Generate certificate preview and trigger automatic mobile download
  useEffect(() => {
    let isCancelled = false;

    const generateAndAutoDownload = async () => {
      try {
        setIsGenerating(true);
        setAutoDownloadState('downloading');

        // 1. Generate preview data URL first
        const dataUrl = await getCertificateDataUrl(result, 'png');
        if (isCancelled) return;
        setPreviewUrl(dataUrl);

        // 2. Trigger cross-platform download using blob URL
        // Delay slightly (200ms) to ensure DOM is ready
        setTimeout(async () => {
          if (isCancelled) return;
          try {
            const res = await downloadCertificate(result, 'png');
            if (!isCancelled) {
              if (res.success) {
                setAutoDownloadState('completed');
              } else {
                setAutoDownloadState('blocked');
              }
            }
          } catch (e) {
            console.error('Auto download failed:', e);
            if (!isCancelled) setAutoDownloadState('blocked');
          } finally {
            if (!isCancelled) setIsGenerating(false);
          }
        }, 200);
      } catch (err) {
        console.error('Certificate generation error:', err);
        if (!isCancelled) {
          setAutoDownloadState('blocked');
          setIsGenerating(false);
        }
      }
    };

    generateAndAutoDownload();

    return () => {
      isCancelled = true;
    };
  }, [result]);

  const handleManualDownload = async (format: 'png' | 'jpeg') => {
    soundEngine.playBlockClick();
    setIsDownloadingManual(true);
    setDownloadFormat(format);
    try {
      const res = await downloadCertificate(result, format);
      if (res.success) {
        setAutoDownloadState('completed');
      } else {
        setAutoDownloadState('blocked');
      }
    } catch (err) {
      console.error('Manual download error:', err);
      setAutoDownloadState('blocked');
    } finally {
      setIsDownloadingManual(false);
    }
  };

  const handleNativeShare = async () => {
    soundEngine.playBlockClick();
    setShareFeedback('Menyiapkan file...');
    try {
      const ok = await shareCertificateToDevice(result);
      if (ok) {
        setShareFeedback('Berhasil dibagikan / disimpan ke Galeri!');
      } else {
        setShareFeedback(null);
      }
    } catch (err) {
      console.error('Native share error:', err);
      setShareFeedback(null);
    }
    setTimeout(() => setShareFeedback(null), 3500);
  };

  const handleCopyCode = () => {
    soundEngine.playBlockClick();
    navigator.clipboard?.writeText(verificationCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Auto Download Banner Notification */}
      <div
        className={`p-4 border-3 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-3 shadow-md ${
          autoDownloadState === 'completed'
            ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
            : autoDownloadState === 'downloading'
            ? 'bg-[#FEF9C3] border-[#CA8A04] text-[#854D0E]'
            : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
        }`}
      >
        <div className="flex items-center gap-2.5">
          {autoDownloadState === 'completed' ? (
            <CheckCircle2 className="w-5 h-5 text-[#1F9D55] shrink-0" />
          ) : autoDownloadState === 'downloading' ? (
            <RefreshCw className="w-5 h-5 text-[#CA8A04] animate-spin shrink-0" />
          ) : (
            <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0" />
          )}
          <div>
            <p className="font-pixel text-xs sm:text-sm">
              {autoDownloadState === 'completed'
                ? '✅ FOTO HASIL UJIAN RESMI BERSTEMPEL TELAH OTOMATIS TERUNDUH!'
                : autoDownloadState === 'downloading'
                ? '⏳ MENGUNDUH OTOMATIS LEMBAR HASIL & STEMPEL RESMI KE HP ANDA...'
                : '⚠️ UNDUHAN OTOMATIS TERTELAN IZIN BROWSER HP'}
            </p>
            <p className="text-xs font-semibold mt-0.5 opacity-90">
              {autoDownloadState === 'completed'
                ? 'File foto sertifikat (PNG) berstempel resmi MauPintar telah tersimpan di folder Download/Galeri HP Anda sebagai backup resmi.'
                : autoDownloadState === 'downloading'
                ? 'Sistem sedang memproses stempel resmi, tanda air mikro anti-AI, dan mengunduh sertifikat otomatis.'
                : 'Klik tombol "Unduh Foto (PNG)" atau "Simpan ke Galeri" di bawah ini untuk mengunduh langsung.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {autoDownloadState !== 'downloading' && (
            <button
              type="button"
              onClick={() => handleManualDownload('png')}
              className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Ulang (PNG)</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowFullCertificate((v) => !v)}
            className="mc-btn mc-btn-diamond px-3 py-1.5 text-xs flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showFullCertificate ? 'Tutup Gambar' : 'Pratinjau Foto'}</span>
          </button>
        </div>
      </div>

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

          {/* Sync Status & Security Summary */}
          <div className="border-2 border-[#D6D2C8] bg-[#FAF7F0] p-3 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#1F9D55]" />
              <span className="font-bold text-[#1E241E]">
                Sertifikat Berstempel Khas MauPintar &amp; Anti-AI Editing
              </span>
            </div>
            {result.appsScriptSynced ? (
              <span className="flex items-center gap-1.5 font-bold text-[#14532D]">
                <CloudCheck className="w-4 h-4 text-[#1F9D55]" />
                <span>Terkirim ke Drive Guru</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 font-semibold text-[#5C3A1B]">
                <CloudOff className="w-4 h-4 text-[#B47B44]" />
                <span>Tersimpan di Cloud Server</span>
              </span>
            )}
          </div>

          {/* Mobile Download and Share Action Bar */}
          <div className="space-y-2 pt-1">
            <p className="text-xs font-bold text-[#4A5248]">
              PILIH FORMAT UNDUHAN FOTO SERTIFIKAT (DILENGKAPI STEMPEL RESMI):
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={isDownloadingManual}
                onClick={() => handleManualDownload('png')}
                className={`mc-btn ${
                  downloadFormat === 'png' ? 'mc-btn-diamond' : 'mc-btn-oak'
                } px-3.5 py-2 text-xs flex items-center gap-2`}
              >
                <FileImage className="w-4 h-4" />
                <span>Unduh Foto (PNG Tajam)</span>
              </button>

              <button
                type="button"
                disabled={isDownloadingManual}
                onClick={() => handleManualDownload('jpeg')}
                className={`mc-btn ${
                  downloadFormat === 'jpeg' ? 'mc-btn-diamond' : 'mc-btn-oak'
                } px-3.5 py-2 text-xs flex items-center gap-2`}
              >
                <Download className="w-4 h-4" />
                <span>Unduh Foto (JPG Ringan)</span>
              </button>

              {isMobileShareSupported && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs flex items-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Simpan ke Galeri / WA</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowFullCertificate((v) => !v)}
                className="mc-btn mc-btn-stone px-3.5 py-2 text-xs flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>{showFullCertificate ? 'Tutup Foto' : 'Lihat Foto Asli'}</span>
              </button>
            </div>
            {shareFeedback && (
              <p className="text-xs font-bold text-[#14532D] animate-fade-in">
                {shareFeedback}
              </p>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t-2 border-[#E5DEC9]">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                onBackToSubjects();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm flex items-center gap-2"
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
              className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Pelajari Materi Inti</span>
            </button>
          </div>
        </div>
      </div>

      {/* Security & Official Stamp Info Card */}
      <div className="mc-card bg-[#FAF7F0] p-5 space-y-4 border-3 border-[#2D332B]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#D6D2C8] pb-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-[#14532D]" />
            <div>
              <h2 className="font-pixel text-sm sm:text-base text-[#1E241E]">
                PENGAMAN RESMI MAUPINTAR &amp; ANTI-AI EDITING
              </h2>
              <p className="text-xs text-[#4A5248]">
                Foto hasil ujian dilindungi 4 lapis pengaman visual dan digital untuk mencegah kecurangan/pemalsuan nilai.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold bg-[#FFFFFF] px-2.5 py-1.5 border-2 border-[#2D332B]">
              {verificationCode}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="mc-btn mc-btn-stone px-2.5 py-1.5 text-xs flex items-center gap-1"
              title="Salin Kode Verifikasi"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-[#1F9D55]" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Disalin' : 'Salin'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-white p-3 border-2 border-[#D6D2C8] space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>💮 Stempel Resmi MauPintar</span>
            </p>
            <p className="text-[#4A5248] leading-relaxed">
              Stempel tinta basah melingkar terotasi -9° dengan logo resmi MauPintar, nama lembaga Sidoarjo, dan tanggal ujian sah.
            </p>
          </div>

          <div className="bg-white p-3 border-2 border-[#D6D2C8] space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>🌊 Garis Gelombang Guilloche</span>
            </p>
            <p className="text-[#4A5248] leading-relaxed">
              Garis kurva sinus kontinu di latar belakang yang langsung pecah atau terputus jika dimanipulasi dengan AI generative fill/inpainting.
            </p>
          </div>

          <div className="bg-white p-3 border-2 border-[#D6D2C8] space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>🎯 Roset Pengaman Angka</span>
            </p>
            <p className="text-[#4A5248] leading-relaxed">
              Pola lingkaran konsentris dan jari-jari tepat di balik angka nilai siswa sehingga nilai asli tidak dapat ditimpa angka palsu.
            </p>
          </div>

          <div className="bg-white p-3 border-2 border-[#D6D2C8] space-y-1">
            <p className="font-extrabold text-[#14532D] flex items-center gap-1.5">
              <span>🔐 Kode Kriptografis Unik</span>
            </p>
            <p className="text-[#4A5248] leading-relaxed">
              Kode QR mini &amp; hash terikat langsung dengan nama siswa, nilai, dan sesi yang tersinkron 24 jam ke Google Drive guru.
            </p>
          </div>
        </div>
      </div>

      {/* Certificate Live Preview (Visible on toggle or full view) */}
      {showFullCertificate && previewUrl && (
        <div className="mc-card bg-white p-4 space-y-3 border-3 border-[#2D332B] animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#D6D2C8] pb-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#14532D]" />
              <h3 className="font-pixel text-sm text-[#1E241E]">
                FOTO SERTIFIKAT DENGAN STEMPEL RESMI MAUPINTAR (RESOLUSI TINGGI 1200x900)
              </h3>
            </div>
            <p className="text-xs text-[#4A5248] italic">
              💡 Tip HP: Anda juga bisa menahan/tekan lama gambar di bawah untuk memilih "Simpan Gambar / Simpan ke Foto".
            </p>
          </div>

          <div className="bg-[#FAF7F0] p-2 border-2 border-[#2D332B] overflow-auto max-h-[600px] flex justify-center">
            <img
              src={previewUrl}
              alt="Sertifikat Resmi Ujian MauPintar"
              className="max-w-full h-auto shadow-lg border border-[#D6D2C8]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => handleManualDownload('png')}
              className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh File PNG</span>
            </button>
            <button
              type="button"
              onClick={() => handleManualDownload('jpeg')}
              className="mc-btn mc-btn-oak px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh File JPG</span>
            </button>
            <button
              type="button"
              onClick={() => setShowFullCertificate(false)}
              className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>
      )}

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

                  <p className="text-sm sm:text-base text-[#1E241E] font-medium leading-relaxed whitespace-pre-line">
                    {q.prompt}
                  </p>

                  <QuestionVisuals prompt={q.prompt} table={q.table} compact />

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
