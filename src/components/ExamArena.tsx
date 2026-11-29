import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  Send,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import type {
  CheatBreakdown,
  CheatCategory,
  CheatEventLog,
  CheatStatus,
  ExamDraft,
  ExamResultRecord,
  SubjectMeta,
} from '../types.ts';
import { soundEngine } from '../utils/soundAndSpeech.ts';

interface ExamArenaProps {
  draft: ExamDraft;
  subject: SubjectMeta;
  enterFullscreenOnMount: boolean;
  onDraftChange: (updated: ExamDraft) => void;
  onSubmitExam: (
    result: ExamResultRecord,
    finalDraft: ExamDraft
  ) => Promise<ExamResultRecord>;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getCheatStatus(total: number): CheatStatus {
  if (total <= 0) return 'Jujur Penuh';
  if (total <= 2) return 'Perlu Perhatian';
  return 'Pelanggaran Fokus';
}

const TableVisualizer: React.FC<{ prompt: string }> = ({ prompt }) => {
  const lower = prompt.toLowerCase();
  if (lower.includes('tabel') && (lower.includes('keluarga david') || lower.includes('piket'))) {
    return (
      <div className="my-4 overflow-x-auto border-3 border-[#2D332B] bg-[#FAF7F0] p-3 shadow-sm">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#1F9D55] inline-block border border-[#14532D]"></span>
          <p className="font-pixel text-xs text-[#14532D] uppercase tracking-wider">
            Tabel Jadwal Tugas Piket Keluarga David
          </p>
        </div>
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#3B4239] text-white">
              <th className="p-2 border border-[#2D332B] font-extrabold">Nama Anggota Keluarga</th>
              <th className="p-2 border border-[#2D332B] font-extrabold">Hari Sabtu</th>
              <th className="p-2 border border-[#2D332B] font-extrabold">Hari Minggu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DEC9]">
            <tr className="bg-white">
              <td className="p-2 border border-[#D6D2C8] font-bold text-[#1E241E]">Ayah</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Menyapu halaman</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Membersihkan kaca</td>
            </tr>
            <tr className="bg-[#FAF7F0]">
              <td className="p-2 border border-[#D6D2C8] font-bold text-[#1E241E]">Ibu</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Memasak sarapan</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Mencuci pakaian</td>
            </tr>
            <tr className="bg-white">
              <td className="p-2 border border-[#D6D2C8] font-bold text-[#1E241E]">David</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Merapikan kamar</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Menyiram bunga</td>
            </tr>
            <tr className="bg-[#FAF7F0]">
              <td className="p-2 border border-[#D6D2C8] font-bold text-[#1E241E]">Adik</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Merapikan mainan</td>
              <td className="p-2 border border-[#D6D2C8] text-[#4A5248]">Memberi makan ikan</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (lower.includes('grafik batang')) {
    const items = [
      { label: 'Jeruk', count: 12, color: 'bg-[#F59E0B] border-[#B45309]' },
      { label: 'Apel', count: 8, color: 'bg-[#EF4444] border-[#991B1B]' },
      { label: 'Pisang', count: 5, color: 'bg-[#EAB308] border-[#854D0E]' },
    ];
    return (
      <div className="my-4 border-3 border-[#2D332B] bg-[#FAF7F0] p-3.5 shadow-sm">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#0284C7] inline-block border border-[#074366]"></span>
          <p className="font-pixel text-xs text-[#074366] uppercase tracking-wider">
            Ilustrasi Grafik Batang Tegak: Buah Kesukaan Siswa
          </p>
        </div>
        <div className="bg-white border-2 border-[#D6D2C8] p-4">
          <div className="flex items-end justify-around gap-4 h-36 border-b-2 border-l-2 border-[#2D332B] px-4 pt-3 pb-0">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-1 h-full justify-end w-20">
                <span className="text-xs font-mono-num font-extrabold text-[#1E241E]">{item.count}</span>
                <div
                  className={`w-10 sm:w-12 border-2 ${item.color}`}
                  style={{ height: `${Math.round((item.count / 14) * 100)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-around gap-4 px-4 pt-2">
            {items.map((item) => (
              <span key={item.label} className="w-20 text-center text-xs font-bold text-[#1E241E]">
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (lower.includes('daftar belanjaan')) {
    return (
      <div className="my-4 border-3 border-[#2D332B] bg-[#FAF7F0] p-3 shadow-sm">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b-2 border-[#D6D2C8]">
          <span className="w-3 h-3 bg-[#0284C7] inline-block border border-[#074366]"></span>
          <p className="font-pixel text-xs text-[#074366] uppercase tracking-wider">
            Catatan Daftar Belanjaan Ibu
          </p>
        </div>
        <div className="bg-white border-2 border-[#D6D2C8] p-3 text-xs sm:text-sm text-[#1E241E] font-semibold">
          1. Gula pasir &nbsp;&nbsp; 2. Tepung terigu &nbsp;&nbsp; 3. Minyak goreng
        </div>
      </div>
    );
  }

  return null;
};

export const ExamArena: React.FC<ExamArenaProps> = ({
  draft,
  subject,
  enterFullscreenOnMount,
  onDraftChange,
  onSubmitExam,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(draft.answers || {});
  const [remainingSeconds, setRemainingSeconds] = useState(draft.remainingSeconds);
  const [cheats, setCheats] = useState<CheatBreakdown>(
    draft.cheats || { tabBlur: 0, screenResize: 0, shortcutCopy: 0 }
  );
  const [cheatEvents, setCheatEvents] = useState<CheatEventLog[]>(draft.cheatEvents || []);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);
  const [showUnansweredModal, setShowUnansweredModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    typeof document !== 'undefined' && Boolean(document.fullscreenElement)
  );

  const lastViolationAtRef = useRef<number>(0);
  const wasFullscreenRef = useRef<boolean>(false);
  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });
  const submittedRef = useRef<boolean>(false);

  const currentQ = draft.questions[currentIdx];

  // Enter fullscreen if requested
  useEffect(() => {
    if (enterFullscreenOnMount && document.documentElement.requestFullscreen) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          wasFullscreenRef.current = true;
          setIsFullscreen(true);
        })
        .catch(() => {
          // Browser may deny without direct gesture in some cases; keep working cleanly
        });
    }
    return () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [enterFullscreenOnMount]);

  // Persist draft helper (localStorage + server)
  const syncDraft = useCallback(
    (
      nextAnswers: Record<string, number>,
      nextRemaining: number,
      nextCheats: CheatBreakdown,
      nextEvents: CheatEventLog[]
    ) => {
      const updated: ExamDraft = {
        ...draft,
        answers: nextAnswers,
        remainingSeconds: nextRemaining,
        cheats: nextCheats,
        cheatEvents: nextEvents,
        updatedAt: new Date().toISOString(),
      };
      onDraftChange(updated);
    },
    [draft, onDraftChange]
  );

  // Latest state refs for timers & anti-cheat callbacks
  const stateRef = useRef({ answers, remainingSeconds, cheats, cheatEvents });
  stateRef.current = { answers, remainingSeconds, cheats, cheatEvents };

  const recordViolation = useCallback(
    (category: CheatCategory, detail: string) => {
      if (submittedRef.current) return;
      const now = Date.now();
      // Debounce 1.5 detik agar tidak terhitung ganda
      if (now - lastViolationAtRef.current < 1500) return;
      lastViolationAtRef.current = now;

      soundEngine.playRedstoneAlert();
      soundEngine.speak(
        `Peringatan pengawas ujian! ${detail}. Tetap fokus di layar ujian ya.`,
        'id-ID'
      );

      setAlertBanner(detail);
      setCheats((prev) => {
        const next: CheatBreakdown = {
          tabBlur: prev.tabBlur + (category === 'tab_blur' ? 1 : 0),
          screenResize: prev.screenResize + (category === 'screen_resize' ? 1 : 0),
          shortcutCopy: prev.shortcutCopy + (category === 'shortcut_copy' ? 1 : 0),
        };
        const newLog: CheatEventLog = {
          timestamp: new Date().toISOString(),
          category,
          detail,
        };
        const nextEvents = [...stateRef.current.cheatEvents, newLog].slice(-50);
        setCheatEvents(nextEvents);
        syncDraft(
          stateRef.current.answers,
          stateRef.current.remainingSeconds,
          next,
          nextEvents
        );
        return next;
      });
    },
    [syncDraft]
  );

  // Full Anti-Cheat Monitoring Listeners
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        recordViolation('tab_blur', 'Terdeteksi keluar tab atau meminimalkan aplikasi ujian');
      }
    };

    const onWindowBlur = () => {
      recordViolation('tab_blur', 'Jendela ujian kehilangan fokus (berpindah ke aplikasi lain)');
    };

    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        wasFullscreenRef.current = true;
        baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
      } else if (wasFullscreenRef.current) {
        recordViolation('screen_resize', 'Keluar dari Mode Layar Penuh saat ujian berlangsung');
      }
    };

    const onResize = () => {
      if (document.fullscreenElement) {
        baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
        return;
      }
      const wDrop = baselineSizeRef.current.w - window.innerWidth;
      const hDrop = baselineSizeRef.current.h - window.innerHeight;
      const screenRatio = window.innerWidth / Math.max(1, window.screen.availWidth);
      if (wDrop > 160 || hDrop > 160 || screenRatio < 0.68) {
        recordViolation(
          'screen_resize',
          'Terdeteksi ubah ukuran layar signifikan atau split-screen'
        );
      }
    };

    const blockAndLog = (label: string) => (e: Event) => {
      e.preventDefault();
      recordViolation('shortcut_copy', label);
    };

    const onCopy = blockAndLog('Upaya menyalin teks soal (Copy) diblokir');
    const onCut = blockAndLog('Upaya memotong teks (Cut) diblokir');
    const onPaste = blockAndLog('Upaya menempel teks (Paste) diblokir');
    const onDragStart = blockAndLog('Upaya menyeret teks soal (Drag) diblokir');
    const onContextMenu = blockAndLog('Klik kanan dinonaktifkan selama ujian');

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      if (e.key === 'PrintScreen') {
        e.preventDefault();
        recordViolation('shortcut_copy', 'Tombol PrintScreen diblokir selama ujian');
        return;
      }
      if (e.key === 'F12') {
        e.preventDefault();
        recordViolation('shortcut_copy', 'Pintasan DevTools (F12) diblokir');
        return;
      }
      if (mod && e.shiftKey && ['i', 'j', 'c'].includes(key)) {
        e.preventDefault();
        recordViolation('shortcut_copy', `Pintasan DevTools (${e.key.toUpperCase()}) diblokir`);
        return;
      }
      if (mod && ['p', 's', 'a', 'u', 'c', 'v', 'x'].includes(key)) {
        e.preventDefault();
        recordViolation('shortcut_copy', `Pintasan Ctrl+${key.toUpperCase()} diblokir`);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', onCopy);
    document.addEventListener('cut', onCut);
    document.addEventListener('paste', onPaste);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('cut', onCut);
      document.removeEventListener('paste', onPaste);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [recordViolation]);

  const finalizeAndSubmit = useCallback(async () => {
    if (submittedRef.current || isSubmitting) return;
    submittedRef.current = true;
    setIsSubmitting(true);
    setShowUnansweredModal(false);

    const latest = stateRef.current;
    const correctQuestionNumbers: number[] = [];
    const wrongQuestionNumbers: number[] = [];
    let correctCount = 0;

    for (const q of draft.questions) {
      const chosen = latest.answers[q.id];
      if (chosen !== undefined && chosen === q.correctOriginalIndex) {
        correctCount++;
        correctQuestionNumbers.push(q.originalNumber);
      } else {
        wrongQuestionNumbers.push(q.originalNumber);
      }
    }

    const totalQuestions = draft.questions.length;
    const score = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);
    const totalCheats =
      latest.cheats.tabBlur + latest.cheats.screenResize + latest.cheats.shortcutCopy;

    const resultRecord: ExamResultRecord = {
      sessionId: draft.sessionId,
      submittedAt: new Date().toISOString(),
      studentName: draft.studentName,
      className: draft.className,
      subjectId: draft.subjectId,
      subjectName: draft.subjectName,
      mode: draft.mode,
      totalQuestions,
      correctCount,
      score,
      kkmStatus: score >= 75 ? 'Tuntas KKM 75' : 'Belum Tuntas (<75)',
      correctQuestionNumbers,
      wrongQuestionNumbers,
      totalCheats,
      cheats: latest.cheats,
      cheatStatus: getCheatStatus(totalCheats),
    };

    const finalDraft: ExamDraft = {
      ...draft,
      answers: latest.answers,
      remainingSeconds: latest.remainingSeconds,
      cheats: latest.cheats,
      cheatEvents: latest.cheatEvents,
      updatedAt: new Date().toISOString(),
    };

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    soundEngine.playVictoryFanfare();
    await onSubmitExam(resultRecord, finalDraft);
  }, [draft, isSubmitting, onSubmitExam]);

  // Countdown Timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finalizeAndSubmit();
          return 0;
        }
        const next = prev - 1;
        if (next % 15 === 0) {
          syncDraft(
            stateRef.current.answers,
            next,
            stateRef.current.cheats,
            stateRef.current.cheatEvents
          );
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [finalizeAndSubmit, syncDraft]);

  // Speech Guide context when question changes
  useEffect(() => {
    if (!currentQ) return;
    const optionsText = currentQ.options.map((o) => `Pilihan ${o.label}. ${o.text}`).join('. ');
    soundEngine.setCurrentContext(
      `Soal nomor ${currentQ.displayOrder}. ${currentQ.prompt}. ${optionsText}`,
      subject.speechLang,
      soundEngine.autoDubbing
    );
  }, [currentIdx, currentQ, subject.speechLang]);

  const handleChooseAnswer = (originalIndex: number) => {
    if (!currentQ || isSubmitting) return;
    soundEngine.playBlockClick();
    const nextAnswers = { ...answers, [currentQ.id]: originalIndex };
    setAnswers(nextAnswers);
    syncDraft(nextAnswers, remainingSeconds, cheats, cheatEvents);
  };

  const answeredCount = useMemo(
    () => draft.questions.filter((q) => answers[q.id] !== undefined).length,
    [answers, draft.questions]
  );
  const unansweredCount = draft.questions.length - answeredCount;
  const totalCheats = cheats.tabBlur + cheats.screenResize + cheats.shortcutCopy;
  const cheatStatus = getCheatStatus(totalCheats);

  const handlePressSubmit = () => {
    soundEngine.playBlockClick();
    if (unansweredCount > 0) {
      setShowUnansweredModal(true);
    } else {
      finalizeAndSubmit();
    }
  };

  const handleEnterFullscreen = () => {
    soundEngine.playBlockClick();
    document.documentElement.requestFullscreen?.().catch(() => {});
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-4 select-none">
      {/* Anti-Cheat Alert Banner */}
      {alertBanner && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border-3 border-[#DC2626] p-3.5 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 text-sm font-bold text-[#991B1B]">
            <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0" />
            <span>
              Pengawas Layar: {alertBanner} (Total catatan: {totalCheats})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAlertBanner(null)}
            className="text-xs font-bold px-2.5 py-1 bg-[#FEE2E2] border-2 border-[#DC2626] text-[#991B1B] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Exam Status Header Bar */}
      <div className="mc-card p-4 bg-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-[#4A5248]">
            {draft.studentName} · {draft.className} ·{' '}
            {draft.mode === 'simulasi' ? 'Simulasi Penuh' : 'Latihan Cepat'}
          </p>
          <h1 className="font-pixel text-base sm:text-lg text-[#1E241E]">{subject.name}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`px-3 py-1.5 border-2 font-mono-num text-sm font-bold flex items-center gap-2 ${
              remainingSeconds <= 120
                ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                : 'bg-[#FAF7F0] border-[#2D332B] text-[#1E241E]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTimer(remainingSeconds)}</span>
          </div>

          <div
            className={`px-3 py-1.5 border-2 text-xs font-bold flex items-center gap-1.5 ${
              cheatStatus === 'Jujur Penuh'
                ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
                : cheatStatus === 'Perlu Perhatian'
                  ? 'bg-[#FFFBEB] border-[#D97706] text-[#92400E]'
                  : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>
              {cheatStatus} ({totalCheats})
            </span>
          </div>

          {!isFullscreen && (
            <button
              type="button"
              onClick={handleEnterFullscreen}
              className="mc-btn mc-btn-diamond px-3 py-1.5 text-xs"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Layar Penuh</span>
            </button>
          )}

          <button
            type="button"
            disabled={isSubmitting}
            onClick={handlePressSubmit}
            className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Mengirim...' : 'Kumpulkan'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Exam Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 mc-card p-5 sm:p-7 bg-white space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#E5DEC9] pb-4">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E241E]">
              <span className="bg-[#0284C7] text-white px-2.5 py-1 border-2 border-[#074366] font-mono-num">
                Soal {currentQ.displayOrder} / {draft.questions.length}
              </span>
              <span className="text-xs font-semibold text-[#4A5248]">
                Terjawab {answeredCount} dari {draft.questions.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playBlockClick();
                const optionsText = currentQ.options
                  .map((o) => `Pilihan ${o.label}. ${o.text}`)
                  .join('. ');
                soundEngine.speak(
                  `Soal nomor ${currentQ.displayOrder}. ${currentQ.prompt}. ${optionsText}`,
                  subject.speechLang
                );
              }}
              className="mc-btn mc-btn-oak px-3 py-1.5 text-xs"
            >
              <Volume2 className="w-4 h-4" />
              <span>Bacakan Soal</span>
            </button>
          </div>

          <p className="text-base sm:text-lg font-semibold text-[#1E241E] leading-relaxed">
            {currentQ.prompt}
          </p>

          <TableVisualizer prompt={currentQ.prompt} />

          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const selected = answers[currentQ.id] === opt.originalIndex;
              return (
                <button
                  key={`${currentQ.id}-${opt.originalIndex}`}
                  type="button"
                  onClick={() => handleChooseAnswer(opt.originalIndex)}
                  className={`w-full text-left p-4 border-3 flex items-start gap-3.5 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#ECFDF5] border-[#1F9D55] text-[#14532D]'
                      : 'bg-[#FAF7F0] border-[#4A5248] text-[#1E241E] hover:bg-[#EFE9DC]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 shrink-0 border-2 flex items-center justify-center font-pixel text-sm ${
                      selected
                        ? 'bg-[#1F9D55] text-white border-[#124E2B]'
                        : 'bg-white text-[#1E241E] border-[#4A5248]'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-base font-medium leading-snug pt-0.5">{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t-2 border-[#E5DEC9]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                soundEngine.playBlockClick();
                setCurrentIdx((i) => Math.max(0, i - 1));
              }}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < draft.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlockClick();
                  setCurrentIdx((i) => Math.min(draft.questions.length - 1, i + 1));
                }}
                className="mc-btn mc-btn-diamond px-4 py-2.5 text-sm"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handlePressSubmit}
                className="mc-btn mc-btn-emerald px-5 py-2.5 text-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Selesai &amp; Kumpulkan</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator Sidebar */}
        <div className="lg:col-span-4 mc-card p-5 bg-[#FAF7F0] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-pixel text-sm text-[#1E241E]">Nomor Soal</h2>
            <span className="text-xs font-bold text-[#4A5248] font-mono-num">
              {answeredCount}/{draft.questions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {draft.questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playBlockClick();
                    setCurrentIdx(idx);
                  }}
                  className={`h-10 font-mono-num text-sm font-bold border-2 cursor-pointer transition-transform active:translate-y-0.5 ${
                    isCurrent
                      ? 'bg-[#0284C7] text-white border-[#074366] ring-2 ring-[#1E241E]'
                      : isAnswered
                        ? 'bg-[#1F9D55] text-white border-[#124E2B]'
                        : 'bg-white text-[#1E241E] border-[#4A5248] hover:bg-[#E2DFD7]'
                  }`}
                >
                  {q.displayOrder}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t-2 border-[#D6D2C8] text-xs text-[#4A5248] space-y-1.5">
            <p className="font-bold text-[#1E241E]">Rincian Pengawas Layar:</p>
            <div className="flex justify-between font-mono-num">
              <span>Keluar Tab / Aplikasi</span>
              <span className="font-bold">{cheats.tabBlur}</span>
            </div>
            <div className="flex justify-between font-mono-num">
              <span>Split-Screen / Keluar Fullscreen</span>
              <span className="font-bold">{cheats.screenResize}</span>
            </div>
            <div className="flex justify-between font-mono-num">
              <span>Salin / Tempel / Pintasan</span>
              <span className="font-bold">{cheats.shortcutCopy}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal if unanswered questions remain */}
      {showUnansweredModal && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-card max-w-md w-full bg-white p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-7 h-7 text-[#D97706] shrink-0" />
              <div>
                <h3 className="font-pixel text-base text-[#1E241E]">
                  Masih Ada {unansweredCount} Soal Kosong
                </h3>
                <p className="text-sm text-[#4A5248] mt-1 leading-relaxed">
                  Kamu baru menjawab {answeredCount} dari {draft.questions.length} soal. Apakah kamu
                  yakin ingin mengumpulkan jawaban sekarang?
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playBlockClick();
                  setShowUnansweredModal(false);
                }}
                className="mc-btn mc-btn-stone px-4 py-2 text-sm"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={finalizeAndSubmit}
                className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
