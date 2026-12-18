import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  Camera,
  CheckCircle2,
  Flame,
  GraduationCap,
  ImagePlus,
  MapPin,
  Pin,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import AvatarCanvas from './AvatarCanvas';
import AvatarCustomizer from './AvatarCustomizer';
import RingCalendarStrip from './RingCalendarStrip';
import { formatMinutesAsHoursMins, getTodayStr } from '../utils/dateUtils';
import {
  BOARD_OPTIONS,
  CLASS_OPTIONS,
  formatTrackBadge,
  getTrackOptionsForClass,
  normalizeExamStreamForClass,
} from '../data/examBank';
import { compressGalleryAvatarImage } from '../utils/imageUtils';

export default function ProfileTab({
  profile,
  xp,
  xpHistory,
  level,
  xpProgressPct,
  xpIntoLevel,
  xpForNextLevel,
  streak,
  earnedBadges,
  allBadges,
  ringStrip,
  firstVisitDate,
  weekPlan,
  studyLogs,
  pinnedBadgeId,
  onSaveProfileAndAvatar,
  onNavigateToAchievements,
  onBackHome,
}) {
  const todayStr = getTodayStr();
  const [editingAvatar, setEditingAvatar] = useState(true);
  const [nameDraft, setNameDraft] = useState(profile.name || '');
  const [classDraft, setClassDraft] = useState(profile.studentClass || 'Class 11');
  const [streamDraft, setStreamDraft] = useState(() =>
    normalizeExamStreamForClass(profile.studentClass || 'Class 11', profile.examStream || 'JEE')
  );
  const [boardDraft, setBoardDraft] = useState(profile.board || 'CBSE');
  const [yearDraft, setYearDraft] = useState(profile.targetYear || '2027');
  const [locationDraft, setLocationDraft] = useState(profile.location || '');
  const [targetHoursDraft, setTargetHoursDraft] = useState(
    String(profile.dailyTargetHours || 2)
  );
  const [detailsError, setDetailsError] = useState('');
  const [detailsSaved, setDetailsSaved] = useState(false);
  const [galleryError, setGalleryError] = useState('');

  const heroGalleryInputRef = useRef(null);
  const formGalleryInputRef = useRef(null);

  useEffect(() => {
    const cls = profile.studentClass || 'Class 11';
    setNameDraft(profile.name || '');
    setClassDraft(cls);
    setStreamDraft(normalizeExamStreamForClass(cls, profile.examStream || 'JEE'));
    setBoardDraft(profile.board || 'CBSE');
    setYearDraft(profile.targetYear || '2027');
    setLocationDraft(profile.location || '');
    setTargetHoursDraft(String(profile.dailyTargetHours || 2));
  }, [profile]);

  const totalMinutesAllTime = (studyLogs || []).reduce(
    (s, l) => s + Number(l.minutes || 0),
    0
  );

  const xpGainedToday = (xpHistory || [])
    .filter((entry) => entry.date === todayStr)
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

  const latestXpGain = (xpHistory || [])[0] || null;
  const trackOptions = getTrackOptionsForClass(classDraft);
  const trackDisplay = formatTrackBadge(profile.examStream, profile.studentClass);

  const pinnedBadge =
    (allBadges || []).find((b) => b.id === pinnedBadgeId && b.earned) || null;

  const handleDirectGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setGalleryError('');
    try {
      const dataUrl = await compressGalleryAvatarImage(file);
      onSaveProfileAndAvatar({
        avatarConfig: {
          ...(profile.avatarConfig || {}),
          mode: 'photo',
          customPhotoData: dataUrl,
        },
      });
      setDetailsSaved(true);
      setTimeout(() => setDetailsSaved(false), 2500);
    } catch (err) {
      setGalleryError(err?.message || 'Could not load selected image.');
    } finally {
      e.target.value = '';
    }
  };

  const handleSaveDetails = (e) => {
    e.preventDefault();
    const trimmedName = nameDraft.trim();
    const hrsNum = Number(targetHoursDraft);
    if (!trimmedName) {
      setDetailsError('Student name cannot be blank.');
      return;
    }
    if (!targetHoursDraft.trim() || Number.isNaN(hrsNum) || hrsNum < 0.5 || hrsNum > 16) {
      setDetailsError(
        'You are giving invalid input: Daily target must be between 0.5 and 16 hours.'
      );
      return;
    }
    setDetailsError('');
    onSaveProfileAndAvatar({
      name: trimmedName,
      studentClass: classDraft,
      examStream: normalizeExamStreamForClass(classDraft, streamDraft),
      board: boardDraft,
      targetYear: yearDraft,
      location: locationDraft.trim(),
      dailyTargetHours: Math.round(hrsNum * 10) / 10,
    });
    setDetailsSaved(true);
    setTimeout(() => setDetailsSaved(false), 2500);
  };

  return (
    <div id="tour-profile" className="space-y-6">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400 px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
      </div>

      {/* Full-Workspace Profile Hero Card */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <AvatarCanvas config={profile.avatarConfig} size="xl" />
              <button
                type="button"
                onClick={() => heroGalleryInputRef.current?.click()}
                title="Upload image from gallery"
                aria-label="Upload avatar photo from gallery"
                className="absolute -bottom-2 -right-2 inline-flex items-center justify-center h-9 w-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-[var(--ss-surface)] shadow-lg cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={heroGalleryInputRef}
                type="file"
                accept="image/*"
                onChange={handleDirectGalleryUpload}
                className="hidden"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-400 px-3 py-1 text-xs font-extrabold">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {profile.studentClass || 'Class 11'}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  {trackDisplay} • {profile.board} ({profile.targetYear})
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
                {profile.name || 'Student'}
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                {profile.location && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ss-surface-2)] border border-[var(--ss-border)] px-3 py-1 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                    {profile.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 text-amber-500 px-3 py-1 font-mono text-xs font-extrabold">
                  <Zap className="w-3.5 h-3.5" /> Level {level} • {xp} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-3 py-1 font-mono text-xs font-extrabold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +{xpGainedToday} XP Today
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 text-rose-500 px-3 py-1 text-xs font-extrabold">
                  <Flame className="w-3.5 h-3.5" /> {streak} Day Streak
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-500 px-3 py-1 text-xs font-extrabold">
                  <Award className="w-3.5 h-3.5" /> {earnedBadges.length}/9 Badges
                </span>
              </div>

              {/* Pinned Badge Showcase */}
              {pinnedBadge ? (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/50 bg-amber-500/10 px-3.5 py-1.5 text-xs font-extrabold text-amber-600 dark:text-amber-300 mt-1">
                  <Pin className="w-3.5 h-3.5" />
                  <span>
                    Pinned Badge: [{pinnedBadge.glyph}] {pinnedBadge.title}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onNavigateToAchievements}
                  className="text-xs font-bold text-indigo-500 hover:underline cursor-pointer"
                >
                  + Pin an earned badge from Achievements
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 self-start md:self-center">
            <button
              type="button"
              onClick={() => heroGalleryInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-4 py-3 text-sm font-extrabold cursor-pointer min-h-[46px]"
            >
              <ImagePlus className="w-4 h-4" />
              Photo from Gallery
            </button>
            <button
              type="button"
              onClick={() => setEditingAvatar((v) => !v)}
              className="rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 text-sm font-extrabold shadow-lg cursor-pointer min-h-[46px]"
            >
              {editingAvatar ? 'Close Avatar Studio' : 'Edit Your Avatar'}
            </button>
          </div>
        </div>

        {/* Level XP Progress */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span>
              Level {level + 1} in {Math.max(0, xpForNextLevel - xpIntoLevel)} XP
              {latestXpGain ? (
                <span
                  className={`ml-2 font-semibold ${
                    latestXpGain.amount < 0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  • Latest XP: {latestXpGain.amount > 0 ? `+${latestXpGain.amount}` : latestXpGain.amount} XP ({latestXpGain.reason})
                </span>
              ) : null}
            </span>
            <span className="font-mono text-indigo-500">
              {xpIntoLevel}/{xpForNextLevel} ({xpProgressPct}%)
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-[var(--ss-surface-2)] overflow-hidden border border-[var(--ss-border)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-indigo-600 transition-all duration-500"
              style={{ width: `${xpProgressPct}%` }}
            />
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4">
            <div className="text-xs font-bold text-slate-500">Class &amp; Track</div>
            <div className="font-display text-2xl font-extrabold text-indigo-400 mt-1">
              {profile.studentClass || 'Class 11'}
            </div>
            <div className="text-xs font-semibold text-slate-400 mt-0.5">
              {trackDisplay} • {profile.board}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4">
            <div className="text-xs font-bold text-slate-500">XP Gain Overview</div>
            <div className="font-mono text-2xl font-extrabold text-amber-400 mt-1">
              {xp} XP
              <span className="text-xs font-extrabold text-emerald-400 ml-2">
                +{xpGainedToday} today
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-400 mt-0.5">
              Level {level} • {Math.max(0, xpForNextLevel - xpIntoLevel)} XP to Lv.{level + 1}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4">
            <div className="text-xs font-bold text-slate-500">Total Logged Time</div>
            <div className="font-mono text-2xl font-extrabold text-indigo-500 mt-1">
              {formatMinutesAsHoursMins(totalMinutesAllTime)}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-4">
            <div className="text-xs font-bold text-slate-500">
              {weekPlan?.isProrated
                ? `Active Week (${weekPlan.signInDayName}–Sun)`
                : 'Weekly Target'}
            </div>
            <div className="font-mono text-2xl font-extrabold text-emerald-400 mt-1">
              {weekPlan?.effectiveWeeklyTarget ?? profile.dailyTargetHours * 7}h
              <span className="text-xs font-bold text-slate-400 ml-1">
                {weekPlan?.isProrated ? `/ ${weekPlan.fullWeeklyTarget}h full` : '/ week'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* XP Gain History Card */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="font-display text-lg font-extrabold">
              Recent XP Gains
            </h2>
          </div>
          <span className="font-mono text-xs font-extrabold text-emerald-400">
            Total Earned: {xp} XP
          </span>
        </div>

        {!xpHistory || xpHistory.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No XP earned yet (True Zero State). Complete onboarding (+10 XP), finish a Focus Sprint (+10+ XP), check off a Plan task (+5 XP), or solve PYQs (+2 XP right / -1 XP wrong) to see every XP change logged here!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {xpHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate">{item.reason}</div>
                  <div className="text-xs text-slate-400">
                    {item.date} {item.time ? `• ${item.time}` : ''}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-xl font-mono text-xs font-extrabold px-2.5 py-1 ${
                    item.amount < 0
                      ? 'bg-rose-500/15 text-rose-400'
                      : 'bg-emerald-500/15 text-emerald-400'
                  }`}
                >
                  {item.amount > 0 ? `+${item.amount}` : item.amount} XP
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Avatar Customizer Studio */}
      {editingAvatar && (
        <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm">
          <h2 className="font-display text-xl font-extrabold mb-4">
            Edit Your Avatar
          </h2>
          <AvatarCustomizer
            initialConfig={profile.avatarConfig}
            onSave={(newCfg) => {
              onSaveProfileAndAvatar({ avatarConfig: newCfg });
              setEditingAvatar(false);
            }}
            onCancel={() => setEditingAvatar(false)}
          />
        </section>
      )}

      {/* Update Profile Details (Class, Stream, Board, Name, Location, Target, Gallery Image) */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
        <div>
          <h2 className="font-display text-xl font-extrabold">Update Profile Details</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Update your class, exam syllabus track, targets, or take an image from your gallery for your profile photo.
          </p>
        </div>

        {/* Gallery Prompt Box inside Profile Update */}
        <div className="rounded-2xl border border-dashed border-indigo-400/35 bg-indigo-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <AvatarCanvas config={profile.avatarConfig} size="md" />
            <div>
              <div className="text-sm font-extrabold">
                Profile Picture — Take an image from your gallery?
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload a photo directly from your device gallery or switch back to your SVG avatar anytime.
              </p>
              {galleryError && (
                <p className="text-xs font-bold text-rose-500 mt-1">{galleryError}</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => formGalleryInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 text-xs font-extrabold cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              Take Image from Gallery
            </button>
            <input
              ref={formGalleryInputRef}
              type="file"
              accept="image/*"
              onChange={handleDirectGalleryUpload}
              className="hidden"
            />
            {profile.avatarConfig?.mode === 'photo' && (
              <button
                type="button"
                onClick={() =>
                  onSaveProfileAndAvatar({
                    avatarConfig: {
                      ...(profile.avatarConfig || {}),
                      mode: 'svg',
                    },
                  })
                }
                className="rounded-xl border border-[var(--ss-border)] px-3 py-2 text-xs font-bold cursor-pointer"
              >
                Use Custom Avatar
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSaveDetails} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label htmlFor="prof-name" className="block text-sm font-bold mb-1">
                Student Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={nameDraft}
                onChange={(e) => {
                  setNameDraft(e.target.value);
                  setDetailsError('');
                }}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
            </div>

            <div>
              <label htmlFor="prof-class" className="block text-sm font-bold mb-1">
                Class
              </label>
              <select
                id="prof-class"
                value={classDraft}
                onChange={(e) => {
                  const nextCls = e.target.value;
                  setClassDraft(nextCls);
                  setStreamDraft((cur) => normalizeExamStreamForClass(nextCls, cur));
                }}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-bold"
              >
                {CLASS_OPTIONS.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            {trackOptions.length > 1 ? (
              <div>
                <label htmlFor="prof-stream" className="block text-sm font-bold mb-1">
                  Exam Goal / Track
                </label>
                <select
                  id="prof-stream"
                  value={streamDraft}
                  onChange={(e) => setStreamDraft(e.target.value)}
                  className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-bold"
                >
                  {trackOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <span className="block text-sm font-bold mb-1">Syllabus Curriculum</span>
                <div className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/70 px-3.5 py-2.5 text-sm font-bold text-indigo-400">
                  {trackOptions[0]?.label}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="prof-board" className="block text-sm font-bold mb-1">
                Board
              </label>
              <select
                id="prof-board"
                value={boardDraft}
                onChange={(e) => setBoardDraft(e.target.value)}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-bold"
              >
                {BOARD_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-location" className="block text-sm font-bold mb-1">
                City / Location (Optional)
              </label>
              <input
                id="prof-location"
                type="text"
                value={locationDraft}
                onChange={(e) => setLocationDraft(e.target.value)}
                placeholder="e.g., Kota, Bengaluru"
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
            </div>

            <div>
              <label htmlFor="prof-target" className="block text-sm font-bold mb-1">
                Daily Target Hours (0.5–16)
              </label>
              <input
                id="prof-target"
                type="number"
                step="0.5"
                value={targetHoursDraft}
                onChange={(e) => {
                  setTargetHoursDraft(e.target.value);
                  setDetailsError('');
                }}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 font-mono text-base"
              />
            </div>
          </div>

          {detailsError && (
            <p className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {detailsError}
            </p>
          )}

          {detailsSaved && (
            <p className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> Profile updated! Syllabus &amp; preferences synced.
            </p>
          )}

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-sm font-extrabold cursor-pointer"
          >
            Update Profile
          </button>
        </form>
      </section>

      {/* Circular Progress Ring Calendar */}
      <RingCalendarStrip
        ringStrip={ringStrip}
        dailyTargetHours={profile.dailyTargetHours || 2}
        firstVisitDate={firstVisitDate}
      />
    </div>
  );
}
