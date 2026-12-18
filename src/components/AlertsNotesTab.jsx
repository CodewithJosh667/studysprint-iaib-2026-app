import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BellOff,
  BookMarked,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  PenLine,
  Play,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { formatDisplayDate, getTodayStr } from '../utils/dateUtils';
import CuriousMascot from './CuriousMascot';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'critical', label: 'Critical' },
  { id: 'pace', label: 'Pace' },
  { id: 'mistakes', label: 'Mistakes' },
];

export default function AlertsNotesTab({
  smartAlerts,
  weeklyStats,
  notificationsEnabled,
  onToggleNotifications,
  onQuickLogSubject,
  onStartRescueSprint,
  onRescheduleTask,
  onOpenMistakeNotebook,
  onUpdateWeeklyGoal,
}) {
  const todayStr = getTodayStr();
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedIds, setExpandedIds] = useState({});
  const [rescheduleDates, setRescheduleDates] = useState({});
  const [editingGoalId, setEditingGoalId] = useState(null);
  const [goalDraft, setGoalDraft] = useState(String(weeklyStats?.goalHours || 14));
  const [goalError, setGoalError] = useState('');

  const allAlerts = smartAlerts?.allAlerts || [];
  const totalCount = smartAlerts?.totalCount || 0;
  const criticalCount = smartAlerts?.criticalCount || 0;
  const paceCount = smartAlerts?.paceCount || 0;
  const mistakesCount = smartAlerts?.mistakesCount || 0;

  const filteredAlerts = useMemo(() => {
    if (activeFilter === 'all') return allAlerts;
    return allAlerts.filter((a) => (a.categories || []).includes(activeFilter));
  }, [allAlerts, activeFilter]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Alert Health Score (100% = All Clear, drops proportionally with active critical/pace alerts)
  const healthPct = useMemo(() => {
    if (totalCount === 0) return 100;
    const penalty = criticalCount * 28 + paceCount * 14 + mistakesCount * 12;
    return Math.max(12, 100 - penalty);
  }, [totalCount, criticalCount, paceCount, mistakesCount]);

  const handleSaveInlineGoal = (e) => {
    e.preventDefault();
    const num = Number(goalDraft);
    if (!goalDraft.trim() || Number.isNaN(num) || num < 0.5 || num > 168) {
      setGoalError(
        'You are giving invalid input: Weekly goal must be between 0.5 and 168 hours.'
      );
      return;
    }
    setGoalError('');
    onUpdateWeeklyGoal?.(Math.round(num * 10) / 10);
    setEditingGoalId(null);
  };

  const getAccentClasses = (alert) => {
    if (alert.isCritical) {
      return {
        borderLeft: 'border-l-4 border-l-rose-500',
        pill: 'bg-rose-500/15 border-rose-500/25 text-rose-400',
        label: 'CRITICAL',
      };
    }
    if (alert.isMistake && !alert.isPace) {
      return {
        borderLeft: 'border-l-4 border-l-cyan-500',
        pill: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-400',
        label: 'MISTAKES',
      };
    }
    return {
      borderLeft: 'border-l-4 border-l-amber-500',
      pill: 'bg-amber-500/15 border-amber-500/25 text-amber-400',
      label: 'PACE',
    };
  };

  return (
    <div id="tour-alerts" className="space-y-6">
      {/* Header + Animated Alert Health Bar */}
      <section className="rounded-3xl ss-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <CuriousMascot
              mood={criticalCount > 0 ? 'angry' : 'idle'}
              size="md"
            />
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-rose-400">
                F6 • Precision Smart Alert Engine
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
                Interactive Alert Center
              </h1>
              <p className="text-sm sm:text-base text-slate-400 mt-1">
                {totalCount === 0
                  ? 'All systems on track — zero overdue lag, inactivity, or mistake spikes.'
                  : `${criticalCount} critical, ${paceCount} pace, and ${mistakesCount} mistake alert flag(s) sorted by urgency.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleNotifications}
            className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-bold cursor-pointer shrink-0 min-h-[46px] transition-all ${
              notificationsEnabled
                ? 'border-emerald-500/30 bg-emerald-500/12 text-emerald-400'
                : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400/30'
            }`}
          >
            {notificationsEnabled ? (
              <>
                <Bell className="w-4 h-4" /> Browser Alerts: ON
              </>
            ) : (
              <>
                <BellOff className="w-4 h-4" /> Enable Browser Alerts
              </>
            )}
          </button>
        </div>

        {/* Animated Alert Health Bar */}
        <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="uppercase tracking-wider text-slate-400">
              Study System Health
            </span>
            <span
              className={
                totalCount === 0
                  ? 'text-emerald-400'
                  : criticalCount > 0
                  ? 'text-rose-400'
                  : 'text-amber-400'
              }
            >
              {totalCount === 0
                ? 'All Clear! (100%)'
                : `Needs Action (${healthPct}%)`}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-800/30 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                totalCount === 0
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  : criticalCount > 0
                  ? 'bg-gradient-to-r from-rose-500 to-amber-500'
                  : 'bg-gradient-to-r from-amber-500 to-emerald-400'
              }`}
              style={{ width: `${healthPct}%` }}
            />
          </div>
        </div>

        {/* Interactive Filter Tabs with Live Counts */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? totalCount
                : tab.id === 'critical'
                ? criticalCount
                : tab.id === 'pace'
                ? paceCount
                : mistakesCount;
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-indigo-600 text-white shadow'
                    : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400/35'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-xs px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-white/20 text-white' : 'bg-black/20 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Alert Cards List */}
      {filteredAlerts.length === 0 ? (
        <section className="rounded-3xl ss-card border-l-4 border-l-emerald-500 p-6 flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-extrabold text-emerald-400">
              All Clear in “{FILTER_TABS.find((t) => t.id === activeFilter)?.label}”!
            </h2>
            <p className="text-sm text-slate-400">
              {totalCount === 0
                ? 'Zero critical gaps, zero inactivity warnings, and zero unmastered mistake spikes.'
                : 'Switch filter tabs above to view other active items.'}
            </p>
          </div>
        </section>
      ) : (
        <div className="space-y-4">
          {filteredAlerts.map((alert) => {
            const accent = getAccentClasses(alert);
            const isExpanded = Boolean(expandedIds[alert.id]);
            const newDateVal = rescheduleDates[alert.taskId] || todayStr;

            return (
              <article
                key={alert.id}
                onClick={() => toggleExpand(alert.id)}
                className={`rounded-3xl ss-card ${accent.borderLeft} p-5 space-y-3.5 cursor-pointer hover:border-indigo-400/35 transition-all`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-extrabold ${accent.pill}`}
                      >
                        {accent.label}
                      </span>
                      {(alert.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-2.5 py-0.5 text-xs font-bold text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      {alert.headline}
                    </h3>

                    {/* Transparent Monospace Math Receipt */}
                    <p className="font-mono text-xs text-slate-400 break-words">
                      {alert.mathReceipt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(alert.id);
                    }}
                    aria-label={isExpanded ? 'Collapse alert details' : 'Expand alert details'}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-1.5 text-xs font-bold text-slate-300 shrink-0 self-start"
                  >
                    {isExpanded ? (
                      <>
                        Details <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Math Breakdown <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Expandable Full Math Breakdown + Recommended Fix */}
                {isExpanded && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/70 p-4 space-y-2 text-sm cursor-default"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-400">
                      Diagnostic Breakdown
                    </div>
                    <ul className="space-y-1 text-slate-300 list-disc pl-5">
                      {(alert.breakdown || []).map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                    <p className="text-xs font-bold text-emerald-400 pt-1">
                      Recommended Fix: {alert.recommendation}
                    </p>
                  </div>
                )}

                {/* 1-Click Action Row */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex flex-wrap items-center gap-2 pt-1 cursor-default"
                >
                  {alert.actions?.canLog && (
                    <button
                      type="button"
                      onClick={() => onQuickLogSubject(alert.subject)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer min-h-[38px]"
                    >
                      <PenLine className="w-3.5 h-3.5" /> Log {alert.subject} Now
                    </button>
                  )}

                  {alert.actions?.canRescueSprint && (
                    <button
                      type="button"
                      onClick={() =>
                        onStartRescueSprint(
                          alert.subject === 'Weekly Goal' ? 'Physics' : alert.subject,
                          `${alert.subject} 15m Rescue Sprint`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer min-h-[38px]"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" /> Start 15m Rescue Sprint
                    </button>
                  )}

                  {alert.actions?.canRetryMistakes && (
                    <button
                      type="button"
                      onClick={onOpenMistakeNotebook}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 text-xs font-extrabold cursor-pointer min-h-[38px]"
                    >
                      <BookMarked className="w-3.5 h-3.5" /> Retry Mistakes
                    </button>
                  )}

                  {alert.actions?.canReschedule && (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="date"
                        min={todayStr}
                        value={newDateVal}
                        onChange={(e) =>
                          setRescheduleDates((d) => ({
                            ...d,
                            [alert.taskId]: e.target.value,
                          }))
                        }
                        className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-1.5 text-xs font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => onRescheduleTask(alert.taskId, newDateVal)}
                        className="inline-flex items-center gap-1 rounded-xl bg-amber-500 text-slate-950 px-3.5 py-2 text-xs font-extrabold cursor-pointer min-h-[38px]"
                      >
                        <CalendarClock className="w-3.5 h-3.5" /> Reschedule
                      </button>
                    </div>
                  )}

                  {alert.actions?.canAdjustGoal && (
                    <button
                      type="button"
                      onClick={() => {
                        setGoalDraft(String(weeklyStats?.goalHours || 14));
                        setGoalError('');
                        setEditingGoalId(
                          editingGoalId === alert.id ? null : alert.id
                        );
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400/35 px-4 py-2 text-xs font-bold cursor-pointer min-h-[38px]"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" /> Adjust Weekly Goal
                    </button>
                  )}
                </div>

                {editingGoalId === alert.id && (
                  <form
                    onSubmit={handleSaveInlineGoal}
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-3.5 space-y-2 cursor-default"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="text-xs font-bold">
                        New Weekly Target (0.5–168h):
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={goalDraft}
                        onChange={(e) => {
                          setGoalDraft(e.target.value);
                          setGoalError('');
                        }}
                        className="w-24 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-1.5 font-mono text-sm font-bold"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-emerald-600 text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                      >
                        Save Goal
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingGoalId(null)}
                        className="rounded-xl border border-[var(--ss-border)] px-3 py-1.5 text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                    {goalError && (
                      <p className="text-xs font-bold text-rose-400">{goalError}</p>
                    )}
                  </form>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
