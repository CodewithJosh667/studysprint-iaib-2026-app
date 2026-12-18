import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart2,
  CheckCircle2,
  Edit3,
  Flame,
  PenLine,
  PieChart as PieIcon,
  Play,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatMinutesAsHoursMins, getTodayStr } from '../utils/dateUtils';
import { formatTrackBadge } from '../data/examBank';
import AvatarCanvas from './AvatarCanvas';
import RingCalendarStrip from './RingCalendarStrip';

const CHART_COLORS = [
  '#6366F1',
  '#10B981',
  '#F59E0B',
  '#EC4899',
  '#06B6D4',
  '#8B5CF6',
];

export default function DashboardTab({
  profile,
  studyLogs,
  weeklyStats,
  ringStrip,
  weakestAnalysis,
  streak,
  xp,
  level,
  earnedBadgesCount,
  streakMilestones,
  firstVisitDate,
  weekPlan,
  onUpdateWeeklyGoal,
  onQuickStartFocus,
  onLaunchChapterFocus,
  onNavigateTab,
}) {
  const todayStr = getTodayStr();
  const [chartType, setChartType] = useState('bar'); // 'bar' | 'doughnut'
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(String(weeklyStats?.goalHours || 14));
  const [goalError, setGoalError] = useState('');

  const todayMinutes = useMemo(
    () =>
      (studyLogs || [])
        .filter((l) => l.date === todayStr)
        .reduce((acc, l) => acc + Number(l.minutes || 0), 0),
    [studyLogs, todayStr]
  );

  const weakTargetSubject =
    weakestAnalysis?.topChapter?.subject ||
    weakestAnalysis?.lowestSubject?.subject ||
    '';

  const weakTodayMinutes = useMemo(() => {
    if (!weakTargetSubject) return 0;
    return (studyLogs || [])
      .filter((l) => l.date === todayStr && l.subject === weakTargetSubject)
      .reduce((acc, l) => acc + Number(l.minutes || 0), 0);
  }, [studyLogs, todayStr, weakTargetSubject]);

  const subjectChartData = weeklyStats?.subjectChartData || [];
  const totalHours7d =
    weekPlan?.studiedHours ?? weeklyStats?.totalHours7d ?? 0;
  const goalHours =
    weekPlan?.effectiveWeeklyTarget ?? weeklyStats?.goalHours ?? 12;
  const progressPct =
    weekPlan?.progressPct ?? weeklyStats?.progressPct ?? 0;

  const barGoalColor =
    progressPct >= 100
      ? 'from-emerald-500 to-teal-400'
      : progressPct >= 50
      ? 'from-indigo-600 to-violet-500'
      : 'from-rose-500 to-amber-500';

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const num = Number(goalDraft);
    if (!goalDraft.trim() || Number.isNaN(num) || num < 0.5 || num > 168) {
      setGoalError(
        'You are giving invalid input: Weekly goal must be between 0.5 and 168 hours.'
      );
      return;
    }
    setGoalError('');
    onUpdateWeeklyGoal(Math.round(num * 10) / 10);
    setEditingGoal(false);
  };

  const trackBadge = formatTrackBadge(profile?.examStream, profile?.studentClass);
  const subtitleTrack = `${profile?.studentClass || 'Class 11'} • ${trackBadge} (${profile?.board || 'CBSE'})`;

  return (
    <div id="tour-dashboard" className="space-y-6">
      {/* =================================================================
          1. GREETING HERO CARD (NO SLEEP / NO WEEKLY GAP BANNER HERE)
      ================================================================= */}
      <section className="rounded-3xl ss-card p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            title="Customize Avatar"
            className="group relative shrink-0 rounded-2xl cursor-pointer focus:outline-none"
          >
            <AvatarCanvas config={profile?.avatarConfig} size="lg" />
            <span className="absolute -bottom-1.5 -right-1.5 h-7 w-7 rounded-full bg-indigo-600 text-white border-2 border-[var(--ss-surface)] flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
              <Edit3 className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 border border-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-400">
                <Flame className="w-3.5 h-3.5" /> {streak} Day Streak
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/12 border border-indigo-500/25 px-3 py-1 font-mono text-xs font-extrabold text-indigo-400">
                <Zap className="w-3.5 h-3.5" /> Lv.{level} • {xp} XP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/20 px-3 py-1 text-xs font-extrabold text-emerald-400">
                <Award className="w-3.5 h-3.5" /> {earnedBadgesCount}/9 Badges
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              Hi, {profile?.name || 'Student'}
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
              {subtitleTrack} — Every focused sprint builds real exam mastery.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={onQuickStartFocus}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white px-5 py-3 text-base font-extrabold shadow-lg shadow-indigo-500/25 cursor-pointer min-h-[48px] transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Focus
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('log')}
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400/35 px-5 py-3 text-base font-bold cursor-pointer min-h-[48px] transition-all"
          >
            <PenLine className="w-4 h-4 text-indigo-400" />
            + Log Session
          </button>
        </div>
      </section>

      {/* Streak Milestone Timestamp Banner (6-Day / 7-Day Achieved) */}
      {(streakMilestones?.day_7 || streakMilestones?.day_6) && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5 text-sm font-extrabold text-emerald-500">
            <Sparkles className="w-5 h-5 shrink-0" />
            <span>
              {streakMilestones.day_7
                ? `7-Day Consistency Streak Milestone Achieved on ${streakMilestones.day_7}!`
                : `6-Day Consistency Streak Milestone Achieved on ${streakMilestones.day_6}!`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('achievements')}
            className="text-xs font-extrabold underline text-emerald-500 cursor-pointer"
          >
            View Badges →
          </button>
        </div>
      )}

      {/* =================================================================
          2. TOP MANDATORY IAIB METRIC STRIP (LAST 7 DAYS + EDITABLE GOAL + TODAY)
      ================================================================= */}
      <div data-tour="kpi-cards" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Today Studied */}
        <div className="rounded-3xl ss-card ss-card-hover p-5">
          <div className="text-sm font-bold text-slate-500">Studied Today</div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold mt-2 tabular-nums text-indigo-500">
            {formatMinutesAsHoursMins(todayMinutes)}
          </div>
          <p className="text-xs font-semibold text-slate-500 mt-1.5">
            Daily Target: {profile?.dailyTargetHours || 2}h
          </p>
        </div>

        {/* Weak-Topic Time Today */}
        <div className="rounded-3xl ss-card ss-card-hover p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-500">
              Weak-Topic Time Today
            </span>
            {weakTargetSubject && (
              <span className="rounded-lg bg-rose-500/15 text-rose-500 px-2.5 py-0.5 text-xs font-extrabold">
                {weakTargetSubject}
              </span>
            )}
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold mt-2 tabular-nums">
            {formatMinutesAsHoursMins(weakTodayMinutes)}
          </div>
          <p className="text-xs font-semibold text-slate-500 mt-1.5">
            {weakTargetSubject
              ? `Time invested today in ${weakTargetSubject}.`
              : 'Log a session to spotlight your weakest focus area.'}
          </p>
        </div>

        {/* IAIB F5 Mandatory: Total Last 7 Days + Editable Weekly Goal + Bar */}
        <div className="rounded-3xl ss-card ss-card-hover p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-sm font-bold text-slate-500">
              Last 7 Days Total
            </span>
            {!editingGoal && (
              <button
                type="button"
                onClick={() => {
                  setGoalDraft(String(goalHours));
                  setGoalError('');
                  setEditingGoal(true);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-2.5 py-1 text-xs font-bold hover:border-indigo-400 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Goal: {goalHours}h
              </button>
            )}
          </div>

          {weekPlan?.isProrated && (
            <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1.5 text-xs">
              <span className="font-extrabold text-indigo-400">
                Prorated ({weekPlan.signInDayName}–Sun • {weekPlan.activeWeekDays}d)
              </span>
              <span className="font-semibold text-slate-400">
                Full {weekPlan.fullWeeklyTarget}h/wk starts Monday
              </span>
            </div>
          )}

          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold tabular-nums text-emerald-500">
              {totalHours7d}h
              <span className="text-lg font-bold text-slate-400 ml-1">
                / {goalHours}h
              </span>
            </span>
            <span className="font-mono text-sm font-bold text-slate-500">
              {progressPct}%
            </span>
          </div>

          <div className="h-3 w-full rounded-full bg-[var(--ss-surface-2)] overflow-hidden border border-[var(--ss-border)]">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${barGoalColor} transition-all duration-500`}
              style={{ width: `${Math.min(100, progressPct)}%` }}
            />
          </div>

          {editingGoal && (
            <form onSubmit={handleSaveGoal} className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  value={goalDraft}
                  onChange={(e) => {
                    setGoalDraft(e.target.value);
                    setGoalError('');
                  }}
                  aria-label="Weekly goal hours"
                  className="w-24 rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-2.5 py-1.5 text-sm font-mono font-bold"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-emerald-600 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingGoal(false)}
                  className="rounded-lg border border-[var(--ss-border)] px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              {goalError && (
                <p className="text-xs font-bold text-rose-500">{goalError}</p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* =================================================================
          3. CIRCULAR PROGRESS RING CALENDAR (7-DAY VISUAL ACCOUNTABILITY)
      ================================================================= */}
      <RingCalendarStrip
        ringStrip={ringStrip}
        dailyTargetHours={profile?.dailyTargetHours || 2}
        firstVisitDate={firstVisitDate}
      />

      {/* =================================================================
          4. STUDY ANALYSIS CHART + 3-GATE WEAKEST CHAPTER ENGINE
      ================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Study Time Per Subject Recharts Chart (3 cols) */}
        <section className="lg:col-span-3 rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="font-display text-xl font-extrabold">
                Study Time per Subject (Last 7 Days)
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                Strict local-timezone 7-day rolling distribution
              </p>
            </div>
            <div className="flex gap-1.5 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-1">
              <button
                type="button"
                onClick={() => setChartType('bar')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  chartType === 'bar'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" /> Bar
              </button>
              <button
                type="button"
                onClick={() => setChartType('doughnut')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  chartType === 'doughnut'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500'
                }`}
              >
                <PieIcon className="w-3.5 h-3.5" /> Doughnut
              </button>
            </div>
          </div>

          {subjectChartData.length === 0 ? (
            <div className="h-60 rounded-2xl border border-dashed border-[var(--ss-border)] flex flex-col items-center justify-center text-center p-6 space-y-2">
              <Target className="w-8 h-8 text-indigo-400" />
              <p className="text-base font-bold">
                No study sessions recorded in the last 7 days.
              </p>
              <p className="text-sm text-slate-500">
                Complete a Focus Sprint or add an F1 Study Log to animate your chart!
              </p>
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart
                    data={subjectChartData}
                    margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                    <XAxis
                      dataKey="subject"
                      tick={{ fontSize: 12, fontWeight: 700, fill: '#94A3B8' }}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fontWeight: 600, fill: '#94A3B8' }}
                      unit="h"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0F172A',
                        borderColor: '#334155',
                        borderRadius: '14px',
                        color: '#F8FAFC',
                        fontSize: '13px',
                      }}
                      formatter={(val, _n, p) => [
                        `${val} hrs (${p?.payload?.minutes || 0}m)`,
                        'Studied',
                      ]}
                    />
                    <Bar dataKey="hours" radius={[10, 10, 0, 0]}>
                      {subjectChartData.map((entry, idx) => (
                        <Cell
                          key={entry.subject}
                          fill={entry.color || CHART_COLORS[idx % CHART_COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                ) : (
                  <PieChart>
                    <Pie
                      data={subjectChartData}
                      dataKey="hours"
                      nameKey="subject"
                      innerRadius={56}
                      outerRadius={92}
                      paddingAngle={4}
                    >
                      {subjectChartData.map((entry, idx) => (
                        <Cell
                          key={entry.subject}
                          fill={entry.color || CHART_COLORS[idx % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0F172A',
                        borderColor: '#334155',
                        borderRadius: '14px',
                        color: '#F8FAFC',
                        fontSize: '13px',
                      }}
                      formatter={(val, name) => [`${val} hrs`, name]}
                    />
                  </PieChart>
                )}
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Weakest Chapter & Subject Card (Single Source of Truth) */}
        <section className="lg:col-span-2 rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
                Weakest Chapter Engine
              </h2>
            </div>

            {weakestAnalysis?.isEmpty && (
              <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-6 text-center space-y-2">
                <p className="text-base font-bold">
                  Log a session or solve PYQs to run Weakest Chapter diagnostics.
                </p>
                <p className="text-xs text-slate-500">
                  Evaluates confidence, focus shortfall, and PYQ accuracy.
                </p>
              </div>
            )}

            {!weakestAnalysis?.isEmpty && weakestAnalysis?.topChapter && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-rose-600 text-white px-2.5 py-0.5 text-xs font-extrabold">
                      {weakestAnalysis.topChapter.subject}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-rose-500">
                      Weakness {weakestAnalysis.topChapter.weaknessScore}/100
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold leading-snug">
                    {weakestAnalysis.topChapter.chapter}
                  </h3>

                  <div className="h-2.5 w-full rounded-full bg-rose-950/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-600"
                      style={{
                        width: `${weakestAnalysis.topChapter.weaknessScore}%`,
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {weakestAnalysis.topChapter.reasons.map((r) => (
                      <span
                        key={r}
                        className="rounded-lg bg-[var(--ss-surface)] border border-rose-500/30 px-2.5 py-1 text-xs font-bold text-rose-500"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {(weakestAnalysis.runnerUps || []).length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Next Weak Spots
                    </span>
                    {weakestAnalysis.runnerUps.map((w) => (
                      <div
                        key={`${w.subject}-${w.chapter}`}
                        className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold"
                      >
                        <span className="truncate">
                          {w.subject}: {w.chapter}
                        </span>
                        <span className="font-mono text-rose-500 shrink-0">
                          {w.weaknessScore}/100
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchChapterFocus(
                        weakestAnalysis.topChapter.subject,
                        weakestAnalysis.topChapter.chapter
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 text-sm font-extrabold cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" /> Fix in Focus
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('pyq', 'practice')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-400/50 bg-indigo-500/15 text-indigo-500 px-4 py-2.5 text-sm font-bold cursor-pointer"
                  >
                    Practice PYQ
                  </button>
                </div>
              </div>
            )}

            {!weakestAnalysis?.isEmpty && !weakestAnalysis?.topChapter && (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-500 font-extrabold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  All Chapters On Track — No Critical Weak Spots!
                </div>
                {weakestAnalysis?.lowestSubject && (
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Lowest Recorded Confidence Subject:{' '}
                    <strong>
                      {weakestAnalysis.lowestSubject.subject} (
                      {weakestAnalysis.lowestSubject.avgConfidence}/5)
                    </strong>
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
