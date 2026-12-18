import { getTodayStr, isWithinLast7Days, parseLocalDate } from './dateUtils';

/**
 * Returns local calendar days remaining from `localDate` through Sunday (inclusive).
 * Sun=0 -> 1 | Mon=1 -> 7 | Tue=2 -> 6 | Wed=3 -> 5 | Thu=4 -> 4 | Fri=5 -> 3 | Sat=6 -> 2
 */
export function daysLeftThroughSunday(localDate) {
  const dt =
    localDate instanceof Date
      ? localDate
      : parseLocalDate(localDate) || new Date();
  const d = dt.getDay();
  return d === 0 ? 1 : 8 - d;
}

/**
 * Returns local Monday 00:00:00 of the week containing `today`.
 */
export function getMondayOfCurrentWeek(today = new Date()) {
  const dt =
    today instanceof Date ? today : parseLocalDate(today) || new Date();
  const diff = dt.getDay() === 0 ? 6 : dt.getDay() - 1;
  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - diff, 0, 0, 0, 0);
}

/**
 * Single source of truth for Weekly Target, Proration (Sign-In Week vs Full Week),
 * Last-7-Days Studied Hours, Remaining Hours, and Daily Rescue Dose.
 */
export function getActiveWeekPlan({
  firstVisitDate,
  dailyTargetHours = 4,
  manualWeeklyGoal = null,
  sessions = [],
  todayStr = getTodayStr(),
} = {}) {
  const todayDate = parseLocalDate(todayStr) || new Date();
  const parsedVisit = parseLocalDate(firstVisitDate);
  const visitDate =
    parsedVisit && parsedVisit.getTime() <= todayDate.getTime()
      ? parsedVisit
      : todayDate;

  const cleanDaily = Math.max(0.5, Number(dailyTargetHours) || 4);
  const fullWeeklyTarget = Number((7 * cleanDaily).toFixed(1));

  const mondayMidnight = getMondayOfCurrentWeek(todayDate);
  const isFirstSignInWeek = visitDate.getTime() >= mondayMidnight.getTime();
  const signInDayName = visitDate.toLocaleDateString('en-US', {
    weekday: 'short',
  });

  const hasManualOverride =
    manualWeeklyGoal !== null &&
    manualWeeklyGoal !== undefined &&
    manualWeeklyGoal !== '' &&
    Number(manualWeeklyGoal) > 0;

  let isProrated = false;
  let activeWeekDays = 7;
  let effectiveWeeklyTarget = fullWeeklyTarget;

  if (hasManualOverride) {
    isProrated = false;
    activeWeekDays = 7;
    effectiveWeeklyTarget = Number(Number(manualWeeklyGoal).toFixed(1));
  } else if (isFirstSignInWeek) {
    isProrated = true;
    activeWeekDays = daysLeftThroughSunday(visitDate);
    effectiveWeeklyTarget = Number((activeWeekDays * cleanDaily).toFixed(1));
  } else {
    isProrated = false;
    activeWeekDays = 7;
    effectiveWeeklyTarget = fullWeeklyTarget;
  }

  const weekLogs = (sessions || []).filter((l) =>
    isWithinLast7Days(l.date, todayStr)
  );
  const totalMinutes7d = weekLogs.reduce(
    (sum, l) => sum + (Number(l.minutes) || 0),
    0
  );
  const studiedHours = Number((totalMinutes7d / 60).toFixed(1));
  const remainingHours = Number(
    Math.max(0, effectiveWeeklyTarget - studiedHours).toFixed(1)
  );

  const daysLeftIncludingToday = daysLeftThroughSunday(todayDate);
  const todayMinutes = (sessions || [])
    .filter((l) => l.date === todayStr)
    .reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
  const hitTodayTarget = todayMinutes >= cleanDaily * 60;

  const divisorDays =
    hitTodayTarget && daysLeftIncludingToday > 1
      ? daysLeftIncludingToday - 1
      : daysLeftIncludingToday;

  const rescueMinutesPerDay =
    remainingHours <= 0
      ? 0
      : Math.ceil((remainingHours * 60) / Math.max(1, divisorDays));

  const progressPct =
    effectiveWeeklyTarget > 0
      ? Math.min(100, Math.round((studiedHours / effectiveWeeklyTarget) * 100))
      : 0;

  return {
    isProrated,
    activeWeekDays,
    effectiveWeeklyTarget,
    fullWeeklyTarget,
    studiedHours,
    remainingHours,
    daysLeftIncludingToday,
    divisorDays,
    rescueMinutesPerDay,
    signInDayName,
    progressPct,
    hasManualOverride,
  };
}
