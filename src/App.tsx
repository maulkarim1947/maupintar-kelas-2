import { useCallback, useEffect, useState } from 'react';
import { ExamArena } from './components/ExamArena.tsx';
import { ExamResultView } from './components/ExamResultView.tsx';
import { Header, type ActiveTab } from './components/Header.tsx';
import { HonestyPledgeModal } from './components/HonestyPledgeModal.tsx';
import { MateriIntiView } from './components/MateriIntiView.tsx';
import { StudentGate } from './components/StudentGate.tsx';
import { SubjectSelect } from './components/SubjectSelect.tsx';
import { TeacherPanel } from './components/TeacherPanel.tsx';
import { VoiceControlBar } from './components/VoiceControlBar.tsx';
import { buildExamQuestions } from './content/bankSoal.ts';
import { SUBJECT_MAP } from './content/subjects.ts';
import type {
  ExamDraft,
  ExamMode,
  ExamResultRecord,
  StudentProfile,
  SubjectId,
} from './types.ts';

const STUDENT_STORAGE_KEY = 'maupintar_sas2_student';
const DRAFT_STORAGE_KEY = 'maupintar_sas2_draft';

function readLocalStudent(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(STUDENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    if (parsed.name && parsed.className) {
      return { name: parsed.name, className: parsed.className };
    }
  } catch {
    // Ignore
  }
  return null;
}

function readLocalDraft(): ExamDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamDraft;
    if (parsed && parsed.sessionId && Array.isArray(parsed.questions)) {
      return parsed;
    }
  } catch {
    // Ignore
  }
  return null;
}

function generateSessionId(studentName: string, subjectId: SubjectId): string {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  const slug = studentName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 6);
  return `mp-${subjectId.slice(0, 4)}-${slug || 'siswa'}-${Date.now().toString(36)}-${rand}`;
}

export default function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() => readLocalStudent());
  const [savedDraft, setSavedDraft] = useState<ExamDraft | null>(() => readLocalDraft());
  const [editingStudent, setEditingStudent] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('mapel');
  const [materiSubjectId, setMateriSubjectId] = useState<SubjectId>('bahasa-indonesia');

  // Pending pledge modal state
  const [pledgeTarget, setPledgeTarget] = useState<{
    subjectId: SubjectId;
    mode: ExamMode;
  } | null>(null);

  // Active exam & completed result state
  const [activeExam, setActiveExam] = useState<{
    draft: ExamDraft;
    enterFullscreen: boolean;
  } | null>(null);
  const [completedExam, setCompletedExam] = useState<{
    result: ExamResultRecord;
    draft: ExamDraft;
  } | null>(null);

  // Auto-restore active exam draft if student refreshes mid-exam
  useEffect(() => {
    if (savedDraft && student && !activeExam && !completedExam) {
      // Check server draft too if newer
      fetch(`/api/sessions/draft/${encodeURIComponent(savedDraft.sessionId)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { draft?: ExamDraft } | null) => {
          if (data?.draft && Object.keys(data.draft.answers || {}).length > Object.keys(savedDraft.answers || {}).length) {
            setSavedDraft(data.draft);
            localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(data.draft));
          }
        })
        .catch(() => {});
    }
  }, [savedDraft, student, activeExam, completedExam]);

  const handleCompleteStudent = (profile: StudentProfile) => {
    setStudent(profile);
    setEditingStudent(false);
    setActiveTab('mapel');
    try {
      localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore
    }
  };

  const handleDraftChange = useCallback((updated: ExamDraft) => {
    setSavedDraft(updated);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
    fetch('/api/sessions/draft', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {});
  }, []);

  const handleConfirmStartExam = (useFullscreen: boolean) => {
    if (!pledgeTarget || !student) return;
    const subj = SUBJECT_MAP[pledgeTarget.subjectId];
    const questions = buildExamQuestions(subj.id, pledgeTarget.mode);
    const durationSeconds = pledgeTarget.mode === 'simulasi' ? 45 * 60 : 15 * 60;

    const newDraft: ExamDraft = {
      sessionId: generateSessionId(student.name, subj.id),
      studentName: student.name,
      className: student.className,
      subjectId: subj.id,
      subjectName: subj.name,
      mode: pledgeTarget.mode,
      startedAt: new Date().toISOString(),
      durationSeconds,
      remainingSeconds: durationSeconds,
      questions,
      answers: {},
      cheats: { tabBlur: 0, screenResize: 0, shortcutCopy: 0 },
      cheatEvents: [],
      updatedAt: new Date().toISOString(),
    };

    setPledgeTarget(null);
    setCompletedExam(null);
    handleDraftChange(newDraft);
    setActiveExam({ draft: newDraft, enterFullscreen: useFullscreen });
  };

  const handleSubmitExam = async (
    result: ExamResultRecord,
    finalDraft: ExamDraft
  ): Promise<ExamResultRecord> => {
    const attemptKey = `maupintar_attempt_${result.studentName.trim().toLowerCase()}_${result.subjectId}`;
    const prevAttempts = Number(localStorage.getItem(attemptKey) || '0');
    const attemptNumber = prevAttempts + 1;
    try {
      localStorage.setItem(attemptKey, String(attemptNumber));
    } catch {}

    const enrichedResult = { ...result, attemptNumber };

    let savedResult = enrichedResult;
    try {
      const res = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enrichedResult),
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: ExamResultRecord };
        if (data.result) savedResult = { ...data.result, attemptNumber };
      }
    } catch {
      // Keep local result object even if network hiccup
    }

    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSavedDraft(null);
    setActiveExam(null);
    setCompletedExam({ result: savedResult, draft: finalDraft });
    return savedResult;
  };

  const handleSelectTab = (tab: ActiveTab) => {
    if (activeExam) return;
    setEditingStudent(false);
    setCompletedExam(null);
    setActiveTab(tab);
  };

  const showGate = (!student || editingStudent) && activeTab !== 'guru' && !activeExam;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EFE6] text-[#1E241E]">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        student={student}
        onEditStudent={() => {
          setCompletedExam(null);
          setActiveTab('mapel');
          setEditingStudent(true);
        }}
        examLocked={Boolean(activeExam)}
      />

      <VoiceControlBar />

      <main className="flex-1">
        {activeExam ? (
          <ExamArena
            draft={activeExam.draft}
            subject={SUBJECT_MAP[activeExam.draft.subjectId]}
            enterFullscreenOnMount={activeExam.enterFullscreen}
            onDraftChange={handleDraftChange}
            onSubmitExam={handleSubmitExam}
          />
        ) : activeTab === 'guru' ? (
          <TeacherPanel />
        ) : activeTab === 'materi' ? (
          <MateriIntiView
            selectedSubjectId={materiSubjectId}
            onSelectSubject={setMateriSubjectId}
            onPracticeSubject={(id) => {
              if (!student) {
                setEditingStudent(true);
                setActiveTab('mapel');
                return;
              }
              setActiveTab('mapel');
              setCompletedExam(null);
              setPledgeTarget({ subjectId: id, mode: 'simulasi' });
            }}
          />
        ) : showGate ? (
          <StudentGate
            initialStudent={student}
            onComplete={handleCompleteStudent}
            onOpenTeacherPanel={() => setActiveTab('guru')}
          />
        ) : completedExam ? (
          <ExamResultView
            result={completedExam.result}
            draft={completedExam.draft}
            onBackToSubjects={() => setCompletedExam(null)}
            onOpenMateri={() => {
              setMateriSubjectId(completedExam.result.subjectId);
              setCompletedExam(null);
              setActiveTab('materi');
            }}
          />
        ) : student ? (
          <SubjectSelect
            student={student}
            savedDraft={savedDraft}
            onChangeIdentity={() => setEditingStudent(true)}
            onStartRequest={(subjectId, mode) => setPledgeTarget({ subjectId, mode })}
            onResumeDraft={(draft) => {
              setCompletedExam(null);
              setActiveExam({ draft, enterFullscreen: false });
            }}
            onDiscardDraft={() => {
              setSavedDraft(null);
              try {
                localStorage.removeItem(DRAFT_STORAGE_KEY);
              } catch {
                // Ignore
              }
            }}
            onOpenMateri={(subjectId) => {
              setMateriSubjectId(subjectId);
              setActiveTab('materi');
            }}
          />
        ) : null}
      </main>

      {pledgeTarget && student && (
        <HonestyPledgeModal
          key={pledgeTarget.subjectId}
          subject={SUBJECT_MAP[pledgeTarget.subjectId]}
          mode={pledgeTarget.mode}
          student={student}
          onCancel={() => setPledgeTarget(null)}
          onConfirmStart={handleConfirmStartExam}
        />
      )}

      <footer className="border-t-3 border-[#2D332B] bg-[#EAE7DF] py-4 px-4 text-center text-xs text-[#4A5248]">
        Bimbingan Belajar MauPintar · Persiapan SAS Ganjil Kelas 2 SD Kabupaten Sidoarjo · Kurikulum Merdeka
      </footer>
    </div>
  );
}
