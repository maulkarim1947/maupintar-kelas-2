import type { StudyGuide, SubjectId } from '../types.ts';
import { MATERI_INTI_PART1 } from './materiIntiPart1.ts';
import { MATERI_INTI_PART2 } from './materiIntiPart2.ts';

export const MATERI_INTI_LIST: StudyGuide[] = [
  ...MATERI_INTI_PART1,
  ...MATERI_INTI_PART2,
];

export const MATERI_INTI_MAP: Record<SubjectId, StudyGuide> = MATERI_INTI_LIST.reduce(
  (acc, item) => {
    acc[item.subjectId] = item;
    return acc;
  },
  {} as Record<SubjectId, StudyGuide>
);
