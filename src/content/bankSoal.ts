import type { ExamMode, Question, ShuffledQuestion, SubjectId } from '../types.ts';
import { QUESTIONS_PART_1 } from './questionsPart1.ts';
import { QUESTIONS_PART_2 } from './questionsPart2.ts';
import { QUESTIONS_PART_3 } from './questionsPart3.ts';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export function getQuestionsBySubject(subjectId: SubjectId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function buildExamQuestions(subjectId: SubjectId, mode: ExamMode): ShuffledQuestion[] {
  const pool = getQuestionsBySubject(subjectId);
  const targetCount = mode === 'simulasi' ? Math.min(30, pool.length) : Math.min(10, pool.length);

  // Acak urutan soal agar tiap sesi berbeda
  const selected = shuffleArray(pool).slice(0, targetCount);

  return selected.map((q, idx) => {
    const indexedOptions = q.options.map((text, originalIndex) => ({ text, originalIndex }));
    const shuffledOptions = shuffleArray(indexedOptions).map((opt, optIdx) => ({
      label: OPTION_LABELS[optIdx] || String.fromCharCode(65 + optIdx),
      text: opt.text,
      originalIndex: opt.originalIndex,
    }));

    return {
      id: q.id,
      originalNumber: q.number,
      displayOrder: idx + 1,
      prompt: q.prompt,
      table: q.table,
      options: shuffledOptions,
      correctOriginalIndex: q.correctIndex,
      explanation: q.explanation,
    };
  });
}
