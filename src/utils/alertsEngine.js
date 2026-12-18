import {
  diffDays,
  formatShortDate,
  getTodayStr,
  isWithinLast7Days,
  parseLocalDate,
} from './dateUtils';

/**
 * Normalizes a subject name so inputs like "science ", "Science - Optics", or "Physics: Mechanics"
 * map cleanly to the same root subject key ("science", "physics").
 */
export function normalizeAlertSubject(raw = '') {
  return String(raw).trim().split(/[-:]/)[0].trim().toLowerCase();
}

function formatDisplaySubject(normKey, sampleNames = []) {
  const simpleMatch = sampleNames.find(
    (n) => n && !n.includes('-') && !n.includes(':') && n.trim().length > 0
  );
  if (simpleMatch) {
    const t = simpleMatch.trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  const first = (sampleNames[0] || normKey).trim().split(/[-:]/)[0].trim();
  return first.charAt(0).toUpperCase() + first.slice(1);
}

/**
 * Exact local-midnight elapsed calendar day calculation (zero UTC drift).
 */
export function getLocalCalendarDaysAgo(dateStr, todayStr = getTodayStr()) {
  const lastMidnight = parseLocalDate(dateStr);
  const todayMidnight = parseLocalDate(todayStr);
  if (!lastMidnight || !todayMidnight) return 0;
  return Math.max(
    0,
    Math.round((todayMidnight.getTime() - lastMidnight.getTime()) / 86400000)
  );
}

/**
 * Precision Smart Alert Engine (F6)
 * Single source of truth for merged subject alerts, weekly pace alerts, drop-off warnings,
 * math receipts, filter tabs, and resolution tracking keys.
 */
export function computeSmartAlerts({
  studyLogs = [],
  mistakes = [],
  plannerTasks = [],
  weakestAnalysis = null,
  weeklyStats = null,
  weekPlan = null,
  firstVisitDate = getTodayStr(),
  todayStr = getTodayStr(),
} = {}) {
  const daysSinceFirstVisit = Math.max(
    0,
    getLocalCalendarDaysAgo(firstVisitDate || todayStr, todayStr)
  );

  const weekGoalHours =
    weekPlan?.effectiveWeeklyTarget ?? weeklyStats?.goalHours ?? 14;
  const totalHours7d =
    weekPlan?.studiedHours ?? weeklyStats?.totalHours7d ?? 0;
  const remainingHours =
    weekPlan?.remainingHours ??
    Math.max(0, Math.round((weekGoalHours - totalHours7d) * 10) / 10);

  // 1. Group study logs by normalized root subject
  const subjectGroups = {};
  (studyLogs || []).forEach((log) => {
    if (!log?.subject || !log?.date) return;
    const norm = normalizeAlertSubject(log.subject);
    if (!norm) return;
    if (!subjectGroups[norm]) {
      subjectGroups[norm] = {
        normKey: norm,
        samples: [],
        logs: [],
        last7Logs: [],
        mins7d: 0,
        mins6dAgo: 0,
      };
    }
    subjectGroups[norm].samples.push(log.subject);

    const daysAgo = getLocalCalendarDaysAgo(log.date, todayStr);
    // Ignore impossible future entries cleanly
    if (diffDays(log.date, todayStr) < 0) return;

    subjectGroups[norm].logs.push({ ...log, daysAgo });
    if (isWithinLast7Days(log.date, todayStr)) {
      subjectGroups[norm].last7Logs.push(log);
      subjectGroups[norm].mins7d += Number(log.minutes || 0);
    }
    if (daysAgo === 6) {
      subjectGroups[norm].mins6dAgo += Number(log.minutes || 0);
    }
  });

  // 2. Group unmastered mistakes by normalized subject
  const mistakeGroups = {};
  (mistakes || []).forEach((m) => {
    if (m.mastered) return;
    const norm = normalizeAlertSubject(m.subject || 'General');
    if (!norm) return;
    if (!mistakeGroups[norm]) {
      mistakeGroups[norm] = {
        normKey: norm,
        samples: [],
        count: 0,
        chapters: new Set(),
      };
    }
    mistakeGroups[norm].samples.push(m.subject);
    mistakeGroups[norm].count += 1;
    if (m.chapter) mistakeGroups[norm].chapters.add(m.chapter);
  });

  // 3. Map weakest chapters by normalized subject
  const weakBySubject = {};
  (weakestAnalysis?.qualifying || []).forEach((w) => {
    const norm = normalizeAlertSubject(w.subject);
    if (!weakBySubject[norm]) weakBySubject[norm] = [];
    weakBySubject[norm].push(w);
  });

  const allSubjectKeys = new Set([
    ...Object.keys(subjectGroups),
    ...Object.keys(mistakeGroups),
  ]);

  const subjectCards = [];
  const activeFlagKeys = []; // Track individual sub-alerts for instant "Alert Cleared" toasts

  allSubjectKeys.forEach((normKey) => {
    const grp = subjectGroups[normKey];
    const mGrp = mistakeGroups[normKey];
    const weakList = weakBySubject[normKey] || [];
    const displaySubject = formatDisplaySubject(normKey, [
      ...(grp?.samples || []),
      ...(mGrp?.samples || []),
    ]);

    const sortedLogs = [...(grp?.logs || [])].sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return Number(b.createdAt || 0) - Number(a.createdAt || 0);
    });

    const latestLog = sortedLogs[0] || null;
    const daysInactive = latestLog ? latestLog.daysAgo : null;

    // Recent-Weighted Confidence: evaluate latest 3 sessions (preferring last 7d)
    const last7Sorted = [...(grp?.last7Logs || [])].sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return Number(b.createdAt || 0) - Number(a.createdAt || 0);
    });
    const recentPool =
      last7Sorted.length > 0 ? last7Sorted.slice(0, 3) : sortedLogs.slice(0, 3);
    const recentConf =
      recentPool.length > 0
        ? Math.round(
            (recentPool.reduce((s, x) => s + Number(x.confidence || 3), 0) /
              recentPool.length) *
              10
          ) / 10
        : null;
    const latestSessionConf = latestLog ? Number(latestLog.confidence || 3) : null;
    const recoveredConfidence =
      latestSessionConf !== null && latestSessionConf >= 4;

    // Guardrail 5 & Rule 8: 3+ day inactivity ONLY if logged before & >= 3 days since firstVisitDate
    const hasInactivityAlert =
      Boolean(latestLog) && daysSinceFirstVisit >= 3 && daysInactive >= 3;

    // Guardrail 4: Effort-vs-Confidence Trap >= 60m across >= 2 sessions in 7d & recentConf <= 2.5
    const sessionsCount7d = last7Sorted.length;
    const mins7d = grp?.mins7d || 0;
    const hasConfidenceTrap =
      !recoveredConfidence &&
      sessionsCount7d >= 2 &&
      mins7d >= 60 &&
      recentConf !== null &&
      recentConf <= 2.5;

    // Guardrail 4: Mistake Spike >= 2 unmastered errors
    const unmasteredCount = mGrp?.count || 0;
    const hasMistakeSpike = unmasteredCount >= 2;

    // Weakest chapter signal (unless recovered on most recent session >= 4/5 without mistake spike)
    const activeWeakList = recoveredConfidence ? [] : weakList;
    const hasWeakChapter = activeWeakList.length > 0;

    if (
      !hasInactivityAlert &&
      !hasConfidenceTrap &&
      !hasMistakeSpike &&
      !hasWeakChapter
    ) {
      return;
    }

    // Compound Subject Card Merging
    const urgencyScore =
      (hasInactivityAlert ? daysInactive * 12 : 0) +
      (!recoveredConfidence && recentConf !== null && recentConf <= 2.5
        ? Math.round((5 - recentConf) * 15)
        : 0) +
      (hasMistakeSpike ? unmasteredCount * 8 : 0) +
      (hasWeakChapter && !hasInactivityAlert && !hasConfidenceTrap ? 12 : 0);

    const tags = [];
    const categories = new Set();
    const breakdown = [];

    if (hasInactivityAlert) {
      tags.push(`${daysInactive}d Inactive`);
      categories.add('critical');
      activeFlagKeys.push(`inactivity:${normKey}:${displaySubject}`);
      breakdown.push(
        `You haven't studied ${displaySubject} for ${daysInactive} days. Time to revise it!`
      );
    }

    if (hasConfidenceTrap) {
      tags.push(`Recent Conf ${recentConf}/5`);
      tags.push(`Effort-Confidence Trap`);
      categories.add('pace');
      activeFlagKeys.push(`trap:${normKey}:${displaySubject}`);
      breakdown.push(
        `Invested ${mins7d}m across ${sessionsCount7d} sessions in the last 7d with low recent confidence (${recentConf}/5).`
      );
    } else if (hasWeakChapter) {
      const topW = activeWeakList[0];
      tags.push(`Weakest (${topW.weaknessScore}/100)`);
      categories.add('critical');
      activeFlagKeys.push(`weak:${normKey}:${displaySubject}`);
      breakdown.push(
        `${topW.chapter}: ${topW.reasons.join(', ')}.`
      );
    }

    if (hasMistakeSpike) {
      tags.push(`${unmasteredCount} Unmastered Mistakes`);
      categories.add('mistakes');
      activeFlagKeys.push(`mistakes:${normKey}:${displaySubject}`);
      breakdown.push(
        `${unmasteredCount} unmastered item(s) waiting in your Mistake Notebook (${Array.from(
          mGrp.chapters
        )
          .slice(0, 2)
          .join(', ')}).`
      );
    }

    const headline = hasInactivityAlert
      ? `You haven't studied ${displaySubject} for ${daysInactive} days. Time to revise it!`
      : hasConfidenceTrap
      ? `${displaySubject}: ${mins7d}m logged across ${sessionsCount7d} sessions, recent conf ${recentConf}/5`
      : hasWeakChapter
      ? `${displaySubject} — ${activeWeakList[0].chapter} needs attention`
      : `${displaySubject}: ${unmasteredCount} unmastered mistakes to retry`;

    const lastLoggedLabel = latestLog
      ? `Last logged: ${formatShortDate(latestLog.date)} (${daysInactive}d ago)`
      : 'No study log yet';
    const recentConfLabel =
      recentConf !== null ? `Recent conf: ${recentConf}/5` : 'Conf: —';
    const mathReceipt = `${lastLoggedLabel} • ${recentConfLabel} • 7d total: ${totalHours7d}h / ${weekGoalHours}h`;

    subjectCards.push({
      id: `subj_${normKey}`,
      type: 'subject',
      normKey,
      subject: displaySubject,
      headline,
      tags,
      categories: Array.from(categories),
      isCritical: categories.has('critical'),
      isPace: categories.has('pace'),
      isMistake: categories.has('mistakes'),
      urgencyScore,
      mathReceipt,
      breakdown,
      recommendation: hasInactivityAlert
        ? `Run a focused 15m ${displaySubject} recovery sprint or log your latest revision to clear this inactivity warning.`
        : hasMistakeSpike
        ? `Open Mistake Notebook and retry ${displaySubject} errors (+2 XP mastery each).`
        : `Switch from passive reading to active timed PYQ testing on ${displaySubject}.`,
      actions: {
        canLog: true,
        canRescueSprint: true,
        canRetryMistakes: unmasteredCount > 0,
      },
    });
  });

  subjectCards.sort((a, b) => b.urgencyScore - a.urgencyScore);

  // 4. Mandatory Weekly Target Gap + Rolling 7-Day Drop-Off Predictive Pace Alerts + Overdue Tasks
  const paceCards = [];

  if (remainingHours > 0) {
    const daysLeft =
      weekPlan?.divisorDays ?? Math.max(1, 7 - new Date().getDay());
    const minsPerDay =
      weekPlan?.rescueMinutesPerDay ??
      Math.ceil((remainingHours * 60) / Math.max(1, daysLeft));
    const isProrated = Boolean(weekPlan?.isProrated);
    const signInDay = weekPlan?.signInDayName || '';
    const activeDays = weekPlan?.activeWeekDays || 7;
    const fullTarget = weekPlan?.fullWeeklyTarget || weekGoalHours;

    activeFlagKeys.push('pace:weekly_target_gap:Weekly Target');
    paceCards.push({
      id: 'pace_weekly_gap',
      type: 'pace',
      subject: 'Weekly Goal',
      headline: `You're ${remainingHours}h short of this week's ${weekGoalHours}h target.`,
      tags: ['Weekly Target Gap', `Rescue Dose: ${minsPerDay}m/day`],
      categories: ['pace'],
      isCritical: false,
      isPace: true,
      isMistake: false,
      urgencyScore: 50,
      mathReceipt: isProrated
        ? `Active Week (${signInDay}–Sun, ${activeDays}d): ${totalHours7d}h / ${weekGoalHours}h • Needed: ${minsPerDay}m/day (${daysLeft}d left) • Full ${fullTarget}h target starts next Monday.`
        : `7d total: ${totalHours7d}h / ${weekGoalHours}h • Remaining: ${remainingHours}h • Needed: ${minsPerDay}m/day (${daysLeft}d left)`,
      breakdown: [
        isProrated
          ? `Prorated for ${signInDay}–Sun (${activeDays} active days). Full ${fullTarget}h/wk goal starts Monday.`
          : `Target pace requires ${minsPerDay} minutes per day over the remaining ${daysLeft} day(s) of this week.`,
      ],
      recommendation:
        'Start a quick 15m rescue sprint right now or adjust your weekly target to match your true exam capacity.',
      actions: {
        canRescueSprint: true,
        canAdjustGoal: true,
      },
    });
  }

  // Rolling 7-Day Drop-Off Warning: sessions dated exactly 6 days ago (diff === 6) with >= 30m
  Object.values(subjectGroups).forEach((grp) => {
    if (grp.mins6dAgo >= 30) {
      const disp = formatDisplaySubject(grp.normKey, grp.samples);
      const protectMins = Math.round(grp.mins6dAgo / 2);
      activeFlagKeys.push(`dropoff:${grp.normKey}:${disp}`);
      paceCards.push({
        id: `pace_dropoff_${grp.normKey}`,
        type: 'dropoff',
        subject: disp,
        headline: `${grp.mins6dAgo}m of ${disp} rolls off your 7-day total tomorrow — log ${protectMins}m today to protect your weekly progress.`,
        tags: ['Rolling 7d Drop-Off', `${grp.mins6dAgo}m from 6d ago`],
        categories: ['pace'],
        isCritical: false,
        isPace: true,
        isMistake: false,
        urgencyScore: 42,
        mathReceipt: `6 days ago: ${grp.mins6dAgo}m (${disp}) • Protect target: ${protectMins}m today • 7d total: ${totalHours7d}h / ${weekGoalHours}h`,
        breakdown: [
          `Sessions from 6 days ago drop out of the strict 7-day rolling window at midnight tonight.`,
        ],
        recommendation: `Log at least ${protectMins}m in ${disp} today so your weekly consistency bar never dips.`,
        actions: {
          canLog: true,
          canRescueSprint: true,
        },
      });
    }
  });

  // Overdue Planned Tasks
  const overdueTasks = (plannerTasks || []).filter(
    (t) => !t.completed && t.deadline && t.deadline < todayStr
  );
  overdueTasks.forEach((task) => {
    activeFlagKeys.push(`overdue:${task.id}:${task.subject}`);
    paceCards.push({
      id: `pace_overdue_${task.id}`,
      type: 'overdue',
      taskId: task.id,
      subject: task.subject || 'Study',
      headline: `Overdue Task (${task.subject}): ${task.title}`,
      tags: ['Overdue Deadline', formatShortDate(task.deadline)],
      categories: ['pace'],
      isCritical: false,
      isPace: true,
      isMistake: false,
      urgencyScore: 38,
      mathReceipt: `Deadline: ${formatShortDate(task.deadline)} • Status: Incomplete • 7d total: ${totalHours7d}h / ${weekGoalHours}h`,
      breakdown: [
        `Scheduled on Plan for ${formatShortDate(task.deadline)} and not checked off yet.`,
      ],
      recommendation:
        'Reschedule to today on your Plan grid or knock out a 15m sprint.',
      actions: {
        canReschedule: true,
        canRescueSprint: true,
      },
    });
  });

  const allAlerts = [...subjectCards, ...paceCards];
  const criticalCount = allAlerts.filter((a) => a.isCritical).length;
  const paceCount = allAlerts.filter((a) => a.isPace).length;
  const mistakesCount = allAlerts.filter((a) => a.isMistake).length;
  const inactivityOnlyCount = subjectCards.filter((c) =>
    c.tags.some((t) => t.endsWith('Inactive'))
  ).length;

  return {
    allAlerts,
    subjectCards,
    paceCards,
    totalCount: allAlerts.length,
    criticalCount,
    paceCount,
    mistakesCount,
    inactivityOnlyCount,
    daysSinceFirstVisit,
    activeFlagKeys,
    remainingHours,
  };
}
