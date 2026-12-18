import React, { useMemo, useState } from 'react';
import {
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Flame,
  Lock,
  Pin,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatDisplayDate,
  formatWeekdayShort,
  getMonthCalendarGrid,
  getTodayStr,
} from '../utils/dateUtils';
import { DAILY_QUOTES } from '../utils/gamification';
import AvatarCanvas from './AvatarCanvas';

export default function AchievementsTab({
  xp,
  level,
  xpProgressPct,
  streak,
  gamification,
  deskPhotos,
  dailyQuotes,
  studyLogs,
  profile,
  pinnedBadgeId,
  onPinBadge,
  onSaveDailyQuote,
  onUpdateNotebookTitle,
}) {
  const todayStr = getTodayStr();
  const [calCursor, setCalCursor] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const [selectedBadge, setSelectedBadge] = useState(null);
  const [selectedNotebookDate, setSelectedNotebookDate] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [quoteDraft, setQuoteDraft] = useState('');
  const [editingCover, setEditingCover] = useState(false);
  const [coverDraft, setCoverDraft] = useState(
    profile?.notebookCoverTitle || 'IIT JEE'
  );
  const [shareToast, setShareToast] = useState('');

  const monthCells = useMemo(
    () => getMonthCalendarGrid(calCursor.year, calCursor.month),
    [calCursor]
  );

  const monthLabel = useMemo(
    () =>
      new Date(calCursor.year, calCursor.month, 1).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    [calCursor]
  );

  const todayQuoteIndex =
    new Date().getDate() % Math.max(1, DAILY_QUOTES.length);
  const curatedQuote = DAILY_QUOTES[todayQuoteIndex];

  const getPhotosForDate = (dateStr) => {
    const raw = deskPhotos?.[dateStr];
    if (Array.isArray(raw)) return raw;
    if (raw && raw.imageData) return [raw];
    return [];
  };

  const getStudyMinsForDate = (dateStr) => {
    const logMins = (studyLogs || [])
      .filter((l) => l.date === dateStr)
      .reduce((s, l) => s + Number(l.minutes || 0), 0);
    if (logMins > 0) return logMins;
    return getPhotosForDate(dateStr).reduce(
      (s, p) => s + Number(p.minutes || 0),
      0
    );
  };

  const shiftMonth = (delta) => {
    setCalCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const handleOpenNotebookDate = (dateStr) => {
    setSelectedNotebookDate(dateStr);
    setQuoteDraft(dailyQuotes?.[dateStr] || '');
    setShareToast('');
  };

  const handleShareNotebookCard = () => {
    if (!selectedNotebookDate) return;
    const totalMins = getStudyMinsForDate(selectedNotebookDate);
    const hrs = Math.floor(totalMins / 60);
    const rem = totalMins % 60;
    const label = `${hrs}h ${rem}m`;
    const quote = dailyQuotes?.[selectedNotebookDate] || curatedQuote?.quote || '';
    const text = `StudySprint Proof-of-Work (${formatDisplayDate(
      selectedNotebookDate
    )}): Studied ${label} • "${quote}" — CERTIFIED STUDYSPRINT`;

    try {
      navigator.clipboard?.writeText(text).catch?.(() => {});
    } catch {
      // fallback
    }
    setShareToast('Copied Study Notebook summary to clipboard!');
    setTimeout(() => setShareToast(''), 2800);
  };

  const selectedDayPhotos = selectedNotebookDate
    ? getPhotosForDate(selectedNotebookDate)
    : [];
  const selectedDayMins = selectedNotebookDate
    ? getStudyMinsForDate(selectedNotebookDate)
    : 0;

  return (
    <div id="tour-achievements" className="space-y-6">
      {/* =================================================================
          1. LEVEL, XP & STREAK SUMMARY HERO (NO MOUNTAIN ROAD)
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
              Achievements, Badges &amp; Study Notebook
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              Proof of Work Vault
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-center">
              <div className="text-xs font-bold text-slate-500">Level &amp; XP</div>
              <div className="font-mono text-lg font-extrabold text-amber-500">
                Lv.{level} • {xp} XP
              </div>
            </div>
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-center">
              <div className="text-xs font-bold text-slate-500">Active Streak</div>
              <div className="font-mono text-lg font-extrabold text-rose-500 inline-flex items-center gap-1">
                <Flame className="w-4 h-4" /> {streak} Days
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Progress to Level {level + 1}</span>
            <span className="font-mono text-indigo-500">{xpProgressPct}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-[var(--ss-surface-2)] overflow-hidden border border-[var(--ss-border)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-indigo-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${xpProgressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* =================================================================
          2. EXACT 9 TIERED BADGES (LIVE PROGRESS BARS + PIN TO PROFILE)
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Milestone Badges ({gamification.earnedBadges.length}/9 Earned)
            </h2>
            <p className="text-sm text-slate-500">
              Click any earned badge to pin it proudly on your Profile!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(gamification?.badges || []).map((b) => {
            const isPinned = pinnedBadgeId === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBadge(b)}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer space-y-3 ${
                  b.earned
                    ? 'border-amber-400/60 bg-gradient-to-br from-amber-500/15 via-indigo-500/10 to-transparent hover:scale-[1.02] shadow-sm'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center font-mono text-xs font-extrabold shadow-inner ${
                        b.earned
                          ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950'
                          : 'bg-slate-800/40 text-slate-400 grayscale'
                      }`}
                    >
                      {b.glyph}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-extrabold">
                        {b.title}
                      </h3>
                      <span
                        className={`text-xs font-extrabold uppercase ${
                          b.earned ? 'text-emerald-500' : 'text-slate-500'
                        }`}
                      >
                        {b.earned ? '✓ Earned' : 'Locked'}
                      </span>
                    </div>
                  </div>

                  {isPinned && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 text-white px-2.5 py-0.5 text-xs font-bold">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                </div>

                <p className="text-xs font-medium text-slate-500 dark:text-slate-300">
                  {b.desc}
                </p>

                {/* Live Progress Bar shown cleanly on every badge */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">{b.progress?.label || ''}</span>
                    <span className="font-mono text-indigo-500">
                      {b.progressPct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800/25 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        b.earned ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${b.progressPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          3. MULTI-SLOT POLAROID DESK CALENDAR & NOTEBOOK COVER
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold flex items-center gap-2">
              <Camera className="w-5 h-5 text-emerald-500" />
              Desk Polaroid Proof Calendar
            </h2>
            <p className="text-sm text-slate-500">
              Authentic Focus Polaroids saved per study slot. Click any date to open your Lined Notebook page!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-2 cursor-pointer"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-display text-base font-extrabold min-w-[140px] text-center">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-2 cursor-pointer"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Monthly Polaroid Grid */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div
              key={d}
              className="text-center text-xs font-extrabold text-slate-500 py-1"
            >
              {d}
            </div>
          ))}
          {monthCells.map((cell) => {
            const photos = getPhotosForDate(cell.dateStr);
            const mins = getStudyMinsForDate(cell.dateStr);
            const isToday = cell.dateStr === todayStr;

            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => handleOpenNotebookDate(cell.dateStr)}
                className={`min-h-[84px] sm:min-h-[96px] rounded-2xl border p-1.5 sm:p-2 flex flex-col justify-between text-left transition-all cursor-pointer ${
                  isToday
                    ? 'border-indigo-500 ring-1 ring-indigo-500/40 bg-indigo-500/10'
                    : cell.inCurrentMonth
                    ? 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/50 hover:border-indigo-400'
                    : 'border-transparent opacity-35'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-xs font-extrabold">
                    {cell.dayNumber}
                  </span>
                  {photos.length > 0 && (
                    <span className="font-mono text-xs font-bold text-emerald-500">
                      {photos.length}
                    </span>
                  )}
                </div>

                {photos.length > 0 ? (
                  <div className="w-full bg-white p-1 rounded-md shadow border border-slate-200 rotate-[-2deg]">
                    <img
                      src={photos[0].imageData}
                      alt={`Desk on ${cell.dateStr}`}
                      className="w-full h-9 object-cover rounded-sm"
                    />
                  </div>
                ) : mins > 0 ? (
                  <span className="text-xs font-bold text-indigo-500 truncate">
                    {mins}m
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Notebook Cover Card */}
        <div className="rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-700 to-purple-800 p-6 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-8 border-violet-950">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-violet-200">
              Personal Study Notebook
            </span>
            {!editingCover ? (
              <h3 className="font-display text-2xl font-extrabold mt-1">
                {profile?.notebookCoverTitle || 'IIT JEE'} — Sprint Archive
              </h3>
            ) : (
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="text"
                  value={coverDraft}
                  onChange={(e) => setCoverDraft(e.target.value)}
                  className="rounded-xl bg-black/30 border border-white/30 px-3 py-1.5 text-base font-bold text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdateNotebookTitle(coverDraft);
                    setEditingCover(false);
                  }}
                  className="rounded-xl bg-emerald-500 text-slate-950 px-3 py-1.5 text-xs font-extrabold cursor-pointer"
                >
                  Save
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setEditingCover((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2 text-xs font-bold cursor-pointer self-start sm:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5" /> Edit Cover Title
          </button>
        </div>
      </section>

      {/* =================================================================
          4. DAILY MOTIVATIONAL QUOTE
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm flex items-start gap-4">
        <span className="h-11 w-11 rounded-2xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center shrink-0">
          <Quote className="w-5 h-5" />
        </span>
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
            Daily Spark
          </span>
          <p className="text-lg font-extrabold mt-1 leading-relaxed">
            “{dailyQuotes?.[todayStr] || curatedQuote?.quote}”
          </p>
          {!dailyQuotes?.[todayStr] && curatedQuote?.author && (
            <p className="text-xs font-bold text-slate-500 mt-1">
              — {curatedQuote.author}
            </p>
          )}
        </div>
      </section>

      {/* =================================================================
          LINED STUDY NOTEBOOK MODAL (NO MANUAL + ADD SLOT PHOTO BUTTON)
      ================================================================= */}
      {selectedNotebookDate && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl rounded-3xl border-4 border-violet-700 bg-[#FFFBEB] text-slate-900 p-6 sm:p-8 shadow-2xl space-y-6 my-auto relative">
            {/* Close & Date Pill + Student Avatar */}
            <div className="flex items-start justify-between gap-3 border-b-2 border-indigo-200 pb-3">
              <div className="flex items-center gap-3">
                <AvatarCanvas config={profile?.avatarConfig} size="sm" />
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-violet-700">
                    {profile?.name ? `${profile.name}'s` : 'StudySprint'} Field Notebook
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-0.5">
                    {formatWeekdayShort(selectedNotebookDate)},{' '}
                    {formatDisplayDate(selectedNotebookDate)}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNotebookDate(null)}
                className="rounded-xl p-2 bg-slate-900/10 hover:bg-slate-900/20 text-slate-800 cursor-pointer"
                aria-label="Close notebook page"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Authentic Focus Slot Polaroids */}
            {selectedDayPhotos.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center space-y-2 bg-white/60">
                <Camera className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-base font-bold text-slate-700">
                  No authentic Focus Polaroids saved for this day yet.
                </p>
                <p className="text-xs text-slate-500">
                  Complete a Focus Sprint and capture your desk photo at the end to fill this notebook page!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedDayPhotos.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLightboxPhoto(p)}
                    className="bg-white p-3 pb-5 rounded-xl shadow-md border border-slate-200 text-left hover:scale-[1.02] transition-transform cursor-pointer"
                  >
                    <img
                      src={p.imageData}
                      alt={`${p.subject} desk`}
                      className="w-full h-40 object-cover rounded-lg bg-slate-900"
                    />
                    <div className="mt-2.5 flex items-center justify-between text-xs font-extrabold text-slate-800">
                      <span>{p.subject || 'Focus Session'}</span>
                      <span className="font-mono bg-amber-200 px-2 py-0.5 rounded">
                        {p.durationLabel ||
                          (typeof p.minutes === 'number' ? `${p.minutes}m` : '0m')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Bottom Summary + Yellow Highlight + Stamp */}
            <div className="border-t-2 border-indigo-200 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="text-xs font-bold uppercase text-slate-600">
                  Studied that day
                </div>
                <div className="inline-block bg-yellow-300 px-3 py-1 rounded font-display text-2xl font-extrabold text-slate-950">
                  {Math.floor(selectedDayMins / 60)}h {selectedDayMins % 60}m
                </div>

                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={quoteDraft}
                    onChange={(e) => setQuoteDraft(e.target.value)}
                    placeholder="Write your day reflection quote..."
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => onSaveDailyQuote(selectedNotebookDate, quoteDraft)}
                    className="rounded-xl bg-violet-700 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
                  >
                    Save Quote
                  </button>
                </div>
              </div>

              {/* Circular Green Rubber Stamp */}
              <div className="h-24 w-24 rounded-full border-4 border-emerald-700 text-emerald-800 flex flex-col items-center justify-center text-center p-2 rotate-[-10deg] shrink-0 font-extrabold text-xs">
                <span>CERTIFIED</span>
                <span className="text-sm">⏳</span>
                <span>STUDYSPRINT</span>
              </div>
            </div>

            {shareToast && (
              <p className="text-xs font-extrabold text-emerald-700">{shareToast}</p>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleShareNotebookCard}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                <Download className="w-4 h-4" /> Share / Copy Card Summary
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Size Polaroid Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="max-w-xl w-full bg-white p-4 rounded-2xl text-slate-900 space-y-3">
            <img
              src={lightboxPhoto.imageData}
              alt="Full desk polaroid"
              className="w-full max-h-[70vh] object-contain rounded-xl bg-slate-950"
            />
            <div className="flex items-center justify-between text-sm font-extrabold">
              <span>
                {lightboxPhoto.subject} • {lightboxPhoto.durationLabel}
              </span>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Badge Inspection & Pin-to-Profile Modal */}
      {selectedBadge && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 shadow-2xl space-y-4 text-center">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                aria-label="Close badge modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-indigo-600 font-mono text-xl font-extrabold text-white mx-auto">
              {selectedBadge.glyph}
            </div>
            <h3 className="font-display text-2xl font-extrabold">
              {selectedBadge.title}
            </h3>
            <p className="text-sm text-slate-500">{selectedBadge.desc}</p>
            <div className="rounded-2xl bg-[var(--ss-surface-2)] p-3 text-xs font-bold">
              Progress: {selectedBadge.progress?.label || ''} ({selectedBadge.progressPct}%)
            </div>

            {selectedBadge.earned ? (
              <button
                type="button"
                onClick={() => {
                  onPinBadge(selectedBadge.id);
                  setSelectedBadge(null);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white py-3 text-sm font-extrabold cursor-pointer"
              >
                <Pin className="w-4 h-4" />
                {pinnedBadgeId === selectedBadge.id
                  ? 'Unpin from Profile'
                  : 'Pin to Profile'}
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <Lock className="w-4 h-4" /> Unlock this badge first to pin it!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
