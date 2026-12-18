import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Dumbbell,
  FilePlus2,
  Play,
  RotateCcw,
  StopCircle,
} from 'lucide-react';
import { formatDisplayDate } from '../utils/dateUtils';
import StartCountdownOverlay from './StartCountdownOverlay';

const MOCK_SLOTS = [
  { mins: 60, label: '60m Mock Test', desc: 'Single-subject / sectional speed drill (+20 XP)' },
  { mins: 180, label: '180m Full Mock', desc: 'Full-length exam stamina test (+20 XP)' },
];

function validateMockMarks({ marksObtained, totalMarks, allowNegative }) {
  const errors = {};
  const totalRaw = String(totalMarks ?? '').trim();
  const obtRaw = String(marksObtained ?? '').trim();

  let totalNum = NaN;
  if (!totalRaw) {
    errors.totalMarks = 'Total marks is required (1–1000).';
  } else {
    totalNum = Number(totalRaw);
    if (Number.isNaN(totalNum) || totalNum <= 0 || totalNum > 1000) {
      errors.totalMarks =
        'You are giving invalid input: Total marks must be greater than 0 and at most 1000.';
    }
  }

  if (!obtRaw) {
    errors.marksObtained = 'Marks obtained is required.';
  } else {
    const obtNum = Number(obtRaw);
    if (Number.isNaN(obtNum)) {
      errors.marksObtained = 'You are giving invalid input: Enter a valid numeric score.';
    } else if (!Number.isNaN(totalNum) && totalNum > 0 && obtNum > totalNum) {
      errors.marksObtained = `You are giving invalid input: Marks obtained cannot exceed total marks (${totalNum}).`;
    } else if (!allowNegative && obtNum < 0) {
      errors.marksObtained =
        'You are giving invalid input: Negative marks require Negative Marking toggle enabled.';
    } else if (allowNegative && !Number.isNaN(totalNum) && obtNum < -(totalNum * 0.25)) {
      errors.marksObtained = `You are giving invalid input: Marks cannot be below -25% of total (-${
        Math.round(totalNum * 2.5) / 10
      }).`;
    }
  }

  return errors;
}

export default function MockArenaTab({
  subjects,
  mockResults,
  pyqs = [],
  solvedPyqs = {},
  onRecordPyqAttempt,
  onTriggerCelebration,
  onCompleteMock,
  onLogMockToStudyLog,
}) {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0] || 'Physics');
  const [mockTitle, setMockTitle] = useState('');
  const [durationMins, setDurationMins] = useState(60);

  // Simulator States: 'idle' | 'countdown' | 'running' | 'post_form'
  const [stage, setStage] = useState('idle');
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);

  // Chapter-Wise MCQ Practice Mock State
  const [chapterSubject, setChapterSubject] = useState(subjects[0] || 'Physics');
  const [chapterName, setChapterName] = useState('');
  const [quizStage, setQuizStage] = useState('setup'); // 'setup' | 'active' | 'summary'
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({}); // { [qId]: { picked, isCorrect } }
  const [quizPicked, setQuizPicked] = useState(null);
  const [quizElapsedSec, setQuizElapsedSec] = useState(0);

  // Post-Mock Marks Form
  const [totalMarks, setTotalMarks] = useState('300');
  const [marksObtained, setMarksObtained] = useState('');
  const [allowNegative, setAllowNegative] = useState(false);
  const [improvementNote, setImprovementNote] = useState('');
  const [saveToMistake, setSaveToMistake] = useState(true);
  const [marksErrors, setMarksErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    if (subjects.length > 0 && !subjects.includes(selectedSubject)) {
      setSelectedSubject(subjects[0]);
    }
    if (subjects.length > 0 && !subjects.includes(chapterSubject)) {
      setChapterSubject(subjects[0]);
      setQuizStage('setup');
      setQuizAnswers({});
      setQuizIdx(0);
      setQuizPicked(null);
    }
  }, [subjects, selectedSubject, chapterSubject]);

  const chapterOptions = useMemo(() => {
    const counts = {};
    (pyqs || [])
      .filter((q) => q.subject === chapterSubject)
      .forEach((q) => {
        counts[q.chapter] = (counts[q.chapter] || 0) + 1;
      });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [pyqs, chapterSubject]);

  useEffect(() => {
    if (chapterOptions.length === 0) {
      setChapterName('');
    } else if (!chapterOptions.some((c) => c.name === chapterName)) {
      setChapterName(chapterOptions[0].name);
      setQuizStage('setup');
      setQuizAnswers({});
      setQuizIdx(0);
      setQuizPicked(null);
    }
  }, [chapterOptions, chapterName]);

  const chapterQuestions = useMemo(
    () =>
      (pyqs || []).filter(
        (q) => q.subject === chapterSubject && q.chapter === chapterName
      ),
    [pyqs, chapterSubject, chapterName]
  );

  useEffect(() => {
    if (quizStage !== 'active') return undefined;
    const timer = setInterval(() => {
      setQuizElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [quizStage]);

  const handleStartChapterQuiz = () => {
    if (chapterQuestions.length === 0) return;
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizAnswers({});
    setQuizElapsedSec(0);
    setQuizStage('active');
  };

  const handleLockChapterQuestion = () => {
    const activeQ = chapterQuestions[quizIdx];
    if (!activeQ || quizPicked === null) return;
    const isCorrect = quizPicked === activeQ.correctIndex;
    const alreadyRight = Boolean(solvedPyqs?.[activeQ.id]?.correct);
    const xpDelta = isCorrect ? (alreadyRight ? 0 : 2) : -1;
    setQuizAnswers((prev) => ({
      ...prev,
      [activeQ.id]: { picked: quizPicked, isCorrect, xpDelta },
    }));
    onRecordPyqAttempt?.(activeQ, quizPicked, isCorrect);
  };

  // Countdown tick while running mock
  useEffect(() => {
    if (stage !== 'running') return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          try {
            if (document.fullscreenElement && document.exitFullscreen) {
              document.exitFullscreen().catch?.(() => {});
            }
          } catch {
            // ignore
          }
          setStage('post_form');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [stage]);

  const handleStartMock = () => {
    try {
      const res = document.documentElement.requestFullscreen?.();
      res?.catch?.(() => {});
    } catch {
      // safe fallback
    }
    setSecondsLeft(durationMins * 60);
    setStage('countdown');
  };

  const handleFinishMockNow = () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch?.(() => {});
      }
    } catch {
      // ignore
    }
    setStage('post_form');
    setMarksErrors({});
    setSubmitAttempted(false);
  };

  const handleMarksFieldChange = (field, val) => {
    const nextState = {
      totalMarks,
      marksObtained,
      allowNegative,
      [field]: val,
    };
    if (field === 'totalMarks') setTotalMarks(val);
    if (field === 'marksObtained') setMarksObtained(val);
    if (field === 'allowNegative') setAllowNegative(val);

    const nextErr = validateMockMarks(nextState);
    if (submitAttempted || nextErr.marksObtained || nextErr.totalMarks) {
      setMarksErrors(nextErr);
    } else {
      setMarksErrors({});
    }
  };

  const handleSaveMockAttempt = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const errors = validateMockMarks({ totalMarks, marksObtained, allowNegative });
    setMarksErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onCompleteMock({
      subject: selectedSubject,
      title: mockTitle.trim() || `${selectedSubject} ${durationMins}m Mock`,
      durationMins,
      marksObtained: Number(marksObtained),
      totalMarks: Number(totalMarks),
      improvementNote,
      saveToMistake,
    });

    setMockTitle('');
    setMarksObtained('');
    setImprovementNote('');
    setMarksErrors({});
    setSubmitAttempted(false);
    setStage('idle');
  };

  // =========================================================================
  // 1. SHARED LEFT-TO-CENTER COUNTDOWN OVERLAY
  // =========================================================================
  if (stage === 'countdown') {
    return (
      <StartCountdownOverlay
        isOpen
        label={selectedSubject}
        sublabel={`${durationMins}m Mock Arena`}
        onSparkle={() => onTriggerCelebration?.('mini')}
        onComplete={() => setStage('running')}
      />
    );
  }

  // =========================================================================
  // 2. DISTRACTION-FREE FULLSCREEN MOCK TIMER
  // =========================================================================
  if (stage === 'running') {
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = Math.floor((secondsLeft % 3600) / 60);
    const secs = secondsLeft % 60;
    const clock =
      hrs > 0
        ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
        : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    return (
      <div className="fixed inset-0 z-[105] flex flex-col items-center justify-between bg-[#060812] text-white p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-indigo-500/20 border border-indigo-400/40 px-4 py-1.5 text-sm font-bold text-indigo-200">
            {selectedSubject} • {mockTitle.trim() || `${durationMins}m Full Simulation`}
          </span>
        </div>

        <div className="text-center space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-widest text-indigo-300">
            Mock Timer Running
          </div>
          <div className="font-mono text-6xl sm:text-8xl font-extrabold tabular-nums tracking-tight">
            {clock}
          </div>
          <p className="text-base text-slate-300 max-w-md mx-auto">
            Stay steady — skip traps, lock easy marks first, and watch the clock.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button
            type="button"
            onClick={handleFinishMockNow}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 text-base font-extrabold cursor-pointer min-h-[48px]"
          >
            <CheckCircle2 className="w-5 h-5" /> Finish &amp; Enter Marks
          </button>
          <button
            type="button"
            onClick={() => {
              try {
                if (document.fullscreenElement && document.exitFullscreen) {
                  document.exitFullscreen().catch?.(() => {});
                }
              } catch {
                // ignore
              }
              setStage('idle');
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/50 bg-rose-500/15 text-rose-200 px-5 py-3.5 text-base font-bold cursor-pointer min-h-[48px]"
          >
            <StopCircle className="w-5 h-5" /> Abort Mock
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. POST-MOCK REFLECTION & STRICT MARKS FORM
  // =========================================================================
  if (stage === 'post_form') {
    return (
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 sm:p-8 shadow-xl max-w-2xl mx-auto space-y-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
            Mock Completed • Record Performance (+20 XP)
          </span>
          <h2 className="font-display text-2xl font-extrabold mt-1">
            {mockTitle.trim() || `${selectedSubject} (${durationMins}m Mock)`}
          </h2>
        </div>

        <form onSubmit={handleSaveMockAttempt} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="mock-marks-obt" className="block text-sm font-bold mb-1.5">
                Marks Obtained
              </label>
              <input
                id="mock-marks-obt"
                type="number"
                step="0.5"
                value={marksObtained}
                onChange={(e) => handleMarksFieldChange('marksObtained', e.target.value)}
                placeholder="e.g., 245"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-base font-mono bg-[var(--ss-surface-2)] ${
                  marksErrors.marksObtained ? 'border-rose-500' : 'border-[var(--ss-border)]'
                }`}
              />
              {marksErrors.marksObtained && (
                <p className="text-xs font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {marksErrors.marksObtained}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="mock-total-marks" className="block text-sm font-bold mb-1.5">
                Total Marks (1–1000)
              </label>
              <input
                id="mock-total-marks"
                type="number"
                step="1"
                value={totalMarks}
                onChange={(e) => handleMarksFieldChange('totalMarks', e.target.value)}
                placeholder="e.g., 300"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-base font-mono bg-[var(--ss-surface-2)] ${
                  marksErrors.totalMarks ? 'border-rose-500' : 'border-[var(--ss-border)]'
                }`}
              />
              {marksErrors.totalMarks && (
                <p className="text-xs font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {marksErrors.totalMarks}
                </p>
              )}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={allowNegative}
              onChange={(e) => handleMarksFieldChange('allowNegative', e.target.checked)}
            />
            Allow negative marks (down to -25% of total marks)
          </label>

          <div>
            <label htmlFor="mock-improve-note" className="block text-sm font-bold mb-1.5">
              What needs to be improved?
            </label>
            <textarea
              id="mock-improve-note"
              rows={3}
              value={improvementNote}
              onChange={(e) => setImprovementNote(e.target.value)}
              placeholder="e.g., Lost 16 marks on Electrostatics signs and ran short of time in Calculus."
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={saveToMistake}
              onChange={(e) => setSaveToMistake(e.target.checked)}
            />
            Also log improvement reflection to Mistake Notebook
          </label>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 px-5 text-base font-extrabold cursor-pointer min-h-[48px]"
            >
              Save Attempted Mock (+20 XP)
            </button>
            <button
              type="button"
              onClick={() => setStage('idle')}
              className="rounded-2xl border border-[var(--ss-border)] px-5 py-3.5 text-sm font-bold cursor-pointer"
            >
              Discard
            </button>
          </div>
        </form>
      </section>
    );
  }

  // =========================================================================
  // 4. IDLE MOCK LAUNCHER + ATTEMPTED MOCKS LIST
  // =========================================================================
  return (
    <div id="tour-mocks" className="space-y-6">
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
            Distraction-Free Fullscreen Exam Hall
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
            Live Mock Test Arena
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1">
            Choose 60-minute sectional or 180-minute full paper simulation. Completing &amp; logging scores earns <strong>+20 XP</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="mock-subject" className="block text-sm font-bold mb-1.5">
              Subject / Paper Focus
            </label>
            <select
              id="mock-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-semibold"
            >
              <option value="Full Syllabus">Full Syllabus Mixed</option>
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mock-title" className="block text-sm font-bold mb-1.5">
              Mock Test Title
            </label>
            <input
              id="mock-title"
              type="text"
              value={mockTitle}
              onChange={(e) => setMockTitle(e.target.value)}
              placeholder="e.g., JEE Main Full Mock #4"
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
            />
          </div>
        </div>

        {/* Duration Options — STRICTLY 60m & 180m ONLY */}
        <div>
          <span className="block text-sm font-bold mb-2">Select Exam Duration</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MOCK_SLOTS.map((slot) => {
              const active = durationMins === slot.mins;
              return (
                <button
                  key={slot.mins}
                  type="button"
                  onClick={() => setDurationMins(slot.mins)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-indigo-500 bg-indigo-600/15 ring-2 ring-indigo-500/30'
                      : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold">{slot.label}</span>
                    <span className="font-mono text-xs font-extrabold rounded-lg bg-amber-500/15 text-amber-500 px-2.5 py-1">
                      +20 XP
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {slot.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleStartMock}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 px-6 text-base font-extrabold shadow-lg cursor-pointer min-h-[50px]"
          >
            <Play className="w-5 h-5 fill-current" />
            Start Mock Test ({durationMins}m)
          </button>

          <button
            type="button"
            onClick={handleFinishMockNow}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400 px-5 py-3.5 text-sm font-bold cursor-pointer min-h-[50px]"
          >
            <FilePlus2 className="w-4 h-4 text-indigo-500" />
            Log Offline Paper Score
          </button>
        </div>
      </section>

      {/* Chapter-Wise Question Practice Mock (Class & Stream Specific) */}
      <section
        id="chapter-practice-mock"
        className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5">
              <Dumbbell className="w-3.5 h-3.5" />
              Chapter Mock Drill ({chapterSubject})
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold mt-0.5">
              Practice Chapter Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Select any subject &amp; chapter from your class bank to attempt a timed chapter MCQ set.
            </p>
          </div>
          {quizStage !== 'setup' && (
            <span className="font-mono text-sm font-extrabold rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 px-3 py-1.5 self-start sm:self-center">
              {String(Math.floor(quizElapsedSec / 60)).padStart(2, '0')}:
              {String(quizElapsedSec % 60).padStart(2, '0')}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="chapter-mock-subject" className="block text-sm font-bold mb-1.5">
              Subject
            </label>
            <select
              id="chapter-mock-subject"
              value={chapterSubject}
              onChange={(e) => {
                setChapterSubject(e.target.value);
                setQuizStage('setup');
                setQuizAnswers({});
                setQuizIdx(0);
                setQuizPicked(null);
              }}
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-semibold"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="chapter-mock-chapter" className="block text-sm font-bold mb-1.5">
              Chapter ({chapterOptions.length} chapters)
            </label>
            <select
              id="chapter-mock-chapter"
              value={chapterName}
              onChange={(e) => {
                setChapterName(e.target.value);
                setQuizStage('setup');
                setQuizAnswers({});
                setQuizIdx(0);
                setQuizPicked(null);
              }}
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-semibold"
            >
              {chapterOptions.length === 0 ? (
                <option value="">No chapters loaded for this subject</option>
              ) : (
                chapterOptions.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.count} Qs)
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {quizStage === 'setup' && (
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                <span>{chapterName || chapterSubject}</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {chapterQuestions.length} verified question
                {chapterQuestions.length === 1 ? '' : 's'} ready •{' '}
                {
                  chapterQuestions.filter((q) => solvedPyqs?.[q.id]?.correct)
                    .length
                }{' '}
                previously mastered • Wrong items auto-log to Mistake Notebook
              </p>
            </div>
            <button
              type="button"
              disabled={chapterQuestions.length === 0}
              onClick={handleStartChapterQuiz}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white px-5 py-3 text-sm font-extrabold shadow cursor-pointer shrink-0"
            >
              <Play className="w-4 h-4 fill-current" />
              Start Chapter Practice ({chapterQuestions.length} Qs)
            </button>
          </div>
        )}

        {quizStage === 'active' && chapterQuestions[quizIdx] && (
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/50 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg bg-emerald-500/15 text-emerald-500 px-3 py-1 text-xs font-extrabold">
                {chapterQuestions[quizIdx].chapter} •{' '}
                {chapterQuestions[quizIdx].difficulty}
              </span>
              <span className="font-mono text-xs font-bold text-slate-500">
                Question {quizIdx + 1} of {chapterQuestions.length}
              </span>
            </div>

            {chapterQuestions.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                {chapterQuestions.map((q, idx) => {
                  const ans = quizAnswers[q.id];
                  const active = idx === quizIdx;
                  let cls =
                    'border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400';
                  if (active) cls = 'border-indigo-500 bg-indigo-600 text-white';
                  else if (ans?.isCorrect)
                    cls = 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500';
                  else if (ans && !ans.isCorrect)
                    cls = 'border-rose-500/40 bg-rose-500/15 text-rose-500';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setQuizIdx(idx);
                        setQuizPicked(quizAnswers[q.id]?.picked ?? null);
                      }}
                      className={`font-mono text-xs font-extrabold rounded-lg border px-2.5 py-1 cursor-pointer ${cls}`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            <h3 className="text-lg font-extrabold leading-relaxed">
              {chapterQuestions[quizIdx].question}
            </h3>

            {(() => {
              const activeQ = chapterQuestions[quizIdx];
              const locked = quizAnswers[activeQ.id];
              const displayedPicked = locked ? locked.picked : quizPicked;

              return (
                <>
                  <div className="space-y-2.5">
                    {activeQ.options.map((opt, idx) => {
                      const isPicked = displayedPicked === idx;
                      const isRight = idx === activeQ.correctIndex;
                      let cls =
                        'border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400';
                      if (locked) {
                        if (isRight) {
                          cls =
                            'border-emerald-500 bg-emerald-500/15 text-emerald-500';
                        } else if (isPicked && !isRight) {
                          cls = 'border-rose-500 bg-rose-500/15 text-rose-500';
                        }
                      } else if (isPicked) {
                        cls =
                          'border-indigo-500 bg-indigo-500/15 ring-2 ring-indigo-500/25';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={Boolean(locked)}
                          onClick={() => setQuizPicked(idx)}
                          className={`w-full text-left rounded-2xl border px-4 py-3 text-base font-semibold transition-all cursor-pointer flex items-center justify-between ${cls}`}
                        >
                          <span>
                            <strong className="font-mono mr-2">
                              {String.fromCharCode(65 + idx)}.
                            </strong>
                            {opt}
                          </span>
                          {locked && isRight && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {locked && (
                    <div
                      className={`rounded-2xl border p-4 space-y-1 ${
                        locked.isCorrect
                          ? 'border-emerald-500/40 bg-emerald-500/10'
                          : 'border-rose-500/40 bg-rose-500/10'
                      }`}
                    >
                      <div className="text-sm font-extrabold">
                        {locked.isCorrect
                          ? locked.xpDelta === 0
                            ? 'Correct! (Already solved earlier — +0 XP)'
                            : 'Correct! +2 XP awarded.'
                          : 'Incorrect! -1 XP deducted • Added to Mistake Notebook:'}
                      </div>
                      <p className="text-sm">{activeQ.explanation}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={quizIdx === 0}
                      onClick={() => {
                        const prevIdx = Math.max(0, quizIdx - 1);
                        setQuizIdx(prevIdx);
                        setQuizPicked(
                          quizAnswers[chapterQuestions[prevIdx].id]?.picked ?? null
                        );
                      }}
                      className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] disabled:opacity-40 px-4 py-2 text-sm font-bold cursor-pointer"
                    >
                      ← Previous
                    </button>

                    <div className="flex flex-wrap gap-2">
                      {!locked ? (
                        <button
                          type="button"
                          disabled={quizPicked === null}
                          onClick={handleLockChapterQuestion}
                          className="rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                        >
                          Submit Answer
                        </button>
                      ) : quizIdx < chapterQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            const nextIdx = quizIdx + 1;
                            setQuizIdx(nextIdx);
                            setQuizPicked(
                              quizAnswers[chapterQuestions[nextIdx].id]?.picked ??
                                null
                            );
                          }}
                          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                        >
                          Next Question →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQuizStage('summary')}
                          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
                        >
                          Finish Chapter Practice
                        </button>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {quizStage === 'summary' && (
          <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                Chapter Practice Summary
              </div>
              <h3 className="font-display text-xl font-extrabold">
                {chapterName} ({chapterSubject})
              </h3>
              {(() => {
                const answeredList = Object.values(quizAnswers);
                const correctCount = answeredList.filter((a) => a.isCorrect).length;
                const totalQ = chapterQuestions.length;
                const pct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;
                return (
                  <p className="text-sm font-bold">
                    Scored {correctCount}/{totalQ} ({pct}%) in{' '}
                    {String(Math.floor(quizElapsedSec / 60)).padStart(2, '0')}:
                    {String(quizElapsedSec % 60).padStart(2, '0')} • Wrong items auto-saved to Mistake Notebook
                  </p>
                );
              })()}
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={handleStartChapterQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-sm font-extrabold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Chapter
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizStage('setup');
                  setQuizAnswers({});
                  setQuizIdx(0);
                  setQuizPicked(null);
                }}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-4 py-2.5 text-sm font-bold cursor-pointer"
              >
                Change Chapter
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Attempted Mocks History */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-emerald-500" />
            Attempted Mocks ({(mockResults || []).length})
          </h2>
        </div>

        {!mockResults || mockResults.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-8 text-center space-y-1.5">
            <p className="text-base font-bold">No attempted mock tests saved yet.</p>
            <p className="text-sm text-slate-500">
              Complete a 60m/180m mock or record an offline paper above to track progress.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {mockResults.map((m) => {
              const dur = m.durationMins || m.minutes || 60;
              const obt =
                typeof m.marksObtained === 'number'
                  ? m.marksObtained
                  : Number(String(m.scoreText || '').split('/')[0] || 0);
              const tot =
                typeof m.totalMarks === 'number'
                  ? m.totalMarks
                  : Number(String(m.scoreText || '').split('/')[1] || 100);
              const pct = tot > 0 ? Math.round((obt / tot) * 100) : 0;
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-500/15 text-indigo-500 px-2.5 py-0.5 text-xs font-extrabold">
                        {m.subject}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {dur}m
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {formatDisplayDate(m.date)}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold">{m.title}</h3>
                    {m.improvementNote && (
                      <p className="text-sm text-slate-500 dark:text-slate-300">
                        <strong>Fix:</strong> {m.improvementNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 text-center">
                      <div className="font-mono text-lg font-extrabold text-emerald-500">
                        {obt}/{tot}
                      </div>
                      <div className="text-xs font-bold text-slate-500">{pct}%</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLogMockToStudyLog(m)}
                      className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400 px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      Log to F1
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
