import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Database,
  Sparkles,
} from 'lucide-react';
import {
  BOARD_OPTIONS,
  CLASS_OPTIONS,
  DAILY_TARGET_OPTIONS,
  getTrackOptionsForClass,
  normalizeExamStreamForClass,
} from '../data/examBank';
import { getTodayStr } from '../utils/dateUtils';
import { getActiveWeekPlan } from '../utils/weekTarget';
import CuriousMascot from './CuriousMascot';

const TARGET_YEARS = ['2026', '2027', '2028', '2029'];

export default function OnboardingModal({
  isOpen,
  initialProfile,
  onComplete,
  onSkip,
  onLoadDemo,
}) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(initialProfile?.name || '');
  const [studentClass, setStudentClass] = useState(
    initialProfile?.studentClass || 'Class 11'
  );
  const [examStream, setExamStream] = useState(() =>
    normalizeExamStreamForClass(
      initialProfile?.studentClass || 'Class 11',
      initialProfile?.examStream || 'JEE'
    )
  );
  const [board, setBoard] = useState(initialProfile?.board || 'CBSE');
  const [targetYear, setTargetYear] = useState(
    initialProfile?.targetYear || '2027'
  );
  const [dailyTargetHours, setDailyTargetHours] = useState(
    String(initialProfile?.dailyTargetHours || 2)
  );
  const [stepError, setStepError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const initCls = initialProfile?.studentClass || 'Class 11';
    setStep(1);
    setName(initialProfile?.name || '');
    setStudentClass(initCls);
    setExamStream(
      normalizeExamStreamForClass(initCls, initialProfile?.examStream || 'JEE')
    );
    setBoard(initialProfile?.board || 'CBSE');
    setTargetYear(initialProfile?.targetYear || '2027');
    setDailyTargetHours(String(initialProfile?.dailyTargetHours || 4));
    setStepError('');
  }, [
    isOpen,
    initialProfile?.name,
    initialProfile?.studentClass,
    initialProfile?.examStream,
    initialProfile?.board,
    initialProfile?.targetYear,
    initialProfile?.dailyTargetHours,
  ]);

  if (!isOpen) return null;

  const trackOptions = getTrackOptionsForClass(studentClass);
  const isSingleTrackClass = trackOptions.length <= 1;

  const totalSteps = 4;

  const handleNext = () => {
    setStepError('');
    if (step === 1 && !name.trim()) {
      setStepError('Please type your name so Curious can personalize your planner.');
      return;
    }
    if (step < totalSteps) {
      setStep((s) => s + 1);
      return;
    }
    const hrs = Number(dailyTargetHours);
    if (!dailyTargetHours.trim() || Number.isNaN(hrs) || hrs < 0.5 || hrs > 16) {
      setStepError(
        'You are giving invalid input: Daily target must be between 0.5 and 16 hours.'
      );
      return;
    }
    const finalStream = normalizeExamStreamForClass(studentClass, examStream);
    onComplete({
      name: name.trim(),
      studentClass,
      examStream: finalStream,
      board,
      targetYear,
      dailyTargetHours: Math.round(hrs * 10) / 10,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[105] flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 sm:p-8 shadow-2xl space-y-6 my-auto">
        {/* Header Progress + Skip / Demo */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-mono text-xs font-extrabold text-indigo-500">
            STEP {step} OF {totalSteps}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLoadDemo}
              className="inline-flex items-center gap-1 rounded-xl border border-indigo-400/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-500 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" /> Load Demo
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="rounded-xl border border-[var(--ss-border)] px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-indigo-500 cursor-pointer"
            >
              Skip &amp; Explore
            </button>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-[var(--ss-surface-2)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        {/* Curious Intro */}
        <div className="flex items-center gap-4">
          <CuriousMascot mood="walking" size="md" />
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              Setup Engineer • Curious (+10 XP)
            </span>
            <h2 className="font-display text-2xl font-extrabold mt-0.5">
              {step === 1 && "Hi! I'm Curious. What is your name?"}
              {step === 2 && 'Which class are you studying in?'}
              {step === 3 &&
                (isSingleTrackClass
                  ? `Confirm your board & target year (${studentClass})`
                  : 'Choose your exam focus, board & target year')}
              {step === 4 && 'What is your daily target focus hours?'}
            </h2>
          </div>
        </div>

        {/* 1 Question Per Screen */}
        <div className="space-y-4">
          {step === 1 && (
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setStepError('');
              }}
              placeholder="Enter your first name (e.g., Aarav, Riya)"
              className="w-full rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-4 py-3.5 text-base font-semibold"
              autoFocus
            />
          )}

          {step === 2 && (
            <select
              aria-label="Select your class"
              value={studentClass}
              onChange={(e) => {
                const nextCls = e.target.value;
                setStudentClass(nextCls);
                setExamStream((cur) => normalizeExamStreamForClass(nextCls, cur));
              }}
              className="w-full rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-4 py-3.5 text-base font-bold"
            >
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          )}

          {step === 3 && (
            <div className="space-y-3">
              {isSingleTrackClass ? (
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-indigo-400">
                  Curriculum Locked for {studentClass}: {trackOptions[0]?.label}
                </div>
              ) : null}
              <div
                className={`grid grid-cols-1 ${
                  isSingleTrackClass ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                } gap-3`}
              >
                {!isSingleTrackClass && (
                  <div>
                    <label className="block text-xs font-bold mb-1 text-slate-500">
                      Exam Goal / Stream
                    </label>
                    <select
                      aria-label="Select exam goal or stream"
                      value={examStream}
                      onChange={(e) => setExamStream(e.target.value)}
                      className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
                    >
                      {trackOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold mb-1 text-slate-500">
                    Board
                  </label>
                  <select
                    aria-label="Select board"
                    value={board}
                    onChange={(e) => setBoard(e.target.value)}
                    className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
                  >
                    {BOARD_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1 text-slate-500">
                    Target Year
                  </label>
                  <select
                    aria-label="Select target year"
                    value={targetYear}
                    onChange={(e) => setTargetYear(e.target.value)}
                    className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
                  >
                    {TARGET_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {DAILY_TARGET_OPTIONS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => {
                      setDailyTargetHours(String(h));
                      setStepError('');
                    }}
                    className={`rounded-xl py-2.5 font-mono text-sm font-extrabold cursor-pointer ${
                      Number(dailyTargetHours) === h
                        ? 'bg-indigo-600 text-white shadow'
                        : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="ob-daily-custom"
                  className="text-sm font-bold text-slate-500 shrink-0"
                >
                  Custom (0.5–16h):
                </label>
                <input
                  id="ob-daily-custom"
                  type="number"
                  step="0.5"
                  value={dailyTargetHours}
                  onChange={(e) => {
                    setDailyTargetHours(e.target.value);
                    setStepError('');
                  }}
                  className="flex-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2 font-mono text-base font-bold"
                />
              </div>

              {(() => {
                const previewPlan = getActiveWeekPlan({
                  firstVisitDate: getTodayStr(),
                  dailyTargetHours: Number(dailyTargetHours) || 4,
                  manualWeeklyGoal: null,
                  sessions: [],
                });
                return (
                  <p className="text-xs font-semibold text-indigo-400">
                    {previewPlan.isProrated
                      ? `This week's prorated target (${previewPlan.signInDayName}–Sun, ${previewPlan.activeWeekDays}d): `
                      : 'Active weekly target: '}
                    <strong>{previewPlan.effectiveWeeklyTarget}h</strong>
                    {previewPlan.isProrated
                      ? ` • Full ${previewPlan.fullWeeklyTarget}h/wk starts next Monday.`
                      : ' • Starts clean at True Zero State!'}
                  </p>
                );
              })()}
            </div>
          )}

          {stepError && (
            <p className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {stepError}
            </p>
          )}
        </div>

        {/* Step Controls */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => {
              setStep((s) => Math.max(1, s - 1));
              setStepError('');
            }}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--ss-border)] px-4 py-3 text-sm font-bold disabled:opacity-35 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white px-6 py-3 text-base font-extrabold shadow-lg cursor-pointer min-h-[48px]"
          >
            {step < totalSteps ? (
              <>
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Enter Focus Zone</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
