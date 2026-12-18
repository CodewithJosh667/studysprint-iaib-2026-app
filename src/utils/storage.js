import { getTodayStr } from './dateUtils';

const STORAGE_KEY = 'studysprint_iaib_2026_v4';

export const THEME_OPTIONS = [
  {
    id: 'midnight-obsidian',
    name: 'Midnight Obsidian',
    desc: 'Deep Charcoal + Electric Indigo',
    mode: 'dark',
    swatches: ['#0B0D14', '#141724', '#4F46E5'],
  },
  {
    id: 'aurora-forest',
    name: 'Aurora Forest',
    desc: 'Dark Emerald + Neon Mint',
    mode: 'dark',
    swatches: ['#041410', '#0A211B', '#10B981'],
  },
  {
    id: 'royal-violet',
    name: 'Royal Violet',
    desc: 'Deep Plum Obsidian + Purple Glow',
    mode: 'dark',
    swatches: ['#0C0818', '#17102B', '#A855F7'],
  },
  {
    id: 'solar-amber',
    name: 'Solar Amber Dark',
    desc: 'Warm Espresso Dark + Gold Accent',
    mode: 'dark',
    swatches: ['#140E07', '#21170B', '#F59E0B'],
  },
  {
    id: 'oceanic-slate',
    name: 'Oceanic Slate',
    desc: 'Abyssal Navy + Cyan Glow',
    mode: 'dark',
    swatches: ['#08131E', '#0F2032', '#0EA5E9'],
  },
  {
    id: 'crisp-daylight',
    name: 'Crisp Daylight',
    desc: 'Clean White + Slate / Indigo',
    mode: 'light',
    swatches: ['#F8FAFC', '#FFFFFF', '#4F46E5'],
  },
  {
    id: 'warm-parchment',
    name: 'Warm Parchment',
    desc: 'Soft Cream + Espresso Ink',
    mode: 'light',
    swatches: ['#FAF5EC', '#FFFDF9', '#9A3412'],
  },
];

export const FONT_OPTIONS = [
  { id: 'plus-jakarta', name: 'Plus Jakarta Sans', tag: 'Default Clean' },
  { id: 'outfit', name: 'Outfit', tag: 'Display Geometric' },
  { id: 'inter', name: 'Inter', tag: 'Crisp SaaS' },
  { id: 'space-grotesk', name: 'Space Grotesk', tag: 'Tech Bold' },
  { id: 'comic-sans', name: 'Comic Sans', tag: 'Playful Classic' },
];

export const DEFAULT_AVATAR_CONFIG = {
  mode: 'svg',
  customPhotoData: '',
  hairStyle: 'quiff',
  hatStyle: 'none',
  hairColor: '#EF4444',
  hatColor: '#334155',
  skinTone: '#F1C27D',
  eyeStyle: 'normal',
  browStyle: 'natural',
  mouthStyle: 'smile',
  outfitStyle: 'hoodie',
  outfitColor: '#1D4ED8',
  glassesStyle: 'none',
  bgColor: '#1E293B',
};

/**
 * TRUE ZERO-STATE INITIALIZATION:
 * Every first-time visitor starts with 0 XP, Level 1, 0 logs, 0 tasks, 0 badges, 0 desk photos, 0 mistakes.
 */
export const DEFAULT_APP_STATE = {
  theme: 'dark',
  themeId: 'midnight-obsidian',
  fontId: 'plus-jakarta',
  sidebarCollapsed: false,
  profile: {
    name: '',
    studentClass: 'Class 11',
    examStream: 'JEE',
    board: 'CBSE',
    targetYear: '2027',
    dailyTargetHours: 4,
    location: '',
    notebookCoverTitle: '',
    pinnedBadgeId: '',
    onboardingComplete: false,
    profileSetupXpAwarded: false,
    tourSeen: false,
    avatarConfig: DEFAULT_AVATAR_CONFIG,
  },
  xp: 0,
  xpHistory: [],
  unlockedBadgeIds: [],
  xpMilestoneReached: 0,
  firstVisitDate: getTodayStr(),
  manualWeeklyGoal: null,
  dailyAllTasksBonusDates: [],
  studyLogs: [],
  plannerTasks: [],
  recallItems: [],
  hourlyPlan: {},
  customActivities: [],
  customSubjects: [],
  deskPhotos: {},
  dailyQuotes: {},
  mockTests: [],
  mockResults: [],
  solvedPyqs: {},
  mistakes: [], // Auto Mistake Notebook: PYQ errors + Mock reflections
  customSyllabus: null,
  syllabusProgress: {},
  chapterTrackerStages: {},
  notificationsEnabled: false,
  dailyFocusSessionsCount: 0,
  streakMilestones: {},
};

const LEGACY_THEME_MAP = {
  'iaib-midnight': 'midnight-obsidian',
  'aurora-emerald': 'aurora-forest',
  'cyber-violet': 'royal-violet',
  'warm-paper': 'warm-parchment',
};

export function loadAppState() {
  const today = getTodayStr();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = { ...DEFAULT_APP_STATE, firstVisitDate: today };
      saveAppState(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const rawTheme =
      parsed.themeId ||
      (parsed.theme === 'light' ? 'crisp-daylight' : 'midnight-obsidian');
    const resolvedThemeId = LEGACY_THEME_MAP[rawTheme] || rawTheme;
    const resolvedFontId =
      parsed.fontId && FONT_OPTIONS.some((f) => f.id === parsed.fontId)
        ? parsed.fontId
        : 'plus-jakarta';

    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      themeId: resolvedThemeId,
      fontId: resolvedFontId,
      profile: {
        ...DEFAULT_APP_STATE.profile,
        ...(parsed.profile || {}),
        pinnedBadgeId: parsed.profile?.pinnedBadgeId || '',
        avatarConfig: {
          ...DEFAULT_AVATAR_CONFIG,
          ...(parsed.profile?.avatarConfig || {}),
        },
      },
      hourlyPlan: parsed.hourlyPlan || {},
      deskPhotos: parsed.deskPhotos || {},
      dailyQuotes: parsed.dailyQuotes || {},
      solvedPyqs: parsed.solvedPyqs || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      xpHistory: Array.isArray(parsed.xpHistory) ? parsed.xpHistory : [],
      chapterTrackerStages:
        parsed.chapterTrackerStages && typeof parsed.chapterTrackerStages === 'object'
          ? parsed.chapterTrackerStages
          : {},
      streakMilestones: parsed.streakMilestones || {},
      firstVisitDate: parsed.firstVisitDate || today,
      manualWeeklyGoal:
        parsed.manualWeeklyGoal !== undefined && parsed.manualWeeklyGoal !== null
          ? Number(parsed.manualWeeklyGoal) || null
          : null,
      dailyAllTasksBonusDates: Array.isArray(parsed.dailyAllTasksBonusDates)
        ? parsed.dailyAllTasksBonusDates
        : Object.keys(parsed.dailyAllTasksBonusDates || {}),
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : [],
    };
  } catch {
    return { ...DEFAULT_APP_STATE, firstVisitDate: today };
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearAppState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}
