import {
  addDays,
  diffDays,
  formatShortDate,
  formatWeekdayShort,
  getLast7Days,
  getTodayStr,
  isWithinLast7Days,
} from './dateUtils';

export const SUBJECT_COLORS = [
  '#4f46e5',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#ef4444',
  '#14b8a6',
];

export function getSubjectColor(subject, index = 0) {
  const paletteMap = {
    Maths: '#4f46e5',
    Mathematics: '#4f46e5',
    Physics: '#0ea5e9',
    Chemistry: '#10b981',
    Biology: '#22c55e',
    Science: '#f59e0b',
    English: '#8b5cf6',
    Hindi: '#ec4899',
    'Social Science': '#14b8a6',
  };
  return paletteMap[subject] || SUBJECT_COLORS[index % SUBJECT_COLORS.length];
}

/**
 * SINGLE SOURCE OF TRUTH: Weakest Chapter Engine (Hard Gate + Weighted Ranking)
 * Used consistently across Home Dashboard, Alerts (F6), and Ask Curious.
 */
export function computeWeakestChapters({
  studyLogs = [],
  plannerTasks = [],
  solvedPyqs = {},
  pyqs = [],
  todayStr = getTodayStr(),
} = {}) {
  const pyqMap = {};
  pyqs.forEach((q) => {
    pyqMap[q.id] = q;
  });

  const pyqEntries = Object.entries(solvedPyqs || {});
  const isEmpty = studyLogs.length === 0 && pyqEntries.length === 0;

  // Compute Lowest Recorded Confidence Subject across logs for IAIB F5 compliance
  const subjectAgg = {};
  studyLogs.forEach((l) => {
    const subj = l.subject || 'General';
    if (!subjectAgg[subj]) {
      subjectAgg[subj] = { subject: subj, sum: 0, count: 0, minutes: 0 };
    }
    subjectAgg[subj].sum += Number(l.confidence) || 3;
    subjectAgg[subj].count += 1;
    subjectAgg[subj].minutes += Number(l.minutes) || 0;
  });

  let lowestSubject = null;
  Object.values(subjectAgg).forEach((s) => {
    const avgConfidence = Math.round((s.sum / s.count) * 10) / 10;
    if (
      !lowestSubject ||
      avgConfidence < lowestSubject.avgConfidence ||
      (avgConfidence === lowestSubject.avgConfidence && s.minutes < lowestSubject.minutes)
    ) {
      lowestSubject = {
        subject: s.subject,
        avgConfidence,
        minutes: s.minutes,
        sessionsCount: s.count,
      };
    }
  });

  if (isEmpty) {
    return {
      isEmpty: true,
      allHealthy: false,
      qualifying: [],
      topChapter: null,
      runnerUps: [],
      lowestSubject: null,
    };
  }

  // Group chapters from studyLogs and attempted PYQs
  const chaptersMap = {};
  const ensureEntry = (subject, chapter) => {
    const cleanSubj = (subject || 'General').trim();
    const cleanChap = (chapter || `${cleanSubj} Study Session`).trim();
    const key = `${cleanSubj.toLowerCase()}::${cleanChap.toLowerCase()}`;
    if (!chaptersMap[key]) {
      chaptersMap[key] = {
        key,
        subject: cleanSubj,
        chapter: cleanChap,
        confSum: 0,
        confCount: 0,
        minConfidence: null,
        actualFocusMins: 0,
        latestDate: null,
        targetFocusMins: 0,
        hasTarget: false,
        pyqAttempted: 0,
        pyqCorrect: 0,
      };
    }
    return chaptersMap[key];
  };

  studyLogs.forEach((l) => {
    const entry = ensureEntry(l.subject, l.topic);
    const conf = Number(l.confidence) || 3;
    entry.confSum += conf;
    entry.confCount += 1;
    entry.minConfidence =
      entry.minConfidence === null ? conf : Math.min(entry.minConfidence, conf);
    entry.actualFocusMins += Number(l.minutes) || 0;
    if (l.date && (!entry.latestDate || l.date > entry.latestDate)) {
      entry.latestDate = l.date;
    }
  });

  pyqEntries.forEach(([pyqId, res]) => {
    const meta = pyqMap[pyqId];
    const subj = res?.subject || meta?.subject;
    const chap = res?.chapter || meta?.chapter;
    if (!subj || !chap) return;
    const entry = ensureEntry(subj, chap);
    entry.pyqAttempted += 1;
    if (res?.correct) entry.pyqCorrect += 1;
  });

  // Link planned targets to existing chapters or overdue planned tasks
  plannerTasks.forEach((t) => {
    if (!t.subject || !t.title) return;
    const est = Number(t.estMinutes) || 45;
    const tSubjLower = t.subject.trim().toLowerCase();
    const tTitleLower = t.title.trim().toLowerCase();

    // Try finding matching logged/PYQ chapter entry first
    let matched = Object.values(chaptersMap).find(
      (c) =>
        c.subject.toLowerCase() === tSubjLower &&
        (c.chapter.toLowerCase() === tTitleLower ||
          c.chapter.toLowerCase().includes(tTitleLower) ||
          tTitleLower.includes(c.chapter.toLowerCase()))
    );

    // If overdue task has no logs yet and studyLogs exist, create diagnostic entry for shortfall
    if (!matched && !t.completed && t.deadline && t.deadline < todayStr) {
      matched = ensureEntry(t.subject, t.title);
      matched.latestDate = t.deadline;
    }

    if (matched && !t.completed) {
      matched.hasTarget = true;
      matched.targetFocusMins += est;
    }
  });

  // Apply Hard Qualification Gate & Weighted Weakness Score (0–100)
  const qualifying = [];

  Object.values(chaptersMap).forEach((entry) => {
    const avgConfidence =
      entry.confCount > 0
        ? Math.round((entry.confSum / entry.confCount) * 10) / 10
        : 3.0;
    const focusRatio = entry.hasTarget
      ? Math.min(1, entry.actualFocusMins / Math.max(1, entry.targetFocusMins))
      : 1;
    const pyqAccuracy =
      entry.pyqAttempted > 0
        ? Math.round((entry.pyqCorrect / entry.pyqAttempted) * 100)
        : null;
    const daysSinceLastStudied = entry.latestDate
      ? Math.max(0, diffDays(entry.latestDate, todayStr))
      : 7;

    // Hard Gate Conditions:
    const condLowConf =
      entry.confCount > 0 &&
      (avgConfidence <= 2.2 || entry.minConfidence <= 2);
    const condFocusShortfall =
      entry.hasTarget &&
      entry.targetFocusMins > 0 &&
      entry.actualFocusMins < entry.targetFocusMins * 0.5;
    const condLowPyq = entry.pyqAttempted >= 1 && pyqAccuracy < 60;

    if (!condLowConf && !condFocusShortfall && !condLowPyq) {
      return;
    }

    const confidenceScore = ((5 - avgConfidence) / 4) * 50;
    const focusShortfallScore = entry.hasTarget
      ? (1 - focusRatio) * 30
      : 15;
    const revisionDecayScore = Math.min(1, daysSinceLastStudied / 7) * 20;
    const pyqPenalty = condLowPyq ? 10 : 0;

    const weaknessScore = Math.min(
      100,
      Math.round(
        confidenceScore + focusShortfallScore + revisionDecayScore + pyqPenalty
      )
    );

    const reasons = [];
    if (condLowConf) {
      reasons.push(
        entry.confCount === 1
          ? `Conf ${avgConfidence}/5`
          : `Avg Conf ${avgConfidence}/5`
      );
    }
    if (condFocusShortfall) {
      reasons.push(`Focus ${Math.round(focusRatio * 100)}% of target`);
    }
    if (condLowPyq) {
      reasons.push(`PYQ ${pyqAccuracy}%`);
    }
    if (entry.latestDate && daysSinceLastStudied >= 3) {
      reasons.push(`${daysSinceLastStudied}d since revision`);
    }

    qualifying.push({
      subject: entry.subject,
      chapter: entry.chapter,
      avgConfidence,
      minConfidence: entry.minConfidence,
      actualFocusMins: entry.actualFocusMins,
      targetFocusMins: entry.targetFocusMins,
      hasTarget: entry.hasTarget,
      pyqAttempted: entry.pyqAttempted,
      pyqAccuracy,
      daysSinceLastStudied,
      latestDate: entry.latestDate || '0000-00-00',
      weaknessScore,
      reasons,
    });
  });

  qualifying.sort((a, b) => {
    if (b.weaknessScore !== a.weaknessScore) return b.weaknessScore - a.weaknessScore;
    if (a.avgConfidence !== b.avgConfidence) return a.avgConfidence - b.avgConfidence;
    return a.latestDate.localeCompare(b.latestDate);
  });

  return {
    isEmpty: false,
    allHealthy: qualifying.length === 0,
    qualifying,
    topChapter: qualifying[0] || null,
    runnerUps: qualifying.slice(1, 3),
    lowestSubject,
  };
}

/**
 * Computes weekly dashboard metrics strictly over the last 7 days (today + 6 preceding days).
 */
export function computeWeeklyStats(
  logs = [],
  weeklyGoalHours = 28,
  dailyTargetHours = 4,
  todayStr = getTodayStr()
) {
  const goalHours = Math.max(1, Number(weeklyGoalHours) || 28);
  const dailyTargetMins = Math.max(30, (Number(dailyTargetHours) || 4) * 60);
  const weekLogs = logs.filter((l) => isWithinLast7Days(l.date, todayStr));
  const todayLogs = logs.filter((l) => l.date === todayStr);

  const totalMinutes7d = weekLogs.reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
  const totalHours7d = Math.round((totalMinutes7d / 60) * 10) / 10;
  const remainingHours = Math.max(0, Math.round((goalHours - totalHours7d) * 10) / 10);
  const progressPct = Math.min(100, Math.round((totalHours7d / goalHours) * 100));

  const todayMinutes = todayLogs.reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
  const todayHours = Math.round((todayMinutes / 60) * 10) / 10;
  const dailyCompletionRatio = Math.min(1, todayMinutes / dailyTargetMins);

  const subjectTotals = {};
  const subjectConfAgg = {};

  weekLogs.forEach((l) => {
    const subj = l.subject || 'General';
    subjectTotals[subj] = (subjectTotals[subj] || 0) + (Number(l.minutes) || 0);
    if (!subjectConfAgg[subj]) {
      subjectConfAgg[subj] = { sum: 0, count: 0 };
    }
    subjectConfAgg[subj].sum += Number(l.confidence) || 3;
    subjectConfAgg[subj].count += 1;
  });

  const subjectChartData = Object.entries(subjectTotals)
    .map(([subject, minutes], idx) => ({
      subject,
      minutes,
      hours: Math.round((minutes / 60) * 10) / 10,
      avgConfidence: subjectConfAgg[subject]
        ? Math.round((subjectConfAgg[subject].sum / subjectConfAgg[subject].count) * 10) / 10
        : 0,
      color: getSubjectColor(subject, idx),
    }))
    .sort((a, b) => b.minutes - a.minutes);

  return {
    weekLogsCount: weekLogs.length,
    totalMinutes7d,
    totalHours7d,
    todayMinutes,
    todayHours,
    dailyCompletionPct: Math.round(dailyCompletionRatio * 100),
    goalHours,
    remainingHours,
    progressPct,
    subjectChartData,
  };
}

export function computeWeeklyRingStrip(
  logs = [],
  dailyTargetHours = 4,
  todayStr = getTodayStr(),
  firstVisitDate = todayStr
) {
  const targetMins = Math.max(30, (Number(dailyTargetHours) || 4) * 60);
  const last7 = getLast7Days(todayStr);

  const minsByDate = {};
  logs.forEach((l) => {
    if (!l.date) return;
    minsByDate[l.date] = (minsByDate[l.date] || 0) + (Number(l.minutes) || 0);
  });

  return last7.map((dateStr) => {
    const mins = minsByDate[dateStr] || 0;
    const pct = Math.min(100, Math.round((mins / targetMins) * 100));
    const isToday = dateStr === todayStr;
    const isPast = dateStr < todayStr;
    const isPreStart = Boolean(firstVisitDate && dateStr < firstVisitDate);
    const isMissed = !isPreStart && isPast && mins === 0;
    const hitTarget = mins >= targetMins;

    return {
      dateStr,
      weekday: formatWeekdayShort(dateStr),
      dayNum: dateStr.slice(-2),
      shortLabel: formatShortDate(dateStr),
      minutes: mins,
      hours: Math.round((mins / 60) * 10) / 10,
      pct,
      isToday,
      isPast,
      isPreStart,
      isMissed,
      hitTarget,
    };
  });
}

export function computeFocusStreak(logs = [], todayStr = getTodayStr()) {
  const activeDates = new Set(logs.filter((l) => Number(l.minutes) > 0).map((l) => l.date));
  let cursor = activeDates.has(todayStr) ? todayStr : addDays(todayStr, -1);
  let streak = 0;
  while (activeDates.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function computeInactivityAlerts(logs = [], todayStr = getTodayStr()) {
  const latestBySubject = {};
  logs.forEach((l) => {
    if (!l.subject || !l.date) return;
    if (diffDays(l.date, todayStr) < 0) return;
    if (!latestBySubject[l.subject] || l.date > latestBySubject[l.subject]) {
      latestBySubject[l.subject] = l.date;
    }
  });

  const alerts = [];
  Object.entries(latestBySubject).forEach(([subject, lastDate]) => {
    const daysAgo = diffDays(lastDate, todayStr);
    if (daysAgo >= 3) {
      alerts.push({
        id: `inactive_${subject}`,
        subject,
        lastDate,
        daysAgo,
        message: `You haven't studied ${subject} for ${daysAgo} days. Time to revise it!`,
      });
    }
  });

  return alerts.sort((a, b) => b.daysAgo - a.daysAgo);
}
