import React from 'react';
import {
  diffDays,
  formatMinutesAsHoursMins,
  formatShortDate,
  getTodayStr,
} from '../utils/dateUtils';

export default function RingCalendarStrip({
  ringStrip = [],
  dailyTargetHours = 2,
  firstVisitDate,
}) {
  const todayStr = getTodayStr();
  const effectiveStart = firstVisitDate || todayStr;
  const activeDaysSinceStart = Math.max(
    1,
    Math.min(7, diffDays(effectiveStart, todayStr) + 1)
  );
  const radius = 21;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      data-tour="ring-calendar"
      className="rounded-3xl ss-card p-5 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-extrabold">
              7-Day Ring Accountability Strip
            </h2>
            <span className="rounded-full bg-indigo-500/12 border border-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-400">
              Active Since {formatShortDate(effectiveStart)} • Pace vs.{' '}
              {activeDaysSinceStart}d Target
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-400">
            Hover or tap any day ring to inspect hours vs. {dailyTargetHours}h daily target
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Active / Goal Hit
          </span>
          <span className="inline-flex items-center gap-1.5 text-rose-400">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Missed Past Day (0m)
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2.5 w-2.5 rounded-full border border-dashed border-slate-400" /> Pre-Start
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {(ringStrip || []).map((day) => {
          const isPreStart = Boolean(day.isPreStart);
          const isMissedZero = !isPreStart && Boolean(day.isMissed);
          const isActive = !isPreStart && day.minutes > 0;
          const displayPct = isMissedZero
            ? 100
            : isActive
            ? Math.max(14, day.pct)
            : 0;
          const strokeOffset =
            circumference * (1 - Math.min(100, displayPct) / 100);
          const strokeColor = isPreStart
            ? 'rgba(148, 163, 184, 0.22)'
            : isMissedZero
            ? 'rgba(244, 63, 94, 0.72)'
            : isActive
            ? '#10B981'
            : 'rgba(148, 163, 184, 0.25)';

          return (
            <div
              key={day.dateStr}
              tabIndex={0}
              className={`group relative flex flex-col items-center rounded-2xl border p-2 sm:p-3 transition-all ${
                isPreStart
                  ? 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/30 opacity-75'
                  : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/65 hover:border-indigo-400/35'
              }`}
            >
              <span className="text-xs font-extrabold uppercase text-slate-400">
                {day.weekday}
              </span>

              <div className="relative my-1.5 flex items-center justify-center">
                <svg width="52" height="52" viewBox="0 0 52 52">
                  <circle
                    cx="26"
                    cy="26"
                    r={radius}
                    fill="none"
                    stroke={
                      isPreStart
                        ? 'rgba(148, 163, 184, 0.22)'
                        : 'rgba(148, 163, 184, 0.25)'
                    }
                    strokeWidth="4.5"
                    strokeDasharray={isPreStart ? '4 4' : undefined}
                  />
                  {!isPreStart && (
                    <circle
                      cx="26"
                      cy="26"
                      r={radius}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                      transform="rotate(-90 26 26)"
                    />
                  )}
                </svg>
                <span className="absolute font-mono text-xs font-extrabold">
                  {day.dayNum}
                </span>
                {isMissedZero && (
                  <span
                    className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-rose-600 ring-2 ring-white dark:ring-[#111625]"
                    title="Missed day"
                  />
                )}
              </div>

              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-300">
                {isPreStart ? 'Pre-Start' : `${day.pct}%`}
              </span>

              {/* Hover Tooltip */}
              <div className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity absolute -top-12 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap rounded-xl bg-slate-950 text-white px-3 py-1.5 text-xs font-bold shadow-xl border border-slate-700">
                {isPreStart
                  ? `${formatShortDate(day.dateStr)}: Before you started using StudySprint`
                  : isMissedZero
                  ? `${formatShortDate(day.dateStr)}: Missed Day • 0m`
                  : `${formatShortDate(day.dateStr)}: ${formatMinutesAsHoursMins(
                      day.minutes
                    )} (${day.pct}%)`}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
