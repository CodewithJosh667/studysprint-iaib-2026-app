/**
 * Exact Cheat-Proof XP & 9-Badge Engine with Live Progress Tracking
 */

/**
 * Exact Focus Sprint XP Rule:
 * - 25 min -> +10 XP
 * - 45 min -> +15 XP
 * - +5 XP per additional 15 mins (60m -> +20, 75m -> +25, 90m -> +30, etc.)
 * ONLY awarded when full timer completes.
 */
export function calculateFocusXp(minutes) {
  const m = Math.max(1, Math.round(Number(minutes) || 0));
  if (m < 25) return Math.max(1, Math.floor((m / 25) * 10));
  if (m < 45) return 10;
  return 15 + Math.floor((m - 45) / 15) * 5;
}

/**
 * Exact 9 Achievement Badges with live progress(ctx) for locked progress bars:
 * 1. Profile Initiated (+10 XP on setup)
 * 2. 50 XP Club
 * 3. 200 XP Elite
 * 4. Warrior Mode (4h/day)
 * 5. 5-Hour Milestone
 * 6. 3-Day Streak
 * 7. 6-Day Streak
 * 8. 7-Day Streak
 * 9. Polaroid Consistency (4+ desk photos)
 */
export const BADGE_DEFINITIONS = [
  {
    id: 'profile_initiated',
    title: 'Profile Initiated',
    desc: 'Complete study system setup (+10 XP one-time)',
    color: 'from-indigo-500 to-violet-600',
    glyph: '01',
    check: (ctx) => ctx.profileSetupDone,
    progress: (ctx) => ({
      current: ctx.profileSetupDone ? 1 : 0,
      target: 1,
      label: ctx.profileSetupDone ? '1 / 1 done' : '0 / 1 setup',
    }),
  },
  {
    id: 'xp_50',
    title: '50 XP Club',
    desc: 'Reach 50 total XP',
    color: 'from-amber-500 to-orange-600',
    glyph: '50',
    check: (ctx) => ctx.xp >= 50,
    progress: (ctx) => ({
      current: Math.min(50, ctx.xp),
      target: 50,
      label: `${Math.min(50, ctx.xp)} / 50 XP`,
    }),
  },
  {
    id: 'xp_200',
    title: '200 XP Elite',
    desc: 'Reach 200 total XP',
    color: 'from-rose-500 to-pink-600',
    glyph: '200',
    check: (ctx) => ctx.xp >= 200,
    progress: (ctx) => ({
      current: Math.min(200, ctx.xp),
      target: 200,
      label: `${Math.min(200, ctx.xp)} / 200 XP`,
    }),
  },
  {
    id: 'warrior_mode',
    title: 'Warrior Mode',
    desc: '4+ hours focused study in a single day',
    color: 'from-red-500 to-amber-600',
    glyph: '4H+',
    check: (ctx) => ctx.maxDailyMinutes >= 240,
    progress: (ctx) => ({
      current: Math.min(240, ctx.maxDailyMinutes),
      target: 240,
      label: `${Math.min(240, ctx.maxDailyMinutes)} / 240 mins`,
    }),
  },
  {
    id: 'five_hours',
    title: '5-Hour Milestone',
    desc: '5 total study hours logged',
    color: 'from-teal-500 to-emerald-600',
    glyph: '5H',
    check: (ctx) => ctx.totalMinutes >= 300,
    progress: (ctx) => ({
      current: Math.min(300, ctx.totalMinutes),
      target: 300,
      label: `${Math.min(300, ctx.totalMinutes)} / 300 mins`,
    }),
  },
  {
    id: 'streak_3',
    title: '3-Day Streak',
    desc: 'Study 3 consecutive days',
    color: 'from-orange-500 to-red-600',
    glyph: '3D',
    check: (ctx) => ctx.streak >= 3,
    progress: (ctx) => ({
      current: Math.min(3, ctx.streak),
      target: 3,
      label: `${Math.min(3, ctx.streak)} / 3 days`,
    }),
  },
  {
    id: 'streak_6',
    title: '6-Day Streak',
    desc: 'Reach a 6-day focus streak',
    color: 'from-fuchsia-500 to-pink-600',
    glyph: '6D',
    check: (ctx) => ctx.streak >= 6,
    progress: (ctx) => ({
      current: Math.min(6, ctx.streak),
      target: 6,
      label: `${Math.min(6, ctx.streak)} / 6 days`,
    }),
  },
  {
    id: 'streak_7',
    title: '7-Day Streak',
    desc: 'Maintain a 7-day study streak',
    color: 'from-amber-400 to-yellow-600',
    glyph: '7D',
    check: (ctx) => ctx.streak >= 7,
    progress: (ctx) => ({
      current: Math.min(7, ctx.streak),
      target: 7,
      label: `${Math.min(7, ctx.streak)} / 7 days`,
    }),
  },
  {
    id: 'polaroid_consistency',
    title: 'Polaroid Consistency',
    desc: '4+ authentic desk Polaroids saved on calendar',
    color: 'from-purple-500 to-indigo-600',
    glyph: '4P',
    check: (ctx) => ctx.deskPhotoCount >= 4,
    progress: (ctx) => ({
      current: Math.min(4, ctx.deskPhotoCount),
      target: 4,
      label: `${Math.min(4, ctx.deskPhotoCount)} / 4 photos`,
    }),
  },
];

export const DAILY_QUOTES = [
  {
    quote: 'Top of the week, easily. You are on a roll.',
    author: 'StudySprint Mindset',
  },
  {
    quote: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
  },
  {
    quote: 'Small daily improvements over time lead to stunning results.',
    author: 'Robin Sharma',
  },
  {
    quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
    author: 'James Clear',
  },
  {
    quote: 'Success is the sum of small efforts, repeated day in and day out.',
    author: 'Robert Collier',
  },
];

export function computeGamification({
  xp = 0,
  unlockedBadgeIds = [],
  studyLogs = [],
  deskPhotos = {},
  streak = 0,
  profileSetupDone = false,
}) {
  const dailyTotals = {};
  let totalMinutes = 0;

  studyLogs.forEach((l) => {
    const m = Number(l.minutes) || 0;
    totalMinutes += m;
    if (l.date) {
      dailyTotals[l.date] = (dailyTotals[l.date] || 0) + m;
    }
  });

  Object.entries(deskPhotos || {}).forEach(([dateStr, arr]) => {
    if (!Array.isArray(arr)) return;
    const slotMins = arr.reduce((sum, s) => sum + (Number(s.minutes) || 0), 0);
    dailyTotals[dateStr] = Math.max(dailyTotals[dateStr] || 0, slotMins);
  });

  const maxDailyMinutes = Object.values(dailyTotals).reduce(
    (max, m) => Math.max(max, m),
    0
  );

  const sessionsCount = studyLogs.length;
  const deskPhotoCount = Object.values(deskPhotos || {}).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : arr ? 1 : 0),
    0
  );

  const xpPerLevel = 100;
  const safeXp = Math.max(0, Math.round(Number(xp) || 0));
  const level = Math.floor(safeXp / xpPerLevel) + 1;
  const xpIntoLevel = safeXp % xpPerLevel;
  const xpToNextLevel = xpPerLevel - xpIntoLevel;

  const ctx = {
    xp: safeXp,
    level,
    streak,
    totalMinutes,
    maxDailyMinutes,
    sessionsCount,
    deskPhotoCount,
    profileSetupDone,
  };

  const unlockedSet = new Set(unlockedBadgeIds || []);
  const badges = BADGE_DEFINITIONS.map((b) => {
    const earned = unlockedSet.has(b.id) || b.check(ctx);
    const prog = b.progress(ctx);
    const pct = Math.min(100, Math.round((prog.current / Math.max(1, prog.target)) * 100));
    return { ...b, earned, progress: prog, progressPct: earned ? 100 : pct };
  });

  const earnedBadges = badges.filter((b) => b.earned);
  const newlyUnlockedBadges = badges.filter(
    (b) => b.earned && !unlockedSet.has(b.id)
  );

  return {
    xp: safeXp,
    level,
    xpPerLevel,
    xpIntoLevel,
    xpToNextLevel,
    badges,
    earnedBadges,
    newlyUnlockedBadges,
    totalMinutes,
    maxDailyMinutes,
    sessionsCount,
    deskPhotoCount,
  };
}

/**
 * Compresses any image File/Blob to <= 420px JPEG DataURL (quality 0.6)
 * so multi-slot desk photo albums stay well under localStorage quota.
 */
export function compressImageFileToDataUrl(file, maxWidth = 420, quality = 0.6) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(1, img.width));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function compressVideoFrameToDataUrl(videoEl, maxWidth = 420, quality = 0.6) {
  const vw = videoEl.videoWidth || 640;
  const vh = videoEl.videoHeight || 480;
  const scale = Math.min(1, maxWidth / Math.max(1, vw));
  const w = Math.round(vw * scale);
  const h = Math.round(vh * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(videoEl, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', quality);
}

export function formatSlotDurationLabel(minutes) {
  const mins = Math.max(1, Math.round(Number(minutes) || 0));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}
