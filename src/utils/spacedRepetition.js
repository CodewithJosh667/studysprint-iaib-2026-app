import { addDays, getTodayStr } from './dateUtils';

export const RECALL_PRESETS = [
  { id: '1-3-7', label: '3 reps: 1-3-7', intervals: [1, 3, 7] },
  { id: '1-3-7-14', label: '4 reps: 1-3-7-14', intervals: [1, 3, 7, 14] },
  {
    id: '1-3-7-14-30',
    label: '5 reps: 1-3-7-14-30',
    intervals: [1, 3, 7, 14, 30],
  },
];

export function parseIntervalPattern(input) {
  if (Array.isArray(input)) {
    const cleaned = [...new Set(input.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 365))];
    cleaned.sort((a, b) => a - b);
    return cleaned.length > 0 ? cleaned : [1, 3, 7];
  }
  if (typeof input !== 'string') return [1, 3, 7];
  const nums = input
    .split(/[\s,\-;/]+/)
    .map((x) => parseInt(x.trim(), 10))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 365);
  const unique = [...new Set(nums)].sort((a, b) => a - b);
  return unique.length > 0 ? unique : [1, 3, 7];
}

export function createRecallChain({
  subject,
  topic,
  baseDate = getTodayStr(),
  intervals = [1, 3, 7],
  sourceNote = '',
}) {
  const cleanIntervals = parseIntervalPattern(intervals);
  const chainId = `chain_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const totalReps = cleanIntervals.length;

  return cleanIntervals.map((offset, idx) => ({
    id: `${chainId}_r${idx + 1}`,
    chainId,
    subject: subject.trim(),
    topic: topic.trim(),
    baseDate,
    dueDate: addDays(baseDate, offset),
    dayOffset: offset,
    repIndex: idx + 1,
    totalReps,
    stageLabel: `Day ${offset} Active Recall`,
    sourceNote,
    completed: false,
    completedAt: null,
    confidenceAfter: null,
  }));
}

export function getDueTodayRecalls(recalls = [], todayStr = getTodayStr()) {
  return recalls.filter((item) => !item.completed && item.dueDate === todayStr);
}

export function getOverdueRecalls(recalls = [], todayStr = getTodayStr()) {
  return recalls.filter((item) => !item.completed && item.dueDate < todayStr);
}

export const REVISION_THREE_STEP_PLAN = [
  {
    step: 1,
    title: 'Blank-Page Recall',
    detail: 'Recall key formulas, definitions, and core principles without opening your notes.',
  },
  {
    step: 2,
    title: 'Active Application',
    detail: 'Solve 5 targeted practice questions or PYQs under timed pressure.',
  },
  {
    step: 3,
    title: 'Confidence Calibration',
    detail: 'Rate your updated confidence (1–5) to adapt your next review priority.',
  },
];
