import {OptionKey, QuizQuestion} from '../types/notebook';

export const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Detect option text that depends on fixed A/B/C/D ordering or relative position.
const POSITIONAL_OPTION_REF_RE =
  /(cả\s+[ABCD]\s*(,|và|hoặc)\s*[ABCD]|cả\s+hai|cả\s+ba|tất\s+cả\s+(đều|các\s+(đáp\s+án|phương\s+án|câu|ý|khẳng\s+định))|các\s+(đáp\s+án|phương\s+án)\s+trên|(đáp\s+án|phương\s+án)\s+(trên|khác)|không\s+có\s+(đáp\s+án|phương\s+án)\s+nào|chỉ\s+[ABCD]\s+(đúng|sai)|(?:^|[^a-zA-ZÀ-ỹ0-9$\\])([ABCD])\s+(và|hoặc)\s+([ABCD])(?![a-zA-ZÀ-ỹ0-9]))/i;

export function canShuffleOptions(question: QuizQuestion): boolean {
  return !OPTION_KEYS.some((key) => {
    const text = question.options[key] ?? '';
    return POSITIONAL_OPTION_REF_RE.test(text);
  });
}

// Rewrite explicit option-letter references in plain text outside $...$ math segments.
const EXPLANATION_OPTION_REF_RE =
  /\b(chọn\s+đáp\s+án|chốt\s+đáp\s+án|đáp\s+án\s+đúng\s+là|đáp\s+án|phương\s+án)\s+([ABCD])(?![a-zA-ZÀ-ỹ0-9_])/gi;

function remapOptionRefsInExplanation(
  explanation: string,
  oldToNew: Record<OptionKey, OptionKey>,
): string {
  if (!explanation) return explanation;
  // Keep LaTeX math segments ($...$ or $$...$$) untouched so variables like P(A) stay valid.
  const parts = explanation.split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$)/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part.replace(
        EXPLANATION_OPTION_REF_RE,
        (match, prefix: string, letter: string) => {
          const upper = letter.toUpperCase() as OptionKey;
          const mapped = oldToNew[upper];
          if (!mapped || mapped === upper) return match;
          return `${prefix} ${mapped}`;
        },
      );
    })
    .join('');
}

function reorderQuestionOptions(
  question: QuizQuestion,
  targetCorrectKey: OptionKey,
): QuizQuestion {
  const originalCorrectKey = question.correctOption;
  const otherOriginalKeys = shuffleArray(
    OPTION_KEYS.filter((k) => k !== originalCorrectKey),
  );
  const otherTargetKeys = OPTION_KEYS.filter((k) => k !== targetCorrectKey);

  const newToOld: Record<OptionKey, OptionKey> = {
    A: 'A',
    B: 'B',
    C: 'C',
    D: 'D',
  };
  newToOld[targetCorrectKey] = originalCorrectKey;
  otherTargetKeys.forEach((tKey, idx) => {
    newToOld[tKey] = otherOriginalKeys[idx];
  });

  const oldToNew: Record<OptionKey, OptionKey> = {
    A: 'A',
    B: 'B',
    C: 'C',
    D: 'D',
  };
  OPTION_KEYS.forEach((nKey) => {
    oldToNew[newToOld[nKey]] = nKey;
  });

  const newOptions: Record<OptionKey, string> = {
    A: question.options[newToOld.A],
    B: question.options[newToOld.B],
    C: question.options[newToOld.C],
    D: question.options[newToOld.D],
  };

  return {
    ...question,
    options: newOptions,
    correctOption: targetCorrectKey,
    explanation: remapOptionRefsInExplanation(question.explanation, oldToNew),
  };
}

export interface QuizSessionOptions {
  limit: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export function buildBalancedQuizSession(
  pool: QuizQuestion[],
  {limit, shuffleQuestions, shuffleOptions}: QuizSessionOptions,
): QuizQuestion[] {
  if (pool.length === 0) return [];

  const ordered = shuffleQuestions ? shuffleArray(pool) : [...pool];
  const sliced =
    limit === 0 ? ordered : ordered.slice(0, Math.min(limit, ordered.length));

  if (!shuffleOptions) {
    return sliced;
  }

  // Pre-count locked questions so shuffleable questions compensate to keep A/B/C/D even.
  const counts: Record<OptionKey, number> = {A: 0, B: 0, C: 0, D: 0};
  const shuffleableFlags = sliced.map((q) => {
    const canShuffle = canShuffleOptions(q);
    if (!canShuffle) {
      counts[q.correctOption] += 1;
    }
    return canShuffle;
  });

  let prevKey: OptionKey | null = null;

  return sliced.map((q, idx) => {
    if (!shuffleableFlags[idx]) {
      prevKey = q.correctOption;
      return q;
    }

    const minCount = Math.min(counts.A, counts.B, counts.C, counts.D);
    let candidates = OPTION_KEYS.filter((k) => counts[k] === minCount);

    // Avoid repeating the previous question's correct letter whenever another minimum key exists.
    if (prevKey && candidates.length > 1) {
      candidates = candidates.filter((k) => k !== prevKey);
    }

    const targetKey = candidates[Math.floor(Math.random() * candidates.length)];
    counts[targetKey] += 1;
    prevKey = targetKey;

    return reorderQuestionOptions(q, targetKey);
  });
}

export function getAnswerDistribution(
  questions: QuizQuestion[],
): Record<OptionKey, number> {
  const counts: Record<OptionKey, number> = {A: 0, B: 0, C: 0, D: 0};
  for (const q of questions) {
    counts[q.correctOption] += 1;
  }
  return counts;
}
