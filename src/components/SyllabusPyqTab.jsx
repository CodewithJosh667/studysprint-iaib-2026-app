import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Circle,
  Dumbbell,
  Edit3,
  Filter,
  Info,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { formatDisplayDate, getTodayStr } from '../utils/dateUtils';
import { TRACK_SYLLABUS_META, resolveTrackKey } from '../data/examBank';

const TRACKER_STAGES = [
  { key: 'lecture', label: 'LECTURE/BOOK' },
  { key: 'module', label: 'MODULE' },
  { key: 'dpp', label: 'DPP' },
  { key: 'pyqs', label: 'PYQS' },
  { key: 'rev1', label: 'REVISION 1' },
  { key: 'rev2', label: 'REVISION 2' },
];

const DIFFICULTIES = [
  {
    tier: 'Easy',
    xpRight: 2,
    xpWrong: -1,
    tagline: 'Click for a random Easy MCQ across all sets',
    bars: 1,
    color: 'text-emerald-500 border-emerald-500/40 bg-emerald-500/10',
  },
  {
    tier: 'Medium',
    xpRight: 2,
    xpWrong: -1,
    tagline: 'Click for a random Medium MCQ across all sets',
    bars: 2,
    color: 'text-amber-500 border-amber-500/40 bg-amber-500/10',
  },
  {
    tier: 'Hard',
    xpRight: 2,
    xpWrong: -1,
    tagline: 'Click for a random Hard MCQ across all sets',
    bars: 3,
    color: 'text-rose-500 border-rose-500/40 bg-rose-500/10',
  },
];

export default function SyllabusPyqTab({
  profile,
  subjects,
  syllabusItems,
  syllabusProgress,
  chapterTrackerStages,
  hasCustomSyllabus,
  plannerTasks,
  solvedPyqs,
  mistakes,
  pyqs,
  initialSubTab,
  onClearInitialSubTab,
  onToggleSyllabusChapter,
  onToggleChapterStage,
  onAddSyllabusChapter,
  onEditSyllabusChapter,
  onDeleteSyllabusChapter,
  onResetSyllabusToDefault,
  onPlanChapterWithTime,
  onRecordPyqAttempt,
  onRetryMistakeSuccess,
  onStartFocusFromChapter,
}) {
  const todayStr = getTodayStr();
  const [subTab, setSubTab] = useState('syllabus'); // 'syllabus' | 'practice' | 'mistakes'
  const [activeSubject, setActiveSubject] = useState(subjects[0] || 'Physics');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'completed'
  const [showRemovedBanner, setShowRemovedBanner] = useState(false);

  const trackKey = resolveTrackKey(profile?.examStream, profile?.studentClass);
  const trackMeta = TRACK_SYLLABUS_META[trackKey] || TRACK_SYLLABUS_META.JEE;

  // Switch straight to Mistake Notebook / Practice if routed externally
  useEffect(() => {
    if (initialSubTab) {
      setSubTab(initialSubTab);
      onClearInitialSubTab?.();
    }
  }, [initialSubTab, onClearInitialSubTab]);

  useEffect(() => {
    if (subjects.length > 0 && !subjects.includes(activeSubject)) {
      setActiveSubject(subjects[0]);
    }
  }, [subjects, activeSubject]);

  // Add/Edit Syllabus Chapter state
  const [newChapterName, setNewChapterName] = useState('');
  const [newChapterPriority, setNewChapterPriority] = useState('High');
  const [newChapterError, setNewChapterError] = useState('');
  const [editingChId, setEditingChId] = useState(null);
  const [editChText, setEditChText] = useState('');

  // Schedule "Plan for That Day" Modal state
  const [planningChapter, setPlanningChapter] = useState(null);
  const [planDate, setPlanDate] = useState(todayStr);
  const [planStart, setPlanStart] = useState('17:00');
  const [planEnd, setPlanEnd] = useState('18:30');
  const [planTimeError, setPlanTimeError] = useState('');

  // Reset chapter filter if active class/track changes
  useEffect(() => {
    setPyqChapterFilter('All');
    setSelectedDifficulty('All');
    setRandomMode(false);
    setRandomQuestionId(null);
    setRandomHistory([]);
    setQuestionIndex(0);
    setSelectedOption(null);
    setSubmittedAnswer(false);
    setLastXpOutcome(null);
  }, [trackKey]);

  // PYQ Workout Arena State
  const [pyqChapterFilter, setPyqChapterFilter] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [randomMode, setRandomMode] = useState(false);
  const [randomQuestionId, setRandomQuestionId] = useState(null);
  const [randomHistory, setRandomHistory] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submittedAnswer, setSubmittedAnswer] = useState(false);
  const [lastXpOutcome, setLastXpOutcome] = useState(null);

  // Mistake Notebook State
  const [mistakeSubjectFilter, setMistakeSubjectFilter] = useState('All');
  const [mistakeStatusFilter, setMistakeStatusFilter] = useState('unmastered'); // 'all' | 'unmastered' | 'mastered'
  const [retryingMistakeId, setRetryingMistakeId] = useState(null);
  const [retryChoice, setRetryChoice] = useState(null);
  const [retryResult, setRetryResult] = useState(''); // '' | 'correct' | 'wrong'

  const subjectSyllabus = useMemo(
    () => (syllabusItems || []).filter((ch) => ch.subject === activeSubject),
    [syllabusItems, activeSubject]
  );

  // Map planned schedule details & strikethrough completion from plannerTasks
  const chapterPlanInfo = useMemo(() => {
    const map = {};
    (plannerTasks || []).forEach((t) => {
      const key =
        t.linkedChapterId || `${t.subject}::${(t.title || '').toLowerCase()}`;
      if (!map[key]) {
        map[key] = { planned: t, completedInPlan: Boolean(t.completed) };
      } else if (t.completed) {
        map[key].completedInPlan = true;
      }
    });
    return map;
  }, [plannerTasks]);

  const isChapterCompleted = (ch) => {
    if (syllabusProgress?.[ch.id]) return true;
    const byId = chapterPlanInfo[ch.id];
    const byTitle = chapterPlanInfo[`${ch.subject}::${ch.chapter.toLowerCase()}`];
    return Boolean(byId?.completedInPlan || byTitle?.completedInPlan);
  };

  const getPlannedTaskForChapter = (ch) => {
    return (
      chapterPlanInfo[ch.id]?.planned ||
      chapterPlanInfo[`${ch.subject}::${ch.chapter.toLowerCase()}`]?.planned ||
      null
    );
  };

  const plannedSyllabusList = useMemo(
    () => (plannerTasks || []).filter((t) => t.linkedChapterId || t.startTime),
    [plannerTasks]
  );

  // PYQ Telemetry Stats (+2 XP right / -1 XP wrong)
  const pyqTelemetry = useMemo(() => {
    const entries = Object.values(solvedPyqs || {});
    const attempted = entries.length;
    const right = entries.filter((e) => e.correct).length;
    const accuracy = attempted > 0 ? Math.round((right / attempted) * 100) : 0;
    const xpFromPyq = entries.reduce((sum, e) => {
      if (typeof e.netXp === 'number') return sum + e.netXp;
      return sum + (e.correct ? 2 : -1);
    }, 0);
    return {
      totalBank: pyqs.length,
      attempted,
      right,
      accuracy,
      xpFromPyq,
    };
  }, [solvedPyqs, pyqs.length]);

  const subjectPyqChapters = useMemo(() => {
    const counts = {};
    pyqs
      .filter((q) => q.subject === activeSubject)
      .forEach((q) => {
        counts[q.chapter] = (counts[q.chapter] || 0) + 1;
      });
    return {
      list: ['All', ...Object.keys(counts)],
      counts,
      total: Object.values(counts).reduce((a, b) => a + b, 0),
    };
  }, [pyqs, activeSubject]);

  const resolvePyqChapterMatch = (chapterTitle, subject) => {
    const candidates = Array.from(
      new Set(pyqs.filter((q) => q.subject === subject).map((q) => q.chapter))
    );
    if (candidates.length === 0) return 'All';
    const norm = (s) =>
      String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
    const target = norm(chapterTitle);
    const exact = candidates.find((c) => norm(c) === target);
    if (exact) return exact;
    const partial = candidates.find(
      (c) => norm(c).includes(target) || target.includes(norm(c))
    );
    if (partial) return partial;
    const words = target.split(' ').filter((w) => w.length >= 4);
    let best = 'All';
    let bestScore = 0;
    candidates.forEach((c) => {
      const cw = norm(c);
      const score = words.filter((w) => cw.includes(w)).length;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    });
    return bestScore > 0 ? best : 'All';
  };

  const pickRandomQuestionForTier = (tier, excludeId = null) => {
    const tierPool = pyqs.filter((q) => q.difficulty === tier);
    if (tierPool.length === 0) return null;
    const candidates =
      excludeId && tierPool.length > 1
        ? tierPool.filter((q) => q.id !== excludeId)
        : tierPool;
    return candidates[Math.floor(Math.random() * candidates.length)] || tierPool[0];
  };

  const activeQuestionPool = useMemo(() => {
    if (randomMode && selectedDifficulty !== 'All') {
      return pyqs.filter((q) => q.difficulty === selectedDifficulty);
    }
    return pyqs.filter((q) => {
      if (q.subject !== activeSubject) return false;
      if (pyqChapterFilter !== 'All' && q.chapter !== pyqChapterFilter) return false;
      if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [pyqs, activeSubject, pyqChapterFilter, selectedDifficulty, randomMode]);

  const currentQuestion = useMemo(() => {
    if (randomMode) {
      return (
        activeQuestionPool.find((q) => q.id === randomQuestionId) ||
        activeQuestionPool[0] ||
        null
      );
    }
    return (
      activeQuestionPool[questionIndex % Math.max(1, activeQuestionPool.length)] ||
      null
    );
  }, [randomMode, activeQuestionPool, randomQuestionId, questionIndex]);

  const previousAttempt = currentQuestion ? solvedPyqs?.[currentQuestion.id] || null : null;

  const unmasteredCount = useMemo(
    () => (mistakes || []).filter((m) => !m.mastered).length,
    [mistakes]
  );

  const filteredMistakes = useMemo(() => {
    return (mistakes || []).filter((m) => {
      if (mistakeSubjectFilter !== 'All' && m.subject !== mistakeSubjectFilter) {
        return false;
      }
      if (mistakeStatusFilter === 'unmastered' && m.mastered) return false;
      if (mistakeStatusFilter === 'mastered' && !m.mastered) return false;
      return true;
    });
  }, [mistakes, mistakeSubjectFilter, mistakeStatusFilter]);

  const handleAddChapterSubmit = (e) => {
    e.preventDefault();
    const trimmed = newChapterName.trim();
    if (!trimmed) {
      setNewChapterError('Chapter name cannot be blank.');
      return;
    }
    if (
      subjectSyllabus.some(
        (ch) => ch.chapter.toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      setNewChapterError(`"${trimmed}" is already listed in ${activeSubject}.`);
      return;
    }
    onAddSyllabusChapter({
      subject: activeSubject,
      chapter: trimmed,
      priority: newChapterPriority,
      estMinutes: 45,
    });
    setNewChapterName('');
    setNewChapterError('');
  };

  const handleConfirmPlanModal = (e) => {
    e.preventDefault();
    if (!planDate) {
      setPlanTimeError('Choose a valid calendar date.');
      return;
    }
    if (!planStart || !planEnd || planEnd <= planStart) {
      setPlanTimeError(
        'You are giving invalid input: End time must be after start time.'
      );
      return;
    }
    setPlanTimeError('');
    onPlanChapterWithTime({
      chapterObj: planningChapter,
      dateStr: planDate,
      startTime: planStart,
      endTime: planEnd,
    });
    setPlanningChapter(null);
  };

  const handleSubmitPyqAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    const alreadyRight = Boolean(solvedPyqs?.[currentQuestion.id]?.correct);
    setLastXpOutcome(isCorrect ? (alreadyRight ? 0 : 2) : -1);
    setSubmittedAnswer(true);
    onRecordPyqAttempt(currentQuestion, selectedOption, isCorrect);
  };

  const handleCheckMistakeRetry = (mistake) => {
    if (retryChoice === null) return;
    if (retryChoice === mistake.correctIndex) {
      setRetryResult('correct');
      onRetryMistakeSuccess(mistake.id);
    } else {
      setRetryResult('wrong');
    }
  };

  return (
    <div id="tour-pyq" className="space-y-6">
      {/* =================================================================
          HEADER + 3 CLEAN SUB-TABS (SYLLABUS | SHARPEN SKILLS | MISTAKE NOTEBOOK)
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
              Curriculum, Workout Gym &amp; Error Recovery
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              PYQ, Syllabus &amp; Mistake Notebook
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubTab('syllabus')}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px] ${
                subTab === 'syllabus'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Syllabus Tracker
            </button>
            <button
              type="button"
              onClick={() => setSubTab('practice')}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px] ${
                subTab === 'practice'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              Sharpen Your Skills
            </button>
            <button
              type="button"
              onClick={() => setSubTab('mistakes')}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px] ${
                subTab === 'mistakes'
                  ? 'bg-rose-600 text-white shadow'
                  : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              Mistake Notebook
              <span
                className={`font-mono text-xs px-2 py-0.5 rounded-full ${
                  subTab === 'mistakes'
                    ? 'bg-white/20 text-white'
                    : unmasteredCount > 0
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-500/20'
                }`}
              >
                {unmasteredCount}
              </span>
            </button>
          </div>
        </div>

        {/* Stream Subject Tabs */}
        {subTab !== 'mistakes' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {subjects.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setActiveSubject(sub);
                  setRandomMode(false);
                  setRandomQuestionId(null);
                  setRandomHistory([]);
                  setSelectedDifficulty('All');
                  setPyqChapterFilter('All');
                  setQuestionIndex(0);
                  setSelectedOption(null);
                  setSubmittedAnswer(false);
                  setLastXpOutcome(null);
                }}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
                  activeSubject === sub
                    ? 'bg-emerald-600 text-white shadow'
                    : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* =================================================================
          SUB-TAB 1: 2026-27 CLASS SYLLABUS & 6-STAGE CHAPTER TRACKER MATRIX
      ================================================================= */}
      {subTab === 'syllabus' && (
        <div className="space-y-5">
          {/* Active Class Track & Rationalized Topics Banner */}
          <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4 sm:p-5 shadow-sm space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                  {trackMeta.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {trackMeta.assessment}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowRemovedBanner((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-500 cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  {showRemovedBanner ? 'Hide Removed Topics' : 'Removed Topics (2026–27)'}
                </button>
                {hasCustomSyllabus && (
                  <button
                    type="button"
                    onClick={onResetSyllabusToDefault}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--ss-border)] px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-indigo-500 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Sync Class Default
                  </button>
                )}
              </div>
            </div>

            {showRemovedBanner && (
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs sm:text-sm text-amber-200 leading-relaxed">
                <strong className="text-amber-400 block mb-1">
                  Rationalized / Deleted from {trackKey} (2026–27):
                </strong>
                <span className="text-slate-700 dark:text-amber-100/90">
                  {trackMeta.removedTopics}
                </span>
              </div>
            )}
          </section>

          {/* Planned from Syllabus Quick Strip */}
          {plannedSyllabusList.length > 0 && (
            <section className="rounded-3xl border border-indigo-500/35 bg-indigo-500/10 p-5 space-y-3">
              <h2 className="font-display text-lg font-extrabold text-indigo-500 flex items-center gap-2">
                <CalendarClock className="w-5 h-5" />
                Planned on 24h Calendar ({plannedSyllabusList.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {plannedSyllabusList.slice(0, 6).map((t) => (
                  <div
                    key={t.id}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold flex items-center gap-2 ${
                      t.completed
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500'
                        : 'border-[var(--ss-border)] bg-[var(--ss-surface)]'
                    }`}
                  >
                    <span className={t.completed ? 'line-through' : ''}>
                      {t.subject}: {t.title} • {formatDisplayDate(t.deadline)}
                      {t.startTime ? ` (${t.startTime}–${t.endTime})` : ''}
                    </span>
                    {t.completed && <span>✓ Completed</span>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Chapter Mastery Tracker Section */}
          <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  {activeSubject} Chapter Tracker ({subjectSyllabus.filter(isChapterCompleted).length}/
                  {subjectSyllabus.length} Completed)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Track every chapter across Lecture/Book, Module, DPP, PYQs, Revision 1 &amp; Revision 2.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  aria-label="Filter chapters by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-xs font-extrabold cursor-pointer"
                >
                  <option value="all">All ({subjectSyllabus.length})</option>
                  <option value="pending">
                    Pending ({subjectSyllabus.filter((c) => !isChapterCompleted(c)).length})
                  </option>
                  <option value="completed">
                    Completed ({subjectSyllabus.filter(isChapterCompleted).length})
                  </option>
                </select>
              </div>
            </div>

            <form
              onSubmit={handleAddChapterSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={newChapterName}
                onChange={(e) => {
                  setNewChapterName(e.target.value);
                  setNewChapterError('');
                }}
                placeholder={`Add custom ${activeSubject} chapter...`}
                className="flex-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
              <select
                value={newChapterPriority}
                onChange={(e) => setNewChapterPriority(e.target.value)}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 text-white px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[44px]"
              >
                <Plus className="w-4 h-4" /> Add Chapter
              </button>
            </form>
            {newChapterError && (
              <p className="text-xs font-bold text-rose-500">{newChapterError}</p>
            )}

            {/* 6-Stage Chapter Mastery Matrix Table */}
            <div className="overflow-x-auto rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-bg)]/45">
              <table className="w-full min-w-[920px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--ss-border)] bg-[var(--ss-surface-2)]/80 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 pl-4 pr-3 w-[320px]">Chapter &amp; Syllabus Details</th>
                    {TRACKER_STAGES.map((st) => (
                      <th key={st.key} className="py-3.5 px-2 text-center whitespace-nowrap">
                        {st.label}
                      </th>
                    ))}
                    <th className="py-3.5 pl-2 pr-4 text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ss-border)]">
                  {subjectSyllabus
                    .filter((ch) => {
                      const d = isChapterCompleted(ch);
                      if (statusFilter === 'pending') return !d;
                      if (statusFilter === 'completed') return d;
                      return true;
                    })
                    .map((ch) => {
                      const done = isChapterCompleted(ch);
                      const plannedTask = getPlannedTaskForChapter(ch);
                      const editing = editingChId === ch.id;
                      const chStages = chapterTrackerStages?.[ch.id] || {};
                      const stagesDoneCount = TRACKER_STAGES.filter(
                        (st) => Boolean(chStages[st.key])
                      ).length;

                      return (
                        <tr
                          key={ch.id}
                          className={`transition-colors ${
                            done
                              ? 'bg-emerald-500/[0.06]'
                              : 'hover:bg-[var(--ss-surface-2)]/40'
                          }`}
                        >
                          <td className="py-3.5 pl-4 pr-3 align-top">
                            <div className="flex items-start gap-2.5">
                              <button
                                type="button"
                                onClick={() => onToggleSyllabusChapter(ch.id)}
                                aria-label={`Mark ${ch.chapter} completed`}
                                className="mt-0.5 shrink-0 cursor-pointer"
                              >
                                {done ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-500 hover:text-indigo-400" />
                                )}
                              </button>

                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {ch.unit && (
                                    <span className="font-mono text-xs font-bold text-indigo-400">
                                      {ch.unit}
                                    </span>
                                  )}
                                  {ch.weightage && (
                                    <span className="rounded-md bg-slate-500/15 px-1.5 py-0.5 text-xs font-bold text-slate-400">
                                      {ch.weightage}
                                    </span>
                                  )}
                                  <span
                                    className={`rounded-md px-1.5 py-0.5 text-xs font-bold ${
                                      ch.priority === 'High'
                                        ? 'bg-rose-500/15 text-rose-400'
                                        : ch.priority === 'Medium'
                                        ? 'bg-amber-500/15 text-amber-400'
                                        : 'bg-slate-500/15 text-slate-400'
                                    }`}
                                  >
                                    {ch.priority}
                                  </span>
                                </div>

                                {editing ? (
                                  <div className="flex items-center gap-2 pt-0.5">
                                    <input
                                      type="text"
                                      value={editChText}
                                      onChange={(e) => setEditChText(e.target.value)}
                                      className="rounded-lg border border-indigo-400 bg-[var(--ss-surface)] px-2.5 py-1 text-sm w-full"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (editChText.trim()) {
                                          onEditSyllabusChapter(ch.id, {
                                            chapter: editChText.trim(),
                                          });
                                        }
                                        setEditingChId(null);
                                      }}
                                      className="rounded-lg bg-emerald-600 text-white px-2.5 py-1 text-xs font-bold cursor-pointer shrink-0"
                                    >
                                      Save
                                    </button>
                                  </div>
                                ) : (
                                  <div
                                    className={`text-sm font-extrabold leading-snug ${
                                      done ? 'line-through opacity-65' : ''
                                    }`}
                                  >
                                    {ch.chapter}
                                  </div>
                                )}

                                {ch.subTopics && (
                                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                                    {ch.subTopics}
                                  </p>
                                )}

                                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                  <span className="font-mono text-xs font-bold text-slate-400">
                                    {stagesDoneCount}/6 stages
                                  </span>
                                  {plannedTask && (
                                    <span className="rounded-md bg-indigo-500/15 text-indigo-400 px-2 py-0.5 text-xs font-bold">
                                      Planned • {formatDisplayDate(plannedTask.deadline)}
                                      {plannedTask.startTime
                                        ? `, ${plannedTask.startTime}–${plannedTask.endTime}`
                                        : ''}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>

                          {TRACKER_STAGES.map((st) => {
                            const checked = Boolean(chStages[st.key]);
                            return (
                              <td key={st.key} className="py-3.5 px-2 text-center align-middle">
                                <button
                                  type="button"
                                  aria-label={`${ch.chapter} — ${st.label}`}
                                  aria-pressed={checked}
                                  onClick={() => onToggleChapterStage(ch.id, st.key)}
                                  className={`mx-auto inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 transition-all cursor-pointer ${
                                    checked
                                      ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                                      : 'border-slate-600/60 dark:border-slate-700 bg-transparent hover:border-indigo-400'
                                  }`}
                                >
                                  {checked && <Check className="w-4 h-4 stroke-[3]" />}
                                </button>
                              </td>
                            );
                          })}

                          <td className="py-3.5 pl-2 pr-4 align-middle text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setPlanningChapter(ch);
                                  setPlanDate(todayStr);
                                  setPlanStart('17:00');
                                  setPlanEnd('18:30');
                                  setPlanTimeError('');
                                }}
                                title="Plan at That Day"
                                className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                <CalendarClock className="w-3.5 h-3.5" />
                                Plan
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const matchedChapter = resolvePyqChapterMatch(
                                    ch.chapter,
                                    ch.subject
                                  );
                                  setActiveSubject(ch.subject);
                                  setRandomMode(false);
                                  setRandomQuestionId(null);
                                  setRandomHistory([]);
                                  setPyqChapterFilter(matchedChapter);
                                  setSelectedDifficulty('All');
                                  setQuestionIndex(0);
                                  setSelectedOption(null);
                                  setSubmittedAnswer(false);
                                  setLastXpOutcome(null);
                                  setSubTab('practice');
                                }}
                                title="Practice Chapter MCQs"
                                className="inline-flex items-center gap-1 rounded-xl bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                <Dumbbell className="w-3.5 h-3.5" />
                                Practice
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onStartFocusFromChapter(ch.subject, ch.chapter, ch.id)
                                }
                                title="Start Focus Sprint"
                                className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                Focus
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingChId(ch.id);
                                  setEditChText(ch.chapter);
                                }}
                                aria-label={`Edit ${ch.chapter}`}
                                className="rounded-xl border border-[var(--ss-border)] p-1.5 hover:text-indigo-500 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteSyllabusChapter(ch.id)}
                                aria-label={`Delete ${ch.chapter}`}
                                className="rounded-xl border border-[var(--ss-border)] p-1.5 hover:text-rose-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 2: SHARPEN YOUR SKILLS (IAIB MUSCLE BUILDER + MCQ ARENA)
      ================================================================= */}
      {subTab === 'practice' && (
        <div className="space-y-5">
          {/* Top 3 Telemetry Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
              <div className="font-mono text-xs font-bold uppercase text-slate-500">
                SOLVED
              </div>
              <div className="font-mono text-2xl font-extrabold mt-1">
                {pyqTelemetry.attempted} / {pyqTelemetry.totalBank}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
              <div className="font-mono text-xs font-bold uppercase text-slate-500">
                ACCURACY
              </div>
              <div className="font-mono text-2xl font-extrabold text-emerald-500 mt-1">
                {pyqTelemetry.accuracy}% ({pyqTelemetry.right} right)
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
              <div className="font-mono text-xs font-bold uppercase text-slate-500">
                XP EARNED (PYQ)
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-1 ${
                  pyqTelemetry.xpFromPyq < 0 ? 'text-rose-500' : 'text-amber-500'
                }`}
              >
                {pyqTelemetry.xpFromPyq >= 0
                  ? `+${pyqTelemetry.xpFromPyq}`
                  : pyqTelemetry.xpFromPyq}{' '}
                XP
              </div>
              <div className="text-[11px] font-bold text-slate-500 mt-0.5">
                +2 XP right • -1 XP wrong
              </div>
            </div>
          </div>

          {/* Chapter Filter + Difficulty Muscle Cards */}
          <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  {randomMode
                    ? `Random ${selectedDifficulty} Mix — All Question Sets`
                    : `Sharpen your skills — ${activeSubject}`}
                </h2>
                <p className="text-sm text-slate-500">
                  {randomMode
                    ? `Drawing a random ${selectedDifficulty} MCQ across all ${subjects.length} stream subjects (${activeQuestionPool.length} ${selectedDifficulty} Qs). +2 XP right • -1 XP wrong.`
                    : 'Every right quiz answer gives +2 XP and wrong gives -1 XP. Click Easy, Medium, or Hard for a random MCQ across all sets.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRandomMode(false);
                    setRandomQuestionId(null);
                    setRandomHistory([]);
                    setSelectedDifficulty('All');
                    setQuestionIndex(0);
                    setSelectedOption(null);
                    setSubmittedAnswer(false);
                    setLastXpOutcome(null);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-extrabold border transition-all cursor-pointer ${
                    !randomMode && selectedDifficulty === 'All'
                      ? 'border-indigo-500 bg-indigo-600 text-white shadow'
                      : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400'
                  }`}
                >
                  All Levels (
                  {
                    pyqs.filter(
                      (q) =>
                        q.subject === activeSubject &&
                        (pyqChapterFilter === 'All' || q.chapter === pyqChapterFilter)
                    ).length
                  }{' '}
                  Qs)
                </button>
                <select
                  aria-label="Filter PYQ by Chapter"
                  value={pyqChapterFilter}
                  onChange={(e) => {
                    setRandomMode(false);
                    setRandomQuestionId(null);
                    setRandomHistory([]);
                    setSelectedDifficulty('All');
                    setPyqChapterFilter(e.target.value);
                    setQuestionIndex(0);
                    setSelectedOption(null);
                    setSubmittedAnswer(false);
                    setLastXpOutcome(null);
                  }}
                  className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-sm font-bold max-w-xs"
                >
                  {subjectPyqChapters.list.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All'
                        ? `All Chapters (${subjectPyqChapters.total} Qs)`
                        : `${c} (${subjectPyqChapters.counts[c] || 0} Qs)`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {DIFFICULTIES.map((d) => {
                const active = randomMode && selectedDifficulty === d.tier;
                const countAcrossAllSets = pyqs.filter(
                  (q) => q.difficulty === d.tier
                ).length;

                return (
                  <button
                    key={d.tier}
                    type="button"
                    onClick={() => {
                      const picked = pickRandomQuestionForTier(
                        d.tier,
                        currentQuestion?.id
                      );
                      if (currentQuestion?.id && randomMode) {
                        setRandomHistory((prev) =>
                          [...prev, currentQuestion.id].slice(-20)
                        );
                      }
                      setSelectedDifficulty(d.tier);
                      setRandomMode(true);
                      setRandomQuestionId(picked?.id || null);
                      setSelectedOption(null);
                      setSubmittedAnswer(false);
                      setLastXpOutcome(null);
                    }}
                    className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-indigo-500 ring-2 ring-indigo-500/30 bg-indigo-500/10'
                        : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 hover:border-indigo-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg font-extrabold">{d.tier}</span>
                      <span className="font-mono text-xs font-extrabold rounded-lg bg-amber-500/15 text-amber-500 px-2 py-0.5">
                        +2 XP / -1 XP
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{d.tagline}</p>
                    <div className="text-xs font-bold mt-2 text-indigo-500">
                      {countAcrossAllSets} random Qs across all sets
                    </div>
                  </button>
                );
              })}
            </div>

            {randomMode && (
              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-indigo-400">
                  Random {selectedDifficulty} Mode active • Drawn from all {pyqs.length} questions in your class bank
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const picked = pickRandomQuestionForTier(
                        selectedDifficulty,
                        currentQuestion?.id
                      );
                      if (currentQuestion?.id) {
                        setRandomHistory((prev) =>
                          [...prev, currentQuestion.id].slice(-20)
                        );
                      }
                      setRandomQuestionId(picked?.id || null);
                      setSelectedOption(null);
                      setSubmittedAnswer(false);
                      setLastXpOutcome(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 text-xs font-extrabold cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    New Random {selectedDifficulty} Q
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRandomMode(false);
                      setRandomQuestionId(null);
                      setRandomHistory([]);
                      setSelectedDifficulty('All');
                      setQuestionIndex(0);
                      setSelectedOption(null);
                      setSubmittedAnswer(false);
                      setLastXpOutcome(null);
                    }}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-1.5 text-xs font-bold cursor-pointer"
                  >
                    Back to {activeSubject}
                  </button>
                </div>
              </div>
            )}

            {/* Quick Question Navigator Pills (Chapter View Only) */}
            {!randomMode &&
              activeQuestionPool.length > 1 &&
              activeQuestionPool.length <= 25 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeQuestionPool.map((qItem, idx) => {
                  const isCurrent = idx === questionIndex % activeQuestionPool.length;
                  const record = solvedPyqs?.[qItem.id];
                  let pillCls =
                    'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400';
                  if (isCurrent) {
                    pillCls = 'border-indigo-500 bg-indigo-600 text-white shadow-sm';
                  } else if (record?.correct) {
                    pillCls = 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500';
                  } else if (record && !record.correct) {
                    pillCls = 'border-rose-500/40 bg-rose-500/15 text-rose-500';
                  }
                  return (
                    <button
                      key={qItem.id}
                      type="button"
                      onClick={() => {
                        setQuestionIndex(idx);
                        setSelectedOption(null);
                        setSubmittedAnswer(false);
                        setLastXpOutcome(null);
                      }}
                      className={`font-mono text-xs font-extrabold rounded-lg border px-2.5 py-1 cursor-pointer transition-all ${pillCls}`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Active MCQ Question Card */}
            {!currentQuestion ? (
              <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-8 text-center">
                <p className="text-base font-bold">
                  No questions in {selectedDifficulty} tier for this filter.
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Switch to "All Levels" or select another chapter above.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-indigo-500/15 text-indigo-500 px-3 py-1 text-xs font-extrabold">
                      {currentQuestion.subject} • {currentQuestion.chapter} •{' '}
                      {currentQuestion.difficulty}
                    </span>
                    {previousAttempt && (
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                          previousAttempt.correct
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-rose-500/15 text-rose-500'
                        }`}
                      >
                        {previousAttempt.correct ? 'Solved Correctly' : 'Previously Missed'}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    {randomMode
                      ? `Random Pool: ${activeQuestionPool.length} Qs`
                      : `Q${(questionIndex % activeQuestionPool.length) + 1} of ${activeQuestionPool.length}`}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold leading-relaxed">
                  {currentQuestion.question}
                </h3>

                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRight = idx === currentQuestion.correctIndex;
                    let cls =
                      'border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400';
                    if (submittedAnswer) {
                      if (isRight) {
                        cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-500';
                      } else if (isPicked && !isRight) {
                        cls = 'border-rose-500 bg-rose-500/15 text-rose-500';
                      }
                    } else if (isPicked) {
                      cls = 'border-indigo-500 bg-indigo-500/15 ring-2 ring-indigo-500/25';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={submittedAnswer}
                        onClick={() => setSelectedOption(idx)}
                        className={`w-full text-left rounded-2xl border px-4 py-3 text-base font-semibold transition-all cursor-pointer flex items-center justify-between ${cls}`}
                      >
                        <span>
                          <strong className="font-mono mr-2">
                            {String.fromCharCode(65 + idx)}.
                          </strong>
                          {opt}
                        </span>
                        {submittedAnswer && isRight && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submittedAnswer && (
                  <div
                    className={`rounded-2xl border p-4 space-y-1 ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-rose-500/40 bg-rose-500/10'
                    }`}
                  >
                    <div className="text-sm font-extrabold">
                      {selectedOption === currentQuestion.correctIndex
                        ? lastXpOutcome === 0
                          ? 'Correct! (Already solved earlier — +0 XP)'
                          : 'Correct! +2 XP awarded.'
                        : 'Incorrect! -1 XP deducted • Saved to Mistake Notebook. Review 1-line Concept Fix:'}
                    </div>
                    <p className="text-sm">{currentQuestion.explanation}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 justify-between items-center">
                  <button
                    type="button"
                    disabled={
                      randomMode
                        ? randomHistory.length === 0
                        : activeQuestionPool.length <= 1
                    }
                    onClick={() => {
                      if (randomMode) {
                        const prevId = randomHistory[randomHistory.length - 1];
                        if (prevId) {
                          setRandomHistory((prev) => prev.slice(0, -1));
                          setRandomQuestionId(prevId);
                        }
                      } else {
                        setQuestionIndex(
                          (i) =>
                            (i - 1 + activeQuestionPool.length) %
                            activeQuestionPool.length
                        );
                      }
                      setSelectedOption(null);
                      setSubmittedAnswer(false);
                      setLastXpOutcome(null);
                    }}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400 disabled:opacity-40 px-4 py-2.5 text-sm font-bold cursor-pointer"
                  >
                    ← Previous
                  </button>

                  <div className="flex flex-wrap gap-3">
                    {!submittedAnswer ? (
                      <button
                        type="button"
                        disabled={selectedOption === null}
                        onClick={handleSubmitPyqAnswer}
                        className="rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (randomMode) {
                            const nextPicked = pickRandomQuestionForTier(
                              selectedDifficulty,
                              currentQuestion?.id
                            );
                            if (currentQuestion?.id) {
                              setRandomHistory((prev) =>
                                [...prev, currentQuestion.id].slice(-20)
                              );
                            }
                            setRandomQuestionId(nextPicked?.id || null);
                          } else {
                            setQuestionIndex(
                              (i) => (i + 1) % activeQuestionPool.length
                            );
                          }
                          setSelectedOption(null);
                          setSubmittedAnswer(false);
                          setLastXpOutcome(null);
                        }}
                        className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                      >
                        {randomMode ? 'Next Random Question →' : 'Next Question →'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 3: AUTO MISTAKE NOTEBOOK (RETRY FOR +2 XP MASTERY)
      ================================================================= */}
      {subTab === 'mistakes' && (
        <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-rose-500" />
                Auto Mistake Notebook
              </h2>
              <p className="text-sm text-slate-500">
                Every wrong PYQ &amp; flagged Mock improvement lands here. Master via <strong>Retry Question</strong> to earn <strong>+2 XP</strong>!
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={mistakeSubjectFilter}
                onChange={(e) => setMistakeSubjectFilter(e.target.value)}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-sm font-bold"
              >
                <option value="All">All Subjects</option>
                {[...new Set([...subjects, ...(mistakes || []).map((m) => m.subject)])].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>

              <select
                value={mistakeStatusFilter}
                onChange={(e) => setMistakeStatusFilter(e.target.value)}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-sm font-bold"
              >
                <option value="unmastered">Needs Retry ({unmasteredCount})</option>
                <option value="mastered">Mastered</option>
                <option value="all">All Mistakes</option>
              </select>
            </div>
          </div>

          {filteredMistakes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-8 text-center space-y-2">
              <Sparkles className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-base font-bold">
                {mistakeStatusFilter === 'unmastered'
                  ? 'Zero unmastered errors here — clean slate!'
                  : 'No mistake entries recorded yet.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMistakes.map((m) => {
                const isRetrying = retryingMistakeId === m.id;
                return (
                  <div
                    key={m.id}
                    className={`rounded-2xl border p-5 space-y-3 ${
                      m.mastered
                        ? 'border-emerald-500/35 bg-emerald-500/10'
                        : 'border-rose-500/35 bg-[var(--ss-surface-2)]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-rose-500/15 text-rose-500 px-2.5 py-0.5 text-xs font-extrabold">
                          {m.subject}
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          {m.chapter}
                        </span>
                      </div>

                      {m.mastered ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-500 px-3 py-1 text-xs font-extrabold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                        </span>
                      ) : (
                        <span className="rounded-full bg-rose-500/20 text-rose-500 px-3 py-1 text-xs font-extrabold">
                          Needs Review
                        </span>
                      )}
                    </div>

                    <p className="text-base font-extrabold">{m.question}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                      <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3">
                        <span className="text-xs font-bold text-rose-500 block">
                          Your Answer
                        </span>
                        <strong>{m.userAnswerText}</strong>
                      </div>
                      <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3">
                        <span className="text-xs font-bold text-emerald-500 block">
                          Correct Answer
                        </span>
                        <strong>{m.correctAnswerText}</strong>
                      </div>
                    </div>

                    {m.conceptFix && (
                      <div className="rounded-xl bg-[var(--ss-surface)] border border-[var(--ss-border)] p-3 text-sm">
                        <strong className="text-indigo-500">1-Line Concept Fix:</strong>{' '}
                        {m.conceptFix}
                      </div>
                    )}

                    {/* Retry MCQ Flow for PYQ mistakes */}
                    {!m.mastered && Array.isArray(m.options) && m.options.length > 0 && (
                      <div className="pt-1">
                        {!isRetrying ? (
                          <button
                            type="button"
                            onClick={() => {
                              setRetryingMistakeId(m.id);
                              setRetryChoice(null);
                              setRetryResult('');
                            }}
                            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-sm font-bold cursor-pointer"
                          >
                            <RotateCw className="w-4 h-4" /> Retry Question (+2 XP Mastery)
                          </button>
                        ) : (
                          <div className="rounded-2xl border border-indigo-500/40 bg-[var(--ss-surface)] p-4 space-y-3">
                            <div className="space-y-2">
                              {m.options.map((opt, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setRetryChoice(idx);
                                    setRetryResult('');
                                  }}
                                  className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm font-semibold cursor-pointer ${
                                    retryChoice === idx
                                      ? 'border-indigo-500 bg-indigo-500/15'
                                      : 'border-[var(--ss-border)]'
                                  }`}
                                >
                                  <strong className="font-mono mr-2">
                                    {String.fromCharCode(65 + idx)}.
                                  </strong>
                                  {opt}
                                </button>
                              ))}
                            </div>

                            {retryResult === 'wrong' && (
                              <p className="text-xs font-bold text-rose-500">
                                Not quite! Review the 1-line Concept Fix above and try again.
                              </p>
                            )}

                            <div className="flex gap-2">
                              <button
                                type="button"
                                disabled={retryChoice === null}
                                onClick={() => handleCheckMistakeRetry(m)}
                                className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold cursor-pointer disabled:opacity-40"
                              >
                                Verify Mastery (+2 XP)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setRetryingMistakeId(null);
                                  setRetryChoice(null);
                                  setRetryResult('');
                                }}
                                className="rounded-xl border border-[var(--ss-border)] px-3.5 py-2 text-xs font-bold cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Mock Reflection Mark Mastered button */}
                    {!m.mastered && (!m.options || m.options.length === 0) && (
                      <button
                        type="button"
                        onClick={() => onRetryMistakeSuccess(m.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        <Check className="w-4 h-4" /> Mark Concept Mastered (+2 XP)
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* =================================================================
          SCHEDULE MODAL ("PLAN AT THAT DAY" WITH START/END TIME GUARD)
      ================================================================= */}
      {planningChapter && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmPlanModal}
            className="w-full max-w-md rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
                  Schedule onto 24h Calendar
                </span>
                <h3 className="font-display text-xl font-extrabold mt-0.5">
                  {planningChapter.chapter}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPlanningChapter(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                aria-label="Close schedule modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label htmlFor="syl-plan-date" className="block text-sm font-bold mb-1">
                Target Date
              </label>
              <input
                id="syl-plan-date"
                type="date"
                min={todayStr}
                value={planDate}
                onChange={(e) => {
                  setPlanDate(e.target.value);
                  setPlanTimeError('');
                }}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="syl-plan-start" className="block text-sm font-bold mb-1">
                  Start Time
                </label>
                <input
                  id="syl-plan-start"
                  type="time"
                  value={planStart}
                  onChange={(e) => {
                    setPlanStart(e.target.value);
                    setPlanTimeError('');
                  }}
                  className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-base"
                />
              </div>
              <div>
                <label htmlFor="syl-plan-end" className="block text-sm font-bold mb-1">
                  End Time
                </label>
                <input
                  id="syl-plan-end"
                  type="time"
                  value={planEnd}
                  onChange={(e) => {
                    setPlanEnd(e.target.value);
                    setPlanTimeError('');
                  }}
                  className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-base"
                />
              </div>
            </div>

            {planTimeError && (
              <p className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {planTimeError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPlanningChapter(null)}
                className="rounded-xl border border-[var(--ss-border)] px-4 py-2.5 text-sm font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                Schedule Block
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
