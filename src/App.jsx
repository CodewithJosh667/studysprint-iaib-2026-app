import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Flame,
  Home,
  Lock,
  Moon,
  MoreHorizontal,
  PenLine,
  Play,
  RotateCcw,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Timer,
  User,
  Zap,
} from 'lucide-react';
import {
  DEFAULT_APP_STATE,
  FONT_OPTIONS,
  THEME_OPTIONS,
  clearAppState,
  loadAppState,
  saveAppState,
} from './utils/storage';
import {
  addDays,
  diffDays,
  formatLocalTimeLabel,
  getTodayStr,
  isWithinLast7Days,
} from './utils/dateUtils';
import {
  computeFocusStreak,
  computeWeakestChapters,
  computeWeeklyRingStrip,
  computeWeeklyStats,
} from './utils/analytics';
import { computeSmartAlerts } from './utils/alertsEngine';
import { getActiveWeekPlan } from './utils/weekTarget';
import { calculateFocusXp, computeGamification } from './utils/gamification';
import {
  createRiyaDemoData,
  getPyqsForSubjects,
  getSubjectsForStream,
  getSyllabusForProfile,
  resolveTrackKey,
} from './data/examBank';
import {
  requestNotificationPermission,
  sendBrowserNotification,
} from './utils/notifications';

import AvatarCanvas from './components/AvatarCanvas';
import ConfettiBurst from './components/ConfettiBurst';
import StartCountdownOverlay from './components/StartCountdownOverlay';
import OnboardingModal from './components/OnboardingModal';
import CuriousTourOverlay from './components/CuriousTourOverlay';
import CuriousGuide from './components/CuriousGuide';
import CongratulationBurst from './components/CongratulationBurst';
import XpManualModal from './components/XpManualModal';

import DashboardTab from './components/DashboardTab';
import FocusTab from './components/FocusTab';
import StudyLogTab from './components/StudyLogTab';
import PlanTab from './components/PlanTab';
import AchievementsTab from './components/AchievementsTab';
import MockArenaTab from './components/MockArenaTab';
import SyllabusPyqTab from './components/SyllabusPyqTab';
import AlertsNotesTab from './components/AlertsNotesTab';
import ProfileTab from './components/ProfileTab';
import SettingsTab from './components/SettingsTab';

const MAIN_NAV_ITEMS = [
  { id: 'home', label: 'Home', shortcut: 'F5', icon: Home },
  { id: 'focus', label: 'Focus', shortcut: '', icon: Timer },
  { id: 'log', label: 'Log', shortcut: 'F1', icon: PenLine },
  { id: 'plan', label: 'Plan', shortcut: '', icon: CalendarClock },
  { id: 'achievements', label: 'Badges', shortcut: '', icon: Award },
  { id: 'mocks', label: 'Mocks', shortcut: '', icon: ClipboardCheck },
  { id: 'pyq', label: 'PYQ', shortcut: '', icon: BookOpen },
  { id: 'alerts', label: 'Alerts', shortcut: 'F6', icon: AlertTriangle },
  { id: 'profile', label: 'Profile', shortcut: '', icon: User },
];

const SHORTCUT_ITEMS = [
  { key: 'F1', label: 'Add Entry', tab: 'log', signal: 'f1' },
  { key: 'F2', label: 'History', tab: 'log', signal: 'f2' },
  { key: 'F3', label: 'Edit', tab: 'log', signal: 'f3' },
  { key: 'F4', label: 'Filter', tab: 'log', signal: 'f4' },
  { key: 'F5', label: 'Home', tab: 'home', signal: 'f5' },
  { key: 'F6', label: 'Alerts', tab: 'alerts', signal: 'f6' },
];

function BrandLogo({ size = 38 }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (!imgFailed) {
    return (
      <img
        src="/logo.png"
        alt="StudySprint logo"
        style={{ width: size, height: size }}
        className="rounded-xl object-cover shadow-md border border-white/15 shrink-0"
        onError={() => setImgFailed(true)}
      />
    );
  }
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 flex items-center justify-center shadow-lg border border-white/20 shrink-0"
    >
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M21 5L9 20H18L15 31L27 16H18L21 5Z"
          fill="white"
          stroke="white"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function createInitialFocusSession(defaultSubject = 'Physics') {
  return {
    active: false,
    paused: false,
    locked: false,
    countdownOpen: false,
    completedStage: false,
    isPartial: false,
    scheduledMinutes: 25,
    completedMinutes: 0,
    completedXp: 0,
    deskPhotoSaved: false,
    subject: defaultSubject,
    topic: '',
    activityTag: 'Self Study',
    durationMins: 25,
    secondsLeft: 25 * 60,
    endTimestamp: null,
    linkedTaskId: null,
    linkedChapterId: null,
    cheatWarning: null, // null | 'visibility' | 'fullscreen' | 'early_quit'
  };
}

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activeTab, setActiveTab] = useState('home');
  const [pyqInitialSubTab, setPyqInitialSubTab] = useState(null);

  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [tourState, setTourState] = useState({ open: false, mode: 'tour' });
  const [curiousChatOpen, setCuriousChatOpen] = useState(false);
  const [xpManualOpen, setXpManualOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const [logPrefill, setLogPrefill] = useState(null);
  const [logFocusSignal, setLogFocusSignal] = useState({ id: 0, type: '' });

  const [xpToast, setXpToast] = useState(null); // { id, amount, reason }
  const [alertClearedToast, setAlertClearedToast] = useState('');
  const [lockToast, setLockToast] = useState('');
  const [celebration, setCelebration] = useState(null);

  const prevAlertFlagsRef = useRef([]);
  const suppressResolutionToastRef = useRef(true);

  const todayStr = getTodayStr();

  // Persistent Focus State lifted to App so changing tabs NEVER resets timer
  const initialSubjects = useMemo(
    () => getSubjectsForStream(appState.profile.examStream, appState.profile.studentClass),
    [appState.profile.examStream, appState.profile.studentClass]
  );

  const [focusSession, setFocusSession] = useState(() =>
    createInitialFocusSession(initialSubjects[0] || 'Physics')
  );

  const focusCountdownTimerRef = useRef(null);
  const notifiedInactivityRef = useRef(false);
  const confettiRef = useRef(null);
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(106);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const syncHeight = () => {
      const nextHeight = Math.ceil(el.getBoundingClientRect().height);
      if (nextHeight > 0) setHeaderHeight(nextHeight);
    };
    syncHeight();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(syncHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerCelebration = useCallback((mode = 'mini') => {
    confettiRef.current?.fire(mode);
  }, []);

  // Persist appState safely whenever it updates
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Sync HTML theme classes & CSS variables with localStorage immediately
  useEffect(() => {
    const root = document.documentElement;
    const themeObj =
      THEME_OPTIONS.find((t) => t.id === appState.themeId) || THEME_OPTIONS[0];
    if (themeObj.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-theme', themeObj.id);
    root.setAttribute('data-font', appState.fontId || 'plus-jakarta');

    try {
      window.localStorage.setItem('studysprint_theme_id', themeObj.id);
      window.localStorage.setItem('studysprint_theme_mode', themeObj.mode);
      window.localStorage.setItem('studysprint_font_id', appState.fontId || 'plus-jakarta');
    } catch {
      // ignore quota errors
    }
  }, [appState.themeId, appState.fontId]);

  // First-launch onboarding trigger
  useEffect(() => {
    if (!appState.profile.onboardingComplete) {
      setOnboardingOpen(true);
    }
  }, [appState.profile.onboardingComplete]);

  // Cleanup any stray countdown timer on unmount
  useEffect(() => {
    return () => {
      if (focusCountdownTimerRef.current) {
        clearInterval(focusCountdownTimerRef.current);
      }
    };
  }, []);

  const showLockToast = useCallback((msg) => {
    setLockToast(msg);
    setTimeout(() => {
      setLockToast((prev) => (prev === msg ? '' : prev));
    }, 3200);
  }, []);

  // Derive Subject List, Syllabus, PYQs, Weakest Chapters & Analytics
  const streamSubjects = initialSubjects;

  const availableSubjects = useMemo(() => {
    const merged = [...streamSubjects];
    const pushUnique = (raw) => {
      const trimmed = String(raw || '').trim();
      if (!trimmed) return;
      if (!merged.some((m) => m.toLowerCase() === trimmed.toLowerCase())) {
        merged.push(trimmed);
      }
    };
    (appState.customSubjects || []).forEach(pushUnique);
    (appState.studyLogs || []).forEach((l) => pushUnique(l.subject));
    return merged;
  }, [streamSubjects, appState.customSubjects, appState.studyLogs]);

  const syllabusItems = useMemo(() => {
    if (Array.isArray(appState.customSyllabus) && appState.customSyllabus.length > 0) {
      return appState.customSyllabus;
    }
    return getSyllabusForProfile(
      appState.profile.examStream,
      appState.profile.studentClass
    );
  }, [
    appState.customSyllabus,
    appState.profile.examStream,
    appState.profile.studentClass,
  ]);

  const activeTrackKey = useMemo(
    () => resolveTrackKey(appState.profile.examStream, appState.profile.studentClass),
    [appState.profile.examStream, appState.profile.studentClass]
  );

  const pyqBankForStream = useMemo(
    () => getPyqsForSubjects(streamSubjects, activeTrackKey),
    [streamSubjects, activeTrackKey]
  );

  const weekPlan = useMemo(
    () =>
      getActiveWeekPlan({
        firstVisitDate: appState.firstVisitDate || todayStr,
        dailyTargetHours: appState.profile.dailyTargetHours,
        manualWeeklyGoal: appState.manualWeeklyGoal,
        sessions: appState.studyLogs,
        todayStr,
      }),
    [
      appState.firstVisitDate,
      appState.profile.dailyTargetHours,
      appState.manualWeeklyGoal,
      appState.studyLogs,
      todayStr,
    ]
  );

  const weeklyStats = useMemo(
    () =>
      computeWeeklyStats(
        appState.studyLogs,
        weekPlan.effectiveWeeklyTarget,
        appState.profile.dailyTargetHours,
        todayStr
      ),
    [
      appState.studyLogs,
      weekPlan.effectiveWeeklyTarget,
      appState.profile.dailyTargetHours,
      todayStr,
    ]
  );

  const ringStrip = useMemo(
    () =>
      computeWeeklyRingStrip(
        appState.studyLogs,
        appState.profile.dailyTargetHours,
        todayStr,
        appState.firstVisitDate || todayStr
      ),
    [
      appState.studyLogs,
      appState.profile.dailyTargetHours,
      todayStr,
      appState.firstVisitDate,
    ]
  );

  const focusStreak = useMemo(
    () => computeFocusStreak(appState.studyLogs, todayStr),
    [appState.studyLogs, todayStr]
  );

  const weakestAnalysis = useMemo(
    () =>
      computeWeakestChapters({
        studyLogs: appState.studyLogs,
        plannerTasks: appState.plannerTasks,
        solvedPyqs: appState.solvedPyqs,
        pyqs: pyqBankForStream,
        todayStr,
      }),
    [appState.studyLogs, appState.plannerTasks, appState.solvedPyqs, pyqBankForStream, todayStr]
  );

  const smartAlerts = useMemo(
    () =>
      computeSmartAlerts({
        studyLogs: appState.studyLogs,
        mistakes: appState.mistakes,
        plannerTasks: appState.plannerTasks,
        weakestAnalysis,
        weeklyStats,
        weekPlan,
        firstVisitDate: appState.firstVisitDate || todayStr,
        todayStr,
      }),
    [
      appState.studyLogs,
      appState.mistakes,
      appState.plannerTasks,
      weakestAnalysis,
      weeklyStats,
      weekPlan,
      appState.firstVisitDate,
      todayStr,
    ]
  );

  const inactivityAlertList = useMemo(
    () =>
      smartAlerts.subjectCards.filter((c) =>
        c.tags.some((t) => t.endsWith('Inactive'))
      ),
    [smartAlerts.subjectCards]
  );

  const totalAlertsCount = smartAlerts.totalCount;
  const hasCriticalAlert = smartAlerts.criticalCount > 0;

  const gamification = useMemo(
    () =>
      computeGamification({
        xp: appState.xp,
        unlockedBadgeIds: appState.unlockedBadgeIds,
        studyLogs: appState.studyLogs,
        deskPhotos: appState.deskPhotos,
        streak: focusStreak,
        profileSetupDone: Boolean(appState.profile.profileSetupXpAwarded),
      }),
    [
      appState.xp,
      appState.unlockedBadgeIds,
      appState.studyLogs,
      appState.deskPhotos,
      focusStreak,
      appState.profile.profileSetupXpAwarded,
    ]
  );

  // Trigger optional Browser Notification once when inactivity alerts exist
  useEffect(() => {
    if (
      appState.notificationsEnabled &&
      inactivityAlertList.length > 0 &&
      !notifiedInactivityRef.current
    ) {
      notifiedInactivityRef.current = true;
      sendBrowserNotification(
        'StudySprint — 3-Day Inactivity Alert',
        inactivityAlertList[0].headline,
        'inactivity-3d'
      );
    }
    if (inactivityAlertList.length === 0) {
      notifiedInactivityRef.current = false;
    }
  }, [appState.notificationsEnabled, inactivityAlertList]);

  // Instant Alert Cleared Toast + Mini Birthday Sprinkles when resolving active alerts
  useEffect(() => {
    const currentKeys = smartAlerts.activeFlagKeys || [];
    const prevKeys = prevAlertFlagsRef.current || [];

    if (!suppressResolutionToastRef.current && prevKeys.length > 0) {
      const currentSet = new Set(currentKeys);
      const resolved = prevKeys.filter((k) => !currentSet.has(k));
      if (resolved.length > 0) {
        const prioritized =
          resolved.find((k) => k.startsWith('inactivity:')) || resolved[0];
        const parts = prioritized.split(':');
        const labelSubject = parts[2] || 'Subject';
        const msg = `Alert Cleared: ${labelSubject} is back on track!`;
        setAlertClearedToast(msg);
        triggerCelebration('mini');
        setTimeout(() => {
          setAlertClearedToast((cur) => (cur === msg ? '' : cur));
        }, 3500);
      }
    }

    suppressResolutionToastRef.current = false;
    prevAlertFlagsRef.current = currentKeys;
  }, [smartAlerts.activeFlagKeys, triggerCelebration]);

  // Unified XP Award + Milestone + Badge Evaluator + Auto Confetti Burst
  const applyXpAndBadges = useCallback(
    (
      updaterFn,
      xpDelta = 0,
      xpReason = '',
      burstConfig = null,
      confettiMode = null
    ) => {
      let earnedToast = xpDelta !== 0 ? { id: Date.now(), amount: xpDelta, reason: xpReason } : null;
      let queuedCelebration = burstConfig;
      let resolvedConfetti = confettiMode;

      setAppState((prev) => {
        const next = updaterFn({ ...prev });
        const todayKey = getTodayStr();
        const prevLevel = Math.floor(Math.max(0, Number(prev.xp || 0)) / 100) + 1;
        let nextXp = Math.max(0, Number(next.xp || 0) + xpDelta);
        const nextStreak = computeFocusStreak(next.studyLogs || [], todayKey);

        const preEval = computeGamification({
          xp: nextXp,
          unlockedBadgeIds: next.unlockedBadgeIds || [],
          studyLogs: next.studyLogs || [],
          deskPhotos: next.deskPhotos || {},
          streak: nextStreak,
          profileSetupDone: Boolean(next.profile?.profileSetupXpAwarded),
        });

        let finalUnlocked = next.unlockedBadgeIds || [];
        let badgeBonusXp = 0;

        if (preEval.newlyUnlockedBadges.length > 0) {
          finalUnlocked = [
            ...new Set([...finalUnlocked, ...preEval.newlyUnlockedBadges.map((b) => b.id)]),
          ];
          badgeBonusXp = preEval.newlyUnlockedBadges.reduce(
            (acc, b) => acc + (b.bonusXp || 25),
            0
          );
          nextXp += badgeBonusXp;
          resolvedConfetti = 'mega';

          if (!queuedCelebration) {
            const firstBadge = preEval.newlyUnlockedBadges[0];
            queuedCelebration = {
              title: `BADGE UNLOCKED: ${firstBadge.title.toUpperCase()}!`,
              subtitle: `${firstBadge.desc} (+${badgeBonusXp} Bonus XP)`,
              xpAmount: xpDelta + badgeBonusXp,
              badgeTitle: firstBadge.title,
            };
          } else {
            queuedCelebration = {
              ...queuedCelebration,
              xpAmount: (queuedCelebration.xpAmount || 0) + badgeBonusXp,
              badgeTitle: preEval.newlyUnlockedBadges.map((b) => b.title).join(' • '),
            };
          }
        }

        const newLevel = Math.floor(nextXp / 100) + 1;
        if (newLevel > prevLevel) {
          resolvedConfetti = 'mega';
        }

        // Check crossing 100% Daily or Active Weekly target
        const dailyTargetMins = Math.max(
          30,
          Number(next.profile?.dailyTargetHours || 2) * 60
        );
        const activeWeekPlan = getActiveWeekPlan({
          firstVisitDate: next.firstVisitDate || todayKey,
          dailyTargetHours: next.profile?.dailyTargetHours,
          manualWeeklyGoal: next.manualWeeklyGoal,
          sessions: [],
          todayStr: todayKey,
        });
        const weeklyTargetMins = Math.max(
          30,
          Number(activeWeekPlan.effectiveWeeklyTarget || 12) * 60
        );
        const prevTodayMins = (prev.studyLogs || [])
          .filter((l) => l.date === todayKey)
          .reduce((s, l) => s + Number(l.minutes || 0), 0);
        const nextTodayMins = (next.studyLogs || [])
          .filter((l) => l.date === todayKey)
          .reduce((s, l) => s + Number(l.minutes || 0), 0);
        const prevWeekMins = (prev.studyLogs || [])
          .filter((l) => isWithinLast7Days(l.date, todayKey))
          .reduce((s, l) => s + Number(l.minutes || 0), 0);
        const nextWeekMins = (next.studyLogs || [])
          .filter((l) => isWithinLast7Days(l.date, todayKey))
          .reduce((s, l) => s + Number(l.minutes || 0), 0);

        if (
          (prevTodayMins < dailyTargetMins && nextTodayMins >= dailyTargetMins) ||
          (prevWeekMins < weeklyTargetMins && nextWeekMins >= weeklyTargetMins)
        ) {
          resolvedConfetti = 'mega';
        }

        // Major 100-XP milestone celebration (100, 200, 300...)
        const prevMilestone = next.xpMilestoneReached || 0;
        const currentMilestone = Math.floor(nextXp / 100) * 100;
        let updatedMilestone = prevMilestone;
        if (currentMilestone >= 100 && currentMilestone > prevMilestone) {
          updatedMilestone = currentMilestone;
          resolvedConfetti = 'mega';
          if (!queuedCelebration) {
            queuedCelebration = {
              title: `${currentMilestone} XP MILESTONE REACHED!`,
              subtitle: `Consistent focus is compounding every single day.`,
              xpAmount: xpDelta + badgeBonusXp,
            };
          }
        }

        // 6-Day / 7-Day Streak Milestone exact timestamp
        const nextMilestones = { ...(next.streakMilestones || {}) };
        [6, 7].forEach((m) => {
          if (nextStreak >= m && !nextMilestones[`day_${m}`]) {
            nextMilestones[`day_${m}`] = new Date().toLocaleString();
          }
        });

        if (earnedToast && badgeBonusXp > 0) {
          earnedToast = {
            ...earnedToast,
            amount: xpDelta + badgeBonusXp,
            reason: `${xpReason} + Badge Bonus!`,
          };
        }

        const prevFlooredXp = Math.max(0, Number(prev.xp || 0));
        const actualNetXpChange = nextXp - prevFlooredXp;
        let nextXpHistory = Array.isArray(next.xpHistory) ? next.xpHistory : [];
        if (actualNetXpChange !== 0) {
          const histEntry = {
            id: `xp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            amount: actualNetXpChange,
            reason:
              xpReason ||
              (badgeBonusXp > 0
                ? 'Badge Unlocked Bonus'
                : actualNetXpChange < 0
                ? 'XP Penalty'
                : 'XP Earned'),
            date: todayKey,
            time: formatLocalTimeLabel(new Date()),
            timestamp: Date.now(),
          };
          nextXpHistory = [histEntry, ...nextXpHistory].slice(0, 30);
        }

        return {
          ...next,
          xp: nextXp,
          xpHistory: nextXpHistory,
          unlockedBadgeIds: finalUnlocked,
          xpMilestoneReached: updatedMilestone,
          streakMilestones: nextMilestones,
        };
      });

      if (earnedToast) {
        setXpToast(earnedToast);
        setTimeout(() => {
          setXpToast((cur) => (cur?.id === earnedToast.id ? null : cur));
        }, 2800);
      }
      if (queuedCelebration) {
        setCelebration(queuedCelebration);
      }
      setTimeout(() => {
        if (resolvedConfetti) {
          triggerCelebration(resolvedConfetti);
        }
      }, 0);
    },
    [triggerCelebration]
  );

  // =========================================================================
  // PERSISTENT FOCUS TIMER LOGIC (RUNNING IN APP.JSX)
  // =========================================================================

  const finalizeFocusSprint = useCallback(
    (completedSession, { isEarly = false } = {}) => {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch?.(() => {});
        }
      } catch {
        // ignore fullscreen exit error
      }

      const scheduledMins = Math.max(
        1,
        Math.round(completedSession.durationMins || 25)
      );
      const scheduledSecs = scheduledMins * 60;
      const remainingSecs = !isEarly
        ? 0
        : completedSession.paused
        ? Math.max(0, completedSession.secondsLeft || 0)
        : completedSession.endTimestamp
        ? Math.max(
            0,
            Math.ceil((completedSession.endTimestamp - Date.now()) / 1000)
          )
        : Math.max(0, completedSession.secondsLeft || 0);

      const isFullCompletion = !isEarly || remainingSecs <= 0;
      const actualElapsedSecs = Math.max(0, scheduledSecs - remainingSecs);
      const actualElapsedMinutes = isFullCompletion
        ? scheduledMins
        : actualElapsedSecs >= 60
        ? Math.floor(actualElapsedSecs / 60)
        : actualElapsedSecs >= 30
        ? 1
        : 0;

      if (isFullCompletion) {
        const earnedFocusXp = calculateFocusXp(scheduledMins);
        applyXpAndBadges(
          (prev) => {
            let nextProgress = prev.syllabusProgress || {};
            if (completedSession.linkedChapterId) {
              nextProgress = {
                ...nextProgress,
                [completedSession.linkedChapterId]: true,
              };
            }

            return {
              ...prev,
              syllabusProgress: nextProgress,
              dailyFocusSessionsCount: (prev.dailyFocusSessionsCount || 0) + 1,
            };
          },
          earnedFocusXp,
          `${scheduledMins}m Focus Sprint Completed`,
          null,
          'mega'
        );

        setFocusSession({
          ...completedSession,
          active: false,
          paused: false,
          locked: false,
          countdownOpen: false,
          completedStage: true,
          isPartial: false,
          scheduledMinutes: scheduledMins,
          completedMinutes: scheduledMins,
          completedXp: earnedFocusXp,
          secondsLeft: 0,
          endTimestamp: null,
          cheatWarning: null,
        });
      } else {
        // Incomplete early sprint: STRICTLY 0 Focus XP, NO XP bar boost, NO Mega celebration
        setFocusSession({
          ...completedSession,
          active: false,
          paused: false,
          locked: false,
          countdownOpen: false,
          completedStage: true,
          isPartial: true,
          scheduledMinutes: scheduledMins,
          completedMinutes: actualElapsedMinutes,
          completedXp: 0,
          secondsLeft: 0,
          endTimestamp: null,
          cheatWarning: null,
        });
      }
    },
    [applyXpAndBadges]
  );

  // Wall-clock drift-free interval for active focus session
  useEffect(() => {
    if (
      !focusSession.active ||
      focusSession.paused ||
      focusSession.countdownOpen ||
      !focusSession.endTimestamp
    ) {
      return undefined;
    }

    const tick = () => {
      const remainingMs = focusSession.endTimestamp - Date.now();
      const secs = Math.max(0, Math.ceil(remainingMs / 1000));
      if (secs <= 0) {
        finalizeFocusSprint(focusSession);
      } else {
        setFocusSession((prev) =>
          prev.secondsLeft === secs ? prev : { ...prev, secondsLeft: secs }
        );
      }
    };

    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [
    focusSession.active,
    focusSession.paused,
    focusSession.countdownOpen,
    focusSession.endTimestamp,
    finalizeFocusSprint,
  ]);

  // Strict Lock Anti-Cheat: visibilitychange & fullscreenchange listeners
  useEffect(() => {
    if (!focusSession.active || !focusSession.locked || focusSession.countdownOpen) {
      return undefined;
    }

    const onVisibility = () => {
      if (document.hidden) {
        sendBrowserNotification(
          'Strict Focus Lock Alert!',
          'You are in Strict Focus Mode. Quitting early awards 0 XP.',
          'strict-focus-lock'
        );
        setFocusSession((prev) =>
          prev.active && prev.locked ? { ...prev, cheatWarning: 'visibility' } : prev
        );
      }
    };

    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setFocusSession((prev) =>
          prev.active && prev.locked && !prev.cheatWarning
            ? { ...prev, cheatWarning: 'fullscreen' }
            : prev
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [focusSession.active, focusSession.locked, focusSession.countdownOpen]);

  // Global F1–F6 + Strict Lock F11/Escape Interceptor
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        focusSession.active &&
        focusSession.locked &&
        (e.key === 'F11' || e.key === 'Escape')
      ) {
        e.preventDefault();
        e.stopPropagation();
        setFocusSession((prev) => ({ ...prev, cheatWarning: 'early_quit' }));
        return;
      }

      if (['F1', 'F2', 'F3', 'F4', 'F5', 'F6'].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();

        if (focusSession.active && focusSession.locked) {
          showLockToast('Strict Lock ON — finish your sprint or quit with 0 XP.');
          return;
        }

        const target = SHORTCUT_ITEMS.find((s) => s.key === e.key);
        if (target) {
          setActiveTab(target.tab);
          if (target.tab === 'log') {
            setLogFocusSignal({ id: Date.now(), type: target.signal });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [focusSession.active, focusSession.locked, showLockToast]);

  const handleNavigateTab = useCallback(
    (tabId, subTab = null) => {
      if (focusSession.active && focusSession.locked && tabId !== 'focus') {
        showLockToast('Locked in Focus Mode — complete the timer or quit with 0 XP.');
        return;
      }
      if (tabId === 'pyq') {
        setPyqInitialSubTab(subTab);
      }
      setActiveTab(tabId);
    },
    [focusSession.active, focusSession.locked, showLockToast]
  );

  // Focus Actions
  const handleUpdateFocusSetup = useCallback((patch) => {
    setFocusSession((prev) => {
      if (prev.active) return prev;
      const next = { ...prev, ...patch };
      if (typeof patch.durationMins === 'number') {
        next.secondsLeft = patch.durationMins * 60;
      }
      return next;
    });
  }, []);

  const handleStartFocus = useCallback(
    (overrideConfig = null) => {
      const cfg = { ...focusSession, ...(overrideConfig || {}) };
      const mins = Math.max(1, Math.min(360, Math.round(Number(cfg.durationMins) || 25)));

      if (cfg.locked) {
        try {
          const el = document.documentElement;
          const res = el.requestFullscreen?.();
          res?.catch?.(() => {});
        } catch {
          // safe fallback if fullscreen blocked in iframe
        }
      }

      setFocusSession((prev) => ({
        ...prev,
        ...cfg,
        durationMins: mins,
        secondsLeft: mins * 60,
        active: true,
        paused: false,
        completedStage: false,
        deskPhotoSaved: false,
        cheatWarning: null,
        countdownOpen: true,
        endTimestamp: null,
      }));
      setActiveTab('focus');
    },
    [focusSession]
  );

  const handleFocusCountdownComplete = useCallback(() => {
    setFocusSession((prev) => ({
      ...prev,
      countdownOpen: false,
      endTimestamp: Date.now() + prev.durationMins * 60 * 1000,
    }));
  }, []);

  const handlePauseToggle = useCallback(() => {
    setFocusSession((prev) => {
      if (!prev.active || prev.countdownOpen) return prev;
      if (prev.locked) {
        showLockToast('Pause is disabled in Strict Lock Mode.');
        return prev;
      }
      if (prev.paused) {
        return {
          ...prev,
          paused: false,
          endTimestamp: Date.now() + prev.secondsLeft * 1000,
        };
      }
      const remaining = prev.endTimestamp
        ? Math.max(1, Math.ceil((prev.endTimestamp - Date.now()) / 1000))
        : prev.secondsLeft;
      return {
        ...prev,
        paused: true,
        secondsLeft: remaining,
        endTimestamp: null,
      };
    });
  }, [showLockToast]);

  const handleCompleteFocusEarly = useCallback(() => {
    if (!focusSession.active || focusSession.countdownOpen) return;
    if (focusSession.locked) {
      setFocusSession((prev) => ({ ...prev, cheatWarning: 'early_quit' }));
      return;
    }
    finalizeFocusSprint(focusSession, { isEarly: true });
  }, [focusSession, finalizeFocusSprint]);

  const handleRequestQuitFocus = useCallback(() => {
    if (focusSession.locked) {
      setFocusSession((prev) => ({ ...prev, cheatWarning: 'early_quit' }));
      return;
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch?.(() => {});
      }
    } catch {
      // ignore
    }
    if (focusCountdownTimerRef.current) {
      clearInterval(focusCountdownTimerRef.current);
      focusCountdownTimerRef.current = null;
    }
    setFocusSession((prev) => ({
      ...createInitialFocusSession(prev.subject),
      topic: prev.topic,
      activityTag: prev.activityTag,
      durationMins: prev.durationMins,
    }));
  }, [focusSession.locked]);

  const handleDismissCheatWarning = useCallback(() => {
    if (focusSession.locked) {
      try {
        const res = document.documentElement.requestFullscreen?.();
        res?.catch?.(() => {});
      } catch {
        // ignore
      }
    }
    setFocusSession((prev) => ({ ...prev, cheatWarning: null }));
  }, [focusSession.locked]);

  const handleConfirmQuitZeroXp = useCallback(() => {
    if (focusCountdownTimerRef.current) {
      clearInterval(focusCountdownTimerRef.current);
      focusCountdownTimerRef.current = null;
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch?.(() => {});
      }
    } catch {
      // ignore
    }
    showLockToast('Sprint ended early — 0 XP awarded.');
    setFocusSession((prev) => ({
      ...createInitialFocusSession(prev.subject),
      topic: prev.topic,
      durationMins: prev.durationMins,
    }));
  }, [showLockToast]);

  const handleSaveDeskPolaroid = useCallback(
    (imageDataUrl, mins, subjectLabel) => {
      const today = getTodayStr();
      const entry = {
        id: `pol_${Date.now()}`,
        imageData: imageDataUrl,
        minutes: mins,
        durationLabel: mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`,
        subject: subjectLabel || 'Focus',
        timestamp: Date.now(),
      };
      applyXpAndBadges(
        (prev) => {
          const existing = Array.isArray(prev.deskPhotos?.[today])
            ? prev.deskPhotos[today]
            : prev.deskPhotos?.[today]?.imageData
            ? [prev.deskPhotos[today]]
            : [];
          return {
            ...prev,
            deskPhotos: {
              ...(prev.deskPhotos || {}),
              [today]: [...existing, entry],
            },
          };
        },
        1,
        'Authentic Desk Polaroid saved',
        null,
        'mini'
      );
      setFocusSession((prev) => ({ ...prev, deskPhotoSaved: true }));
    },
    [applyXpAndBadges]
  );

  const handleSaveDailyQuote = useCallback((dateStr, quoteText) => {
    setAppState((prev) => ({
      ...prev,
      dailyQuotes: {
        ...(prev.dailyQuotes || {}),
        [dateStr]: quoteText.trim(),
      },
    }));
  }, []);

  const handleContinueToLog = useCallback(
    ({ subject, topic, minutes }) => {
      const actualMins =
        typeof minutes === 'number' ? Math.max(0, Math.round(minutes)) : 0;
      setLogPrefill({
        date: getTodayStr(),
        loggedTime: formatLocalTimeLabel(new Date()),
        subject: subject || availableSubjects[0] || 'Physics',
        topic: topic || '',
        minutes: actualMins > 0 ? String(actualMins) : '',
      });
      setFocusSession((prev) => ({
        ...createInitialFocusSession(subject || prev.subject),
        durationMins: prev.durationMins,
      }));
      setActiveTab('log');
      setLogFocusSignal({ id: Date.now(), type: 'f1' });
    },
    [availableSubjects]
  );

  const handleResetFocusCompletion = useCallback(() => {
    setFocusSession((prev) => ({
      ...createInitialFocusSession(prev.subject),
      durationMins: prev.durationMins,
    }));
  }, []);

  // =========================================================================
  // ALL MODULE MUTATION HANDLERS
  // =========================================================================

  const handleCompleteOnboarding = useCallback(
    (profileUpdates) => {
      const awardSetupXp = !appState.profile.profileSetupXpAwarded;
      const mergedStream = profileUpdates.examStream || appState.profile.examStream;
      const mergedClass = profileUpdates.studentClass || appState.profile.studentClass;
      const notebookTitle =
        mergedStream === 'JEE'
          ? 'IIT JEE'
          : mergedStream === 'NEET'
          ? 'NEET UG'
          : mergedStream;

      applyXpAndBadges(
        (prev) => ({
          ...prev,
          manualWeeklyGoal: null,
          profile: {
            ...prev.profile,
            ...profileUpdates,
            notebookCoverTitle: prev.profile.notebookCoverTitle || notebookTitle,
            onboardingComplete: true,
            profileSetupXpAwarded: true,
          },
          customSyllabus: null,
        }),
        awardSetupXp ? 10 : 0,
        awardSetupXp ? 'Profile Setup Completed' : ''
      );

      setOnboardingOpen(false);
      if (!appState.profile.tourSeen) {
        setTourState({ open: true, mode: 'tour' });
      }
    },
    [
      appState.profile.examStream,
      appState.profile.studentClass,
      appState.profile.profileSetupXpAwarded,
      appState.profile.tourSeen,
      applyXpAndBadges,
    ]
  );

  const handleSkipOnboarding = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        onboardingComplete: true,
      },
    }));
    setOnboardingOpen(false);
  }, []);

  const handleLoadRiyaDemo = useCallback(() => {
    if (focusSession.active && focusSession.locked) {
      showLockToast('Exit Strict Focus Lock before loading demo data.');
      return;
    }
    suppressResolutionToastRef.current = true;
    const demo = createRiyaDemoData(getTodayStr());
    setAppState((prev) => ({
      ...DEFAULT_APP_STATE,
      themeId: prev.themeId,
      fontId: prev.fontId,
      ...demo,
      notificationsEnabled: prev.notificationsEnabled,
    }));
    setOnboardingOpen(false);
    setFocusSession(createInitialFocusSession('Maths'));
    setActiveTab('home');
  }, [focusSession.active, focusSession.locked, showLockToast]);

  const handleResetAllToZero = useCallback(() => {
    if (focusCountdownTimerRef.current) {
      clearInterval(focusCountdownTimerRef.current);
      focusCountdownTimerRef.current = null;
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch?.(() => {});
      }
    } catch {
      // ignore
    }
    suppressResolutionToastRef.current = true;
    clearAppState();
    const fresh = {
      ...DEFAULT_APP_STATE,
      firstVisitDate: getTodayStr(),
      manualWeeklyGoal: null,
      themeId: appState.themeId,
      fontId: appState.fontId,
    };
    setAppState(fresh);
    setFocusSession(createInitialFocusSession('Physics'));
    setLogPrefill(null);
    setResetConfirmOpen(false);
    setActiveTab('home');
  }, [appState.themeId, appState.fontId]);

  const handleAddStudyLog = useCallback(
    (entry) => {
      const rawSubject = String(entry.subject || '').trim();
      const matchedSubject =
        availableSubjects.find(
          (s) => s.toLowerCase() === rawSubject.toLowerCase()
        ) || rawSubject || availableSubjects[0] || 'Physics';

      const cleanEntry = {
        ...entry,
        subject: matchedSubject,
        loggedTime: entry.loggedTime || formatLocalTimeLabel(new Date()),
        id: entry.id || `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      applyXpAndBadges(
        (prev) => ({
          ...prev,
          studyLogs: [cleanEntry, ...(prev.studyLogs || [])],
        }),
        1,
        'Study entry logged (F1)',
        null,
        'mini'
      );
      setLogPrefill(null);
    },
    [applyXpAndBadges, availableSubjects]
  );

  const handleUpdateStudyLog = useCallback(
    (updatedEntry) => {
      applyXpAndBadges(
        (prev) => ({
          ...prev,
          studyLogs: (prev.studyLogs || []).map((log) =>
            log.id === updatedEntry.id ? { ...log, ...updatedEntry } : log
          ),
        }),
        0,
        ''
      );
    },
    [applyXpAndBadges]
  );

  const handleDeleteStudyLog = useCallback((logId) => {
    setAppState((prev) => ({
      ...prev,
      studyLogs: (prev.studyLogs || []).filter((l) => l.id !== logId),
    }));
  }, []);

  const handleAddCustomSubject = useCallback((subjectName) => {
    const trimmed = subjectName.trim();
    if (!trimmed) return;
    setAppState((prev) => {
      const current = prev.customSubjects || [];
      if (current.some((s) => s.toLowerCase() === trimmed.toLowerCase())) return prev;
      return {
        ...prev,
        customSubjects: [...current, trimmed],
      };
    });
  }, []);

  const handlePaintSlot = useCallback((dateStr, slotKey, activityObjOrNull) => {
    setAppState((prev) => {
      const daySlots = { ...(prev.hourlyPlan?.[dateStr] || {}) };
      if (!activityObjOrNull) {
        delete daySlots[slotKey];
      } else {
        daySlots[slotKey] = activityObjOrNull;
      }
      return {
        ...prev,
        hourlyPlan: {
          ...(prev.hourlyPlan || {}),
          [dateStr]: daySlots,
        },
      };
    });
  }, []);

  const handleAddPlanTask = useCallback((taskData) => {
    // Rule: Creating a task in Plan gives 0 XP!
    const newTask = {
      id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      subject: taskData.subject || 'Physics',
      title: taskData.title.trim(),
      stage: taskData.stage || 'Self Study',
      deadline: taskData.deadline || getTodayStr(),
      startTime: taskData.startTime || '',
      endTime: taskData.endTime || '',
      estMinutes: Number(taskData.estMinutes || 45),
      linkedChapterId: taskData.linkedChapterId || null,
      completed: false,
      xpAwarded: false,
    };
    setAppState((prev) => ({
      ...prev,
      plannerTasks: [newTask, ...(prev.plannerTasks || [])],
    }));
  }, []);

  const handleTogglePlanTask = useCallback(
    (taskId) => {
      const targetTask = (appState.plannerTasks || []).find((t) => t.id === taskId);
      if (!targetTask) return;

      const becomingCompleted = !targetTask.completed;
      const canAwardTaskXp = becomingCompleted && !targetTask.xpAwarded;
      let earnedXp = canAwardTaskXp ? 5 : 0;
      let reason = canAwardTaskXp ? 'Planned task completed' : '';
      let bonusEarned = false;

      const bonusList = Array.isArray(appState.dailyAllTasksBonusDates)
        ? appState.dailyAllTasksBonusDates
        : [];

      if (becomingCompleted) {
        const dayTasks = (appState.plannerTasks || []).filter(
          (t) => t.deadline === targetTask.deadline
        );
        const allOthersDone = dayTasks.every(
          (t) => t.id === taskId || Boolean(t.completed)
        );
        const alreadyBonus = bonusList.includes(targetTask.deadline);
        if (dayTasks.length > 0 && allOthersDone && !alreadyBonus) {
          earnedXp += 10;
          bonusEarned = true;
          reason = 'All tasks for day completed (+10 Bonus!)';
        }
      }

      applyXpAndBadges(
        (prev) => {
          const nextTasks = (prev.plannerTasks || []).map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  completed: becomingCompleted,
                  xpAwarded: t.xpAwarded || becomingCompleted,
                }
              : t
          );

          const nextProgress = { ...(prev.syllabusProgress || {}) };
          if (targetTask.linkedChapterId && becomingCompleted) {
            nextProgress[targetTask.linkedChapterId] = true;
          }

          const prevBonusList = Array.isArray(prev.dailyAllTasksBonusDates)
            ? prev.dailyAllTasksBonusDates
            : [];
          const nextBonusDates = bonusEarned
            ? [...prevBonusList, targetTask.deadline]
            : prevBonusList;

          return {
            ...prev,
            plannerTasks: nextTasks,
            syllabusProgress: nextProgress,
            dailyAllTasksBonusDates: nextBonusDates,
          };
        },
        earnedXp,
        reason,
        bonusEarned
          ? {
              title: 'ALL DAILY TASKS COMPLETE!',
              subtitle: `You finished every planned task for ${targetTask.deadline}!`,
              xpAmount: earnedXp,
            }
          : null,
        bonusEarned ? 'mega' : becomingCompleted ? 'mini' : null
      );
    },
    [appState.plannerTasks, appState.dailyAllTasksBonusDates, applyXpAndBadges]
  );

  const handleDeletePlanTask = useCallback((taskId) => {
    setAppState((prev) => ({
      ...prev,
      plannerTasks: (prev.plannerTasks || []).filter((t) => t.id !== taskId),
    }));
  }, []);

  const handleAddCustomActivity = useCallback((activityObj) => {
    setAppState((prev) => ({
      ...prev,
      customActivities: [...(prev.customActivities || []), activityObj],
    }));
  }, []);

  const handleCompleteMock = useCallback(
    ({ subject, title, durationMins, marksObtained, totalMarks, improvementNote, saveToMistake }) => {
      const mockEntry = {
        id: `mock_${Date.now()}`,
        date: getTodayStr(),
        subject,
        title: title.trim() || `${subject} Mock (${durationMins}m)`,
        durationMins,
        marksObtained: Number(marksObtained),
        totalMarks: Number(totalMarks),
        improvementNote: improvementNote.trim(),
        createdAt: Date.now(),
      };

      applyXpAndBadges(
        (prev) => {
          let nextMistakes = prev.mistakes || [];
          if (saveToMistake && improvementNote.trim()) {
            const mockMistake = {
              id: `mis_mock_${Date.now()}`,
              source: 'mock',
              pyqId: null,
              subject,
              chapter: title.trim() || `${subject} Mock Test`,
              question: `Mock Reflection (${marksObtained}/${totalMarks}) — Area flagged for revision`,
              options: [],
              correctIndex: -1,
              userAnswerText: `${marksObtained}/${totalMarks} marks`,
              correctAnswerText: `Target improvement`,
              conceptFix: improvementNote.trim(),
              mastered: false,
              xpAwarded: false,
              createdAt: Date.now(),
            };
            nextMistakes = [mockMistake, ...nextMistakes];
          }

          return {
            ...prev,
            mockResults: [mockEntry, ...(prev.mockResults || [])],
            mistakes: nextMistakes,
          };
        },
        20,
        'Mock Test completed (+20 XP)',
        {
          title: 'MOCK TEST COMPLETED!',
          subtitle: `${mockEntry.title} • Scored ${marksObtained}/${totalMarks}. Keep pushing!`,
          xpAmount: 20,
        },
        'mega'
      );
    },
    [applyXpAndBadges]
  );

  // Syllabus + PYQ + Mistake Notebook Handlers
  const handleToggleSyllabusChapter = useCallback(
    (chapterId) => {
      const becomingChecked = !appState.syllabusProgress?.[chapterId];
      setAppState((prev) => ({
        ...prev,
        syllabusProgress: {
          ...(prev.syllabusProgress || {}),
          [chapterId]: !prev.syllabusProgress?.[chapterId],
        },
      }));
      if (becomingChecked) {
        triggerCelebration('mini');
      }
    },
    [appState.syllabusProgress, triggerCelebration]
  );

  const handleToggleChapterStage = useCallback(
    (chapterId, stageKey) => {
      const prevStages = appState.chapterTrackerStages?.[chapterId] || {};
      const becomingChecked = !prevStages[stageKey];
      const nextStages = {
        ...prevStages,
        [stageKey]: becomingChecked,
      };
      const allSixChecked = ['lecture', 'module', 'dpp', 'pyqs', 'rev1', 'rev2'].every(
        (k) => Boolean(nextStages[k])
      );

      setAppState((prev) => ({
        ...prev,
        chapterTrackerStages: {
          ...(prev.chapterTrackerStages || {}),
          [chapterId]: nextStages,
        },
        syllabusProgress: {
          ...(prev.syllabusProgress || {}),
          [chapterId]: allSixChecked ? true : Boolean(prev.syllabusProgress?.[chapterId]),
        },
      }));
      if (becomingChecked) {
        triggerCelebration('mini');
      }
    },
    [appState.chapterTrackerStages, triggerCelebration]
  );

  const handleResetSyllabusToDefault = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      customSyllabus: null,
    }));
  }, []);

  const handleAddSyllabusChapter = useCallback((item) => {
    setAppState((prev) => {
      const current =
        Array.isArray(prev.customSyllabus) && prev.customSyllabus.length > 0
          ? prev.customSyllabus
          : getSyllabusForProfile(prev.profile.examStream, prev.profile.studentClass);
      const newChapter = {
        id: `syl_${Date.now()}`,
        subject: item.subject,
        chapter: item.chapter.trim(),
        priority: item.priority || 'High',
        estMinutes: Number(item.estMinutes || 45),
      };
      return {
        ...prev,
        customSyllabus: [newChapter, ...current],
      };
    });
  }, []);

  const handleEditSyllabusChapter = useCallback((chapterId, updatedFields) => {
    setAppState((prev) => {
      const current =
        Array.isArray(prev.customSyllabus) && prev.customSyllabus.length > 0
          ? prev.customSyllabus
          : getSyllabusForProfile(prev.profile.examStream, prev.profile.studentClass);
      return {
        ...prev,
        customSyllabus: current.map((ch) =>
          ch.id === chapterId ? { ...ch, ...updatedFields } : ch
        ),
      };
    });
  }, []);

  const handleDeleteSyllabusChapter = useCallback((chapterId) => {
    setAppState((prev) => {
      const current =
        Array.isArray(prev.customSyllabus) && prev.customSyllabus.length > 0
          ? prev.customSyllabus
          : getSyllabusForProfile(prev.profile.examStream, prev.profile.studentClass);
      return {
        ...prev,
        customSyllabus: current.filter((ch) => ch.id !== chapterId),
      };
    });
  }, []);

  const handlePlanChapterWithTime = useCallback(
    ({ chapterObj, dateStr, startTime, endTime }) => {
      const [sh, sm] = startTime.split(':').map(Number);
      const [eh, em] = endTime.split(':').map(Number);
      const startTotal = sh * 60 + sm;
      const endTotal = eh * 60 + em;
      const estMins = Math.max(30, endTotal - startTotal);

      setAppState((prev) => {
        const newTask = {
          id: `syl_task_${Date.now()}`,
          subject: chapterObj.subject,
          title: chapterObj.chapter,
          stage: 'Self Study',
          deadline: dateStr,
          startTime,
          endTime,
          estMinutes: estMins,
          linkedChapterId: chapterObj.id,
          completed: false,
          xpAwarded: false,
        };

        // Paint matching 30-min slots on hourlyPlan grid
        const daySlots = { ...(prev.hourlyPlan?.[dateStr] || {}) };
        for (let m = startTotal; m < endTotal; m += 30) {
          const slotIdx = Math.floor(m / 30);
          if (slotIdx >= 0 && slotIdx < 48) {
            daySlots[String(slotIdx)] = {
              id: 'self_study',
              label: 'Self Study',
              color: '#3B82F6',
            };
          }
        }

        return {
          ...prev,
          plannerTasks: [newTask, ...(prev.plannerTasks || [])],
          hourlyPlan: {
            ...(prev.hourlyPlan || {}),
            [dateStr]: daySlots,
          },
        };
      });
    },
    []
  );

  const handleRecordPyqAttempt = useCallback(
    (questionObj, selectedIndex, isCorrect) => {
      const prevRecord = appState.solvedPyqs?.[questionObj.id];
      const xpToAward = isCorrect ? (prevRecord?.correct ? 0 : 2) : -1;

      applyXpAndBadges(
        (prev) => {
          const prevEntry = prev.solvedPyqs?.[questionObj.id];
          const prevNet =
            typeof prevEntry?.netXp === 'number'
              ? prevEntry.netXp
              : prevEntry
              ? prevEntry.correct
                ? 2
                : -1
              : 0;
          const nextSolved = {
            ...(prev.solvedPyqs || {}),
            [questionObj.id]: {
              correct: isCorrect,
              difficulty: questionObj.difficulty,
              subject: questionObj.subject,
              chapter: questionObj.chapter,
              netXp: prevNet + xpToAward,
            },
          };

          let nextMistakes = [...(prev.mistakes || [])];
          if (!isCorrect) {
            const existsIdx = nextMistakes.findIndex(
              (m) => m.pyqId === questionObj.id
            );
            const mistakeRecord = {
              id: existsIdx >= 0 ? nextMistakes[existsIdx].id : `mis_${Date.now()}`,
              source: 'pyq',
              pyqId: questionObj.id,
              subject: questionObj.subject,
              chapter: questionObj.chapter,
              question: questionObj.question,
              options: questionObj.options,
              correctIndex: questionObj.correctIndex,
              userAnswerText: questionObj.options?.[selectedIndex] || 'Incorrect',
              correctAnswerText:
                questionObj.options?.[questionObj.correctIndex] || '',
              conceptFix: questionObj.explanation || '',
              mastered: false,
              xpAwarded: existsIdx >= 0 ? nextMistakes[existsIdx].xpAwarded : false,
              createdAt: Date.now(),
            };
            if (existsIdx >= 0) {
              nextMistakes[existsIdx] = mistakeRecord;
            } else {
              nextMistakes = [mistakeRecord, ...nextMistakes];
            }
          }

          return {
            ...prev,
            solvedPyqs: nextSolved,
            mistakes: nextMistakes,
          };
        },
        xpToAward,
        xpToAward > 0
          ? `PYQ ${questionObj.difficulty} solved`
          : xpToAward < 0
          ? `PYQ ${questionObj.difficulty} wrong`
          : '',
        null,
        isCorrect ? 'mini' : null
      );
    },
    [appState.solvedPyqs, applyXpAndBadges]
  );

  const handleRetryMistakeSuccess = useCallback(
    (mistakeId) => {
      const target = (appState.mistakes || []).find((m) => m.id === mistakeId);
      if (!target) return;
      const shouldAward = !target.xpAwarded;

      applyXpAndBadges(
        (prev) => {
          const nextMistakes = (prev.mistakes || []).map((m) =>
            m.id === mistakeId
              ? { ...m, mastered: true, xpAwarded: true }
              : m
          );
          const nextSolved = { ...(prev.solvedPyqs || {}) };
          if (target.pyqId && nextSolved[target.pyqId]) {
            nextSolved[target.pyqId] = {
              ...nextSolved[target.pyqId],
              correct: true,
            };
          }
          return {
            ...prev,
            mistakes: nextMistakes,
            solvedPyqs: nextSolved,
          };
        },
        shouldAward ? 2 : 0,
        shouldAward ? 'Mistake mastered (+2 XP)' : '',
        null,
        'mini'
      );
    },
    [appState.mistakes, applyXpAndBadges]
  );

  // =========================================================================
  // GLOBAL NAVIGATION HELPERS
  // =========================================================================

  const handleQuickLaunchFocus = useCallback(
    ({ subject, topic, minutes = 25, activityTag = 'Self Study', linkedTaskId = null, linkedChapterId = null }) => {
      if (focusSession.active && focusSession.locked) {
        showLockToast('Strict Lock active — finish current sprint first.');
        return;
      }
      setFocusSession((prev) => ({
        ...prev,
        active: false,
        paused: false,
        completedStage: false,
        subject: subject || availableSubjects[0] || 'Physics',
        topic: topic || '',
        activityTag,
        durationMins: minutes,
        secondsLeft: minutes * 60,
        endTimestamp: null,
        linkedTaskId,
        linkedChapterId,
      }));
      setActiveTab('focus');
    },
    [focusSession.active, focusSession.locked, availableSubjects, showLockToast]
  );

  const handlePinBadge = useCallback((badgeId) => {
    setAppState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        pinnedBadgeId: prev.profile.pinnedBadgeId === badgeId ? '' : badgeId,
      },
    }));
  }, []);

  const currentThemeObj =
    THEME_OPTIONS.find((t) => t.id === appState.themeId) || THEME_OPTIONS[0];
  const isLightTheme = currentThemeObj.mode === 'light';

  const formatMmSs = (totalSecs) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ss-bg)] text-[var(--ss-text)] transition-colors duration-200 overflow-x-clip">
      {/* =================================================================
          STICKY TOP BAR (z-50 SOLID/BACKDROP SO ZERO OVERLAP ON SCROLL)
      ================================================================= */}
      <header
        ref={headerRef}
        className="sticky top-0 z-50 border-b border-[var(--ss-border)] bg-[var(--ss-surface)]/95 backdrop-blur-md"
      >
        <div className="max-w-[1600px] mx-auto px-3 sm:px-5">
          {/* Row 1: Brand + Controls */}
          <div className="min-h-[54px] py-2 sm:py-2.5 flex items-center justify-between gap-2 flex-wrap">
            {/* Left: Brand + Sidebar Collapse Pill */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setAppState((prev) => ({
                    ...prev,
                    sidebarCollapsed: !prev.sidebarCollapsed,
                  }))
                }
                title={
                  appState.sidebarCollapsed
                    ? 'Show navigation sidebar'
                    : 'Collapse navigation sidebar'
                }
                className="hidden md:inline-flex items-center justify-center h-9 px-2.5 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] text-slate-500 hover:text-indigo-500 hover:border-indigo-400 transition-colors cursor-pointer"
                aria-label="Toggle navigation sidebar"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleNavigateTab('home')}
                className="flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer"
              >
                <BrandLogo size={34} />
                <div className="leading-tight">
                  <div className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                    StudySprint
                  </div>
                  <div className="text-xs font-semibold text-indigo-500 hidden sm:block">
                    IAIB Smart Planner
                  </div>
                </div>
              </button>
            </div>

            {/* Right: Live Floating Focus Pill + Glowing XP Bar + Theme + Demo/Reset + Profile */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end">
              {/* Persistent Live Floating Focus Pill when running on another tab */}
              {focusSession.active && activeTab !== 'focus' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('focus')}
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 text-xs font-bold shadow-lg shadow-emerald-600/30 animate-pulse cursor-pointer min-h-[34px] sm:min-h-[38px]"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-200" />
                  <span className="font-mono font-extrabold">
                    Focus {formatMmSs(focusSession.secondsLeft)}
                  </span>
                  <span className="hidden sm:inline">• Return</span>
                </button>
              )}

              {/* Lucrative Top Glowing XP Bar */}
              <div
                id="tour-xp-bar"
                data-tour="xp-bar"
                className="relative flex items-center gap-1.5 sm:gap-2 rounded-2xl border border-amber-400/25 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-purple-500/10 px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-sm"
              >
                <span className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-mono text-xs font-extrabold px-1.5 sm:px-2 py-0.5 shadow">
                  Lv.{gamification.level}
                </span>
                <div className="hidden sm:flex flex-col w-24">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="font-mono text-amber-600 dark:text-amber-300">
                      {appState.xp} XP
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-0.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-500 transition-all duration-500"
                      style={{
                        width: `${Math.round((gamification.xpIntoLevel / Math.max(1, gamification.xpPerLevel || 100)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="sm:hidden font-mono text-xs font-extrabold text-amber-500">
                  {appState.xp} XP
                </span>
                <button
                  type="button"
                  onClick={() => setXpManualOpen(true)}
                  className="inline-flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                  title="Open XP Rules & Strict Focus Manual"
                  aria-label="Open XP Rules Manual"
                >
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                {/* Floating +XP / -XP Burst Toast */}
                {xpToast && (
                  <div
                    className={`absolute -bottom-9 right-0 whitespace-nowrap rounded-full text-white font-mono text-xs font-extrabold px-3 py-1 shadow-xl animate-bounce z-50 ${
                      xpToast.amount < 0 ? 'bg-rose-600' : 'bg-emerald-600'
                    }`}
                  >
                    {xpToast.amount > 0 ? `+${xpToast.amount}` : xpToast.amount} XP • {xpToast.reason}
                  </div>
                )}
              </div>

              {/* Quick Day / Night Theme Toggle */}
              <button
                type="button"
                onClick={() =>
                  setAppState((prev) => ({
                    ...prev,
                    themeId: isLightTheme ? 'midnight-obsidian' : 'crisp-daylight',
                  }))
                }
                className="inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] text-slate-600 dark:text-amber-300 hover:border-indigo-400 cursor-pointer"
                title={isLightTheme ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                aria-label="Toggle Light or Dark Theme"
              >
                {isLightTheme ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              {/* Manual Load Demo Data Button */}
              <button
                type="button"
                onClick={handleLoadRiyaDemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/10 hover:bg-indigo-500/20 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-bold text-indigo-600 dark:text-indigo-300 cursor-pointer min-h-[36px] sm:min-h-[40px]"
                title="Manually load Riya's fictional demo week"
              >
                <Database className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Load Demo Data (Riya's Week)</span>
                <span className="md:hidden">Demo</span>
              </button>

              {/* Manual Reset to Zero Button */}
              <button
                type="button"
                onClick={() => setResetConfirmOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-rose-400 hover:text-rose-500 px-2 sm:px-2.5 py-1.5 sm:py-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer min-h-[36px] sm:min-h-[40px]"
                title="Reset entire app back to True Zero State"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Reset to Zero</span>
              </button>

              {/* Top-Right Profile Avatar Button -> Opens Full Profile & Avatar Customizer */}
              <button
                type="button"
                id="tour-profile-btn"
                onClick={() => handleNavigateTab('profile')}
                className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-2xl border px-2 sm:px-2.5 py-1 transition-all cursor-pointer min-h-[36px] sm:min-h-[40px] ${
                  activeTab === 'profile'
                    ? 'border-indigo-500 bg-indigo-600/15 ring-2 ring-indigo-500/30'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400'
                }`}
                title="Edit Avatar"
              >
                <AvatarCanvas config={appState.profile.avatarConfig} size="xs" />
                <span className="text-xs font-bold max-w-[60px] sm:max-w-[90px] truncate">
                  {appState.profile.name || 'Student'}
                </span>
                <PenLine className="w-3.5 h-3.5 text-indigo-400 shrink-0 hidden sm:inline" />
              </button>
            </div>
          </div>

          {/* Row 2: Unclipped F1-F6 Shortcut Keys Bar */}
          <div className="py-1.5 border-t border-[var(--ss-border)]/50 flex items-center justify-between gap-3">
            <nav
              id="tour-fkeys"
              aria-label="Function Key Shortcuts F1 to F6"
              className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {SHORTCUT_ITEMS.map((item) => {
                const isCurrent =
                  activeTab === item.tab &&
                  (item.tab !== 'log' || logFocusSignal.type === item.signal);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      handleNavigateTab(item.tab);
                      if (item.tab === 'log' && !(focusSession.active && focusSession.locked)) {
                        setLogFocusSignal({ id: Date.now(), type: item.signal });
                      }
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer min-h-[34px] ${
                      isCurrent
                        ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                        : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-extrabold px-1.5 py-0.5 rounded ${
                        isCurrent
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      }`}
                    >
                      {item.key}
                    </span>
                    <span>{item.label}</span>
                    {item.key === 'F6' && totalAlertsCount > 0 && (
                      <span
                        className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-xs font-extrabold leading-none text-white ${
                          hasCriticalAlert ? 'bg-rose-500' : 'bg-amber-500 text-slate-950'
                        }`}
                      >
                        {totalAlertsCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 shrink-0">
              <span>Shortcuts:</span>
              <span className="font-mono text-indigo-400">F1–F6</span>
            </span>
          </div>
        </div>
      </header>

      {/* Instant Alert Cleared Toast */}
      {alertClearedToast && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[95] flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-950/95 text-emerald-100 px-5 py-3 text-sm font-extrabold shadow-2xl animate-pop-scale"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{alertClearedToast}</span>
        </div>
      )}

      {/* Strict Lock / System Notification Toast */}
      {lockToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[90] flex items-center gap-2 rounded-2xl border border-rose-400 bg-rose-950/95 text-rose-100 px-4 py-2.5 text-sm font-bold shadow-2xl">
          <Lock className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{lockToast}</span>
        </div>
      )}

      {/* =================================================================
          WORKSPACE SHELL: LEFT VERTICAL RAIL + FULL MAIN AREA
      ================================================================= */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Desktop Left Navigation Rail (Vertically centered + Settings pinned mt-auto) */}
        <aside
          id="tour-sidebar"
          data-tour="sidebar"
          style={{
            top: `${headerHeight}px`,
            height: `calc(100vh - ${headerHeight}px)`,
          }}
          className={`hidden md:flex flex-col shrink-0 border-r border-[var(--ss-border)] bg-[var(--ss-surface)]/85 backdrop-blur-sm transition-all duration-300 sticky ${
            appState.sidebarCollapsed ? 'w-14 px-1.5 py-3' : 'w-24 px-2.5 py-4'
          }`}
        >
          {/* Sleek Horizontal Three-Dot Pill Toggle at Top */}
          <div className="flex justify-center mb-2">
            <button
              type="button"
              onClick={() =>
                setAppState((prev) => ({
                  ...prev,
                  sidebarCollapsed: !prev.sidebarCollapsed,
                }))
              }
              className="inline-flex items-center justify-center rounded-full border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400 px-3 py-1.5 text-slate-500 hover:text-indigo-500 transition-all cursor-pointer"
              title={
                appState.sidebarCollapsed
                  ? 'Reveal navigation menu'
                  : 'Hide navigation options to focus'
              }
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          {!appState.sidebarCollapsed ? (
            <>
              {/* Vertically Centered Circular Nav Icons */}
              <div className="flex-1 flex flex-col justify-center gap-1.5 overflow-y-auto no-scrollbar py-2">
                {MAIN_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  const lockedDisabled =
                    focusSession.active && focusSession.locked && item.id !== 'focus';
                  const navDataTour =
                    item.id === 'focus'
                      ? 'focus-nav'
                      : item.id === 'log'
                      ? 'log-nav'
                      : item.id === 'plan'
                      ? 'plan-nav'
                      : item.id === 'alerts'
                      ? 'alerts-nav'
                      : undefined;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-tour={navDataTour}
                      onClick={() => handleNavigateTab(item.id)}
                      className={`group relative flex flex-col items-center justify-center rounded-2xl py-2 px-1 transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/30 scale-[1.03]'
                          : lockedDisabled
                          ? 'opacity-40 cursor-not-allowed text-slate-400'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-[var(--ss-surface-2)] hover:scale-105 hover:text-indigo-400'
                      }`}
                    >
                      <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                      <span className="mt-1 text-xs font-bold leading-none">
                        {item.label}
                      </span>
                      {item.id === 'alerts' && totalAlertsCount > 0 && (
                        <span
                          className={`absolute top-1 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full font-mono text-xs font-extrabold flex items-center justify-center text-white shadow ${
                            hasCriticalAlert ? 'bg-rose-500' : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {totalAlertsCount}
                        </span>
                      )}
                      {item.id === 'focus' && focusSession.active && (
                        <span className="absolute top-1.5 right-2.5 h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Pinned Bottom-Left Settings Gear Icon */}
              <div className="mt-auto pt-2 border-t border-[var(--ss-border)]">
                <button
                  type="button"
                  onClick={() => handleNavigateTab('settings')}
                  className={`w-full group flex flex-col items-center justify-center rounded-2xl py-2.5 px-1 transition-all cursor-pointer ${
                    activeTab === 'settings'
                      ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-[var(--ss-surface-2)] hover:text-indigo-500 hover:scale-105'
                  }`}
                  title="Themes, Fonts & Setup"
                >
                  <Settings className="w-6 h-6 transition-transform group-hover:rotate-45" />
                  <span className="mt-1 text-xs font-bold leading-none">Settings</span>
                </button>
              </div>
            </>
          ) : (
            /* Collapsed Distraction-Free Rail */
            <div className="flex-1 flex flex-col items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigateTab('focus')}
                className={`h-10 w-10 rounded-xl flex items-center justify-center cursor-pointer ${
                  activeTab === 'focus'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-[var(--ss-surface-2)] text-emerald-500'
                }`}
                title="Focus Mode"
              >
                <Timer className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleNavigateTab('settings')}
                className="mt-auto h-10 w-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-indigo-500 cursor-pointer"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          )}
        </aside>

        {/* Main Workspace — NO z-index trap so overlays/modals stack cleanly over header */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 pb-32 md:pb-12">
          {activeTab === 'home' && (
            <DashboardTab
              profile={appState.profile}
              studyLogs={appState.studyLogs}
              plannerTasks={appState.plannerTasks}
              weeklyStats={weeklyStats}
              ringStrip={ringStrip}
              weakestAnalysis={weakestAnalysis}
              streak={focusStreak}
              xp={appState.xp}
              level={gamification.level}
              earnedBadgesCount={gamification.earnedBadges.length}
              streakMilestones={appState.streakMilestones}
              firstVisitDate={appState.firstVisitDate || todayStr}
              weekPlan={weekPlan}
              onUpdateWeeklyGoal={(hrs) =>
                setAppState((prev) => ({
                  ...prev,
                  manualWeeklyGoal: hrs,
                }))
              }
              onQuickStartFocus={() => handleNavigateTab('focus')}
              onLaunchChapterFocus={(subject, chapter) =>
                handleQuickLaunchFocus({ subject, topic: chapter, minutes: 45 })
              }
              onNavigateTab={handleNavigateTab}
              onOpenCurious={() => setCuriousChatOpen(true)}
            />
          )}

          {activeTab === 'focus' && (
            <FocusTab
              focusSession={focusSession}
              subjects={availableSubjects}
              plannerTasks={appState.plannerTasks}
              dailyTargetHours={appState.profile.dailyTargetHours}
              studyLogs={appState.studyLogs}
              xp={appState.xp}
              profile={appState.profile}
              todayStr={todayStr}
              onUpdateFocusSetup={handleUpdateFocusSetup}
              onStartFocus={handleStartFocus}
              onPauseToggle={handlePauseToggle}
              onCompleteFocusEarly={handleCompleteFocusEarly}
              onRequestQuitFocus={handleRequestQuitFocus}
              onDismissCheatWarning={handleDismissCheatWarning}
              onConfirmQuitZeroXp={handleConfirmQuitZeroXp}
              onSaveDeskPolaroid={handleSaveDeskPolaroid}
              onSaveDailyQuote={handleSaveDailyQuote}
              onContinueToLog={handleContinueToLog}
              onResetFocusCompletion={handleResetFocusCompletion}
            />
          )}

          {activeTab === 'log' && (
            <StudyLogTab
              studyLogs={appState.studyLogs}
              mockResults={appState.mockResults}
              subjects={availableSubjects}
              prefillData={logPrefill}
              focusSignal={logFocusSignal}
              onClearPrefill={() => setLogPrefill(null)}
              onAddLog={handleAddStudyLog}
              onUpdateLog={handleUpdateStudyLog}
              onDeleteLog={handleDeleteStudyLog}
              onAddCustomSubject={handleAddCustomSubject}
              onLaunchSubjectFocus={(subject) =>
                handleQuickLaunchFocus({ subject, topic: `${subject} Revision`, minutes: 25 })
              }
            />
          )}

          {activeTab === 'plan' && (
            <PlanTab
              hourlyPlan={appState.hourlyPlan}
              plannerTasks={appState.plannerTasks}
              customActivities={appState.customActivities}
              subjects={availableSubjects}
              dailyTargetHours={appState.profile.dailyTargetHours}
              onPaintSlot={handlePaintSlot}
              onAddTask={handleAddPlanTask}
              onToggleTask={handleTogglePlanTask}
              onDeleteTask={handleDeletePlanTask}
              onAddCustomActivity={handleAddCustomActivity}
              onLaunchFocusFromPlan={(task) =>
                handleQuickLaunchFocus({
                  subject: task.subject,
                  topic: task.title,
                  minutes: Math.min(360, Math.max(25, task.estMinutes || 45)),
                  linkedTaskId: task.id,
                  linkedChapterId: task.linkedChapterId || null,
                })
              }
              onClearDatePlan={(dateStr) =>
                setAppState((prev) => {
                  const nextPlan = { ...(prev.hourlyPlan || {}) };
                  delete nextPlan[dateStr];
                  return { ...prev, hourlyPlan: nextPlan };
                })
              }
            />
          )}

          {activeTab === 'achievements' && (
            <AchievementsTab
              xp={appState.xp}
              level={gamification.level}
              xpProgressPct={Math.round((gamification.xpIntoLevel / Math.max(1, gamification.xpPerLevel || 100)) * 100)}
              streak={focusStreak}
              gamification={gamification}
              deskPhotos={appState.deskPhotos}
              dailyQuotes={appState.dailyQuotes}
              studyLogs={appState.studyLogs}
              profile={appState.profile}
              pinnedBadgeId={appState.profile.pinnedBadgeId}
              onPinBadge={handlePinBadge}
              onSaveDailyQuote={handleSaveDailyQuote}
              onUpdateNotebookTitle={(title) =>
                setAppState((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, notebookCoverTitle: title.trim() || 'IIT JEE' },
                }))
              }
            />
          )}

          {activeTab === 'mocks' && (
            <MockArenaTab
              subjects={streamSubjects}
              mockResults={appState.mockResults}
              pyqs={pyqBankForStream}
              solvedPyqs={appState.solvedPyqs}
              onRecordPyqAttempt={handleRecordPyqAttempt}
              onTriggerCelebration={triggerCelebration}
              onCompleteMock={handleCompleteMock}
              onLogMockToStudyLog={(mock) => {
                setLogPrefill({
                  date: mock.date || getTodayStr(),
                  loggedTime: formatLocalTimeLabel(new Date()),
                  subject: mock.subject,
                  topic: mock.title,
                  minutes: String(mock.durationMins || 60),
                });
                setActiveTab('log');
              }}
            />
          )}

          {activeTab === 'pyq' && (
            <SyllabusPyqTab
              profile={appState.profile}
              subjects={streamSubjects}
              syllabusItems={syllabusItems}
              syllabusProgress={appState.syllabusProgress}
              chapterTrackerStages={appState.chapterTrackerStages}
              hasCustomSyllabus={Boolean(appState.customSyllabus)}
              plannerTasks={appState.plannerTasks}
              solvedPyqs={appState.solvedPyqs}
              mistakes={appState.mistakes}
              pyqs={pyqBankForStream}
              initialSubTab={pyqInitialSubTab}
              onClearInitialSubTab={() => setPyqInitialSubTab(null)}
              onToggleSyllabusChapter={handleToggleSyllabusChapter}
              onToggleChapterStage={handleToggleChapterStage}
              onAddSyllabusChapter={handleAddSyllabusChapter}
              onEditSyllabusChapter={handleEditSyllabusChapter}
              onDeleteSyllabusChapter={handleDeleteSyllabusChapter}
              onResetSyllabusToDefault={handleResetSyllabusToDefault}
              onPlanChapterWithTime={handlePlanChapterWithTime}
              onRecordPyqAttempt={handleRecordPyqAttempt}
              onRetryMistakeSuccess={handleRetryMistakeSuccess}
              onStartFocusFromChapter={(subject, chapter, linkedChapterId = null) =>
                handleQuickLaunchFocus({
                  subject,
                  topic: chapter,
                  minutes: 45,
                  linkedChapterId,
                })
              }
            />
          )}

          {activeTab === 'alerts' && (
            <AlertsNotesTab
              smartAlerts={smartAlerts}
              weeklyStats={weeklyStats}
              notificationsEnabled={appState.notificationsEnabled}
              onToggleNotifications={async () => {
                const perm = await requestNotificationPermission();
                setAppState((prev) => ({
                  ...prev,
                  notificationsEnabled: perm === 'granted' ? !prev.notificationsEnabled : false,
                }));
                if (perm === 'granted') {
                  sendBrowserNotification(
                    'StudySprint Alerts Active',
                    'You will receive live study inactivity & focus lock reminders.'
                  );
                }
              }}
              onQuickLogSubject={(subject) => {
                setLogPrefill({
                  date: getTodayStr(),
                  loggedTime: formatLocalTimeLabel(new Date()),
                  subject,
                  topic: `${subject} Recovery Revision`,
                  minutes: '30',
                });
                setActiveTab('log');
              }}
              onStartRescueSprint={(subject, topic = '') =>
                handleQuickLaunchFocus({
                  subject,
                  topic: topic || `${subject} 15m Rescue Sprint`,
                  minutes: 15,
                })
              }
              onRescheduleTask={(taskId, newDate) =>
                setAppState((prev) => ({
                  ...prev,
                  plannerTasks: (prev.plannerTasks || []).map((t) =>
                    t.id === taskId ? { ...t, deadline: newDate } : t
                  ),
                }))
              }
              onOpenMistakeNotebook={() => handleNavigateTab('pyq', 'mistakes')}
              onUpdateWeeklyGoal={(hrs) =>
                setAppState((prev) => ({
                  ...prev,
                  manualWeeklyGoal: hrs,
                }))
              }
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              profile={appState.profile}
              xp={appState.xp}
              xpHistory={appState.xpHistory}
              level={gamification.level}
              xpProgressPct={Math.round((gamification.xpIntoLevel / Math.max(1, gamification.xpPerLevel || 100)) * 100)}
              xpIntoLevel={gamification.xpIntoLevel}
              xpForNextLevel={gamification.xpPerLevel}
              streak={focusStreak}
              earnedBadges={gamification.earnedBadges}
              allBadges={gamification.badges}
              ringStrip={ringStrip}
              firstVisitDate={appState.firstVisitDate || todayStr}
              weekPlan={weekPlan}
              studyLogs={appState.studyLogs}
              pinnedBadgeId={appState.profile.pinnedBadgeId}
              onSaveProfileAndAvatar={(updatedProfileFields) =>
                setAppState((prev) => {
                  const nextClass =
                    updatedProfileFields.studentClass || prev.profile.studentClass;
                  const nextStream =
                    updatedProfileFields.examStream || prev.profile.examStream;
                  const trackChanged =
                    nextClass !== prev.profile.studentClass ||
                    nextStream !== prev.profile.examStream;
                  return {
                    ...prev,
                    customSyllabus: trackChanged ? null : prev.customSyllabus,
                    profile: {
                      ...prev.profile,
                      ...updatedProfileFields,
                    },
                  };
                })
              }
              onNavigateToAchievements={() => handleNavigateTab('achievements')}
              onBackHome={() => handleNavigateTab('home')}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              themeId={appState.themeId}
              fontId={appState.fontId}
              profile={appState.profile}
              onSelectTheme={(t) =>
                setAppState((prev) => ({ ...prev, themeId: t.id }))
              }
              onSelectFont={(f) =>
                setAppState((prev) => ({ ...prev, fontId: f.id }))
              }
              onOpenSetupWizard={() => setOnboardingOpen(true)}
              onOpenTour={() => setTourState({ open: true, mode: 'tour' })}
            />
          )}
        </main>
      </div>

      {/* =================================================================
          MOBILE BOTTOM NAVIGATION BAR (360px RESPONSIVE)
      ================================================================= */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--ss-border)] bg-[var(--ss-surface)]/95 backdrop-blur-md px-1.5 py-1.5"
      >
        <div className="flex items-center justify-between gap-0.5 overflow-x-auto no-scrollbar">
          {[...MAIN_NAV_ITEMS, { id: 'settings', label: 'Setup', icon: Settings }].map(
            (item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`flex-1 min-w-[52px] flex flex-col items-center justify-center rounded-xl py-1.5 px-1 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-500 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="mt-0.5 text-xs font-bold leading-none">
                    {item.label}
                  </span>
                </button>
              );
            }
          )}
        </div>
      </nav>

      {/* =================================================================
          RESET TO ZERO CONFIRMATION MODAL
      ================================================================= */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-rose-500/40 bg-[var(--ss-surface)] p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
                <ShieldAlert className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-extrabold">
                  Reset Everything to True Zero?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Clears all logs, XP, streaks, Polaroids, Mocks & Mistakes.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-xl border border-[var(--ss-border)] px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleResetAllToZero}
                className="rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px]"
              >
                Yes, Reset to Zero
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          ONBOARDING, CURIOUS GUIDE, SPOTLIGHT TOUR, XP MANUAL & BURST
      ================================================================= */}
      <OnboardingModal
        isOpen={onboardingOpen}
        initialProfile={appState.profile}
        onComplete={handleCompleteOnboarding}
        onSkip={handleSkipOnboarding}
        onLoadDemo={handleLoadRiyaDemo}
      />

      <CuriousTourOverlay
        isOpen={tourState.open}
        mode={tourState.mode}
        onNavigateTab={handleNavigateTab}
        onClose={() => {
          setTourState({ open: false, mode: 'tour' });
          setAppState((prev) => ({
            ...prev,
            profile: { ...prev.profile, tourSeen: true },
          }));
        }}
      />

      <CuriousGuide
        isOpen={curiousChatOpen}
        onToggle={() => setCuriousChatOpen((o) => !o)}
        profile={appState.profile}
        weeklyStats={weeklyStats}
        weakestAnalysis={weakestAnalysis}
        inactivityAlerts={inactivityAlertList}
        mistakes={appState.mistakes}
        xp={appState.xp}
        level={gamification.level}
        streak={focusStreak}
        onNavigateTab={handleNavigateTab}
        onLaunchFocus={(subject, topic) =>
          handleQuickLaunchFocus({ subject, topic, minutes: 25 })
        }
        onStartTour={() => {
          setCuriousChatOpen(false);
          setTourState({ open: true, mode: 'tour' });
        }}
        onStartSimulation={() => {
          setCuriousChatOpen(false);
          setTourState({ open: true, mode: 'simulation' });
        }}
      />

      <XpManualModal isOpen={xpManualOpen} onClose={() => setXpManualOpen(false)} />

      <CongratulationBurst
        celebration={celebration}
        userName={appState.profile.name || 'Student'}
        onClose={() => setCelebration(null)}
      />

      <StartCountdownOverlay
        isOpen={Boolean(focusSession.active && focusSession.countdownOpen)}
        label={focusSession.subject}
        sublabel={`${focusSession.durationMins}m Focus Sprint`}
        onSparkle={() => triggerCelebration('mini')}
        onComplete={handleFocusCountdownComplete}
      />

      <ConfettiBurst ref={confettiRef} />
    </div>
  );
}
