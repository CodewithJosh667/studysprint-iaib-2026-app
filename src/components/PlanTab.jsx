import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Eraser,
  Flame,
  Play,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  addDays,
  formatDisplayDate,
  formatMinutesAsHoursMins,
  formatWeekdayShort,
  getMonthCalendarGrid,
  getTodayStr,
  getWeekCalendarDays,
  parseLocalDate,
} from '../utils/dateUtils';

export const DEFAULT_ACTIVITY_PILLS = [
  { id: 'self_study', label: 'Self Study', color: '#3B82F6', isStudy: true },
  { id: 'revision', label: 'Revision', color: '#10B981', isStudy: true },
  { id: 'coaching', label: 'Coaching', color: '#F59E0B', isStudy: true },
  { id: 'test', label: 'Test', color: '#EF4444', isStudy: true },
  { id: 'notes', label: 'Notes', color: '#8B5CF6', isStudy: true },
  { id: 'backlog', label: 'Backlog', color: '#64748B', isStudy: true },
  { id: 'school', label: 'School', color: '#22C55E', isStudy: false },
  { id: 'break', label: 'Break', color: '#EC4899', isStudy: false },
  { id: 'rest', label: 'Rest', color: '#14B8A6', isStudy: false },
  { id: 'music', label: 'Music', color: '#A855F7', isStudy: false },
  { id: 'miscellaneous', label: 'Miscellaneous', color: '#78716C', isStudy: false },
];

const NON_STUDY_KEYWORDS = [
  'break',
  'rest',
  'music',
  'misc',
  'miscellaneous',
  'sleep',
  'school',
  'relax',
  'nap',
  'lunch',
  'dinner',
  'game',
  'leisure',
];

export function isActivityStudyRelated(entry, palette = []) {
  if (!entry) return false;
  const matched = palette.find(
    (a) =>
      (entry.id && a.id === entry.id) ||
      (entry.label && a.label.toLowerCase() === String(entry.label).trim().toLowerCase())
  );
  if (matched && typeof matched.isStudy === 'boolean') {
    return matched.isStudy;
  }
  if (typeof entry.isStudy === 'boolean') {
    return entry.isStudy;
  }
  const text = `${entry.id || ''} ${entry.label || ''}`.trim().toLowerCase();
  if (!text) return true;
  return !NON_STUDY_KEYWORDS.some((kw) => new RegExp(`\\b${kw}\\b`, 'i').test(text));
}

const CUSTOM_COLORS = ['#06B6D4', '#A855F7', '#F97316', '#84CC16', '#F43F5E'];

function build48HalfHourSlots() {
  const slots = [];
  for (let i = 0; i < 48; i += 1) {
    const hour24 = Math.floor(i / 2);
    const min = i % 2 === 0 ? '00' : '30';
    const suffix = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const label = `${hour12}:${min} ${suffix}`;

    const nextHour24 = Math.floor((i + 1) / 2);
    const nextMin = (i + 1) % 2 === 0 ? '00' : '30';
    const startHHMM = `${String(hour24).padStart(2, '0')}:${min}`;
    const endHHMM =
      i === 47
        ? '23:59'
        : `${String(nextHour24).padStart(2, '0')}:${nextMin}`;

    slots.push({
      index: i,
      key: String(i),
      label,
      startHHMM,
      endHHMM,
    });
  }
  return slots;
}

const ALL_SLOTS = build48HalfHourSlots();
const AM_SLOTS = ALL_SLOTS.slice(0, 24);
const PM_SLOTS = ALL_SLOTS.slice(24, 48);

export default function PlanTab({
  hourlyPlan,
  plannerTasks,
  customActivities,
  subjects,
  onPaintSlot,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onAddCustomActivity,
  onLaunchFocusFromPlan,
  onClearDatePlan,
}) {
  const todayStr = getTodayStr();
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [viewMode, setViewMode] = useState('day'); // 'day' | 'month'

  const allActivities = useMemo(() => {
    const merged = [...DEFAULT_ACTIVITY_PILLS];
    (customActivities || []).forEach((act) => {
      if (
        act?.label &&
        !merged.some(
          (m) => m.label.toLowerCase() === String(act.label).trim().toLowerCase()
        )
      ) {
        merged.push(act);
      }
    });
    return merged;
  }, [customActivities]);

  const [activeBrushId, setActiveBrushId] = useState('self_study'); // or 'erase'
  const [isPaintingDrag, setIsPaintingDrag] = useState(false);

  // Quick Top To-Do creator state
  const [quickTitle, setQuickTitle] = useState('');
  const [quickSubject, setQuickSubject] = useState(subjects[0] || 'Physics');
  const [quickStage, setQuickStage] = useState('Self Study');
  const [quickStartTime, setQuickStartTime] = useState('');
  const [quickEndTime, setQuickEndTime] = useState('');
  const [quickOptionalRecall, setQuickOptionalRecall] = useState(false);
  const [quickError, setQuickError] = useState('');

  // + Add Activity creator state
  const [showCustomCreator, setShowCustomCreator] = useState(false);
  const [customActName, setCustomActName] = useState('');
  const [customActColor, setCustomActColor] = useState(CUSTOM_COLORS[0]);
  const [customActIsStudy, setCustomActIsStudy] = useState(true);
  const [customActError, setCustomActError] = useState('');

  // Slot '+' Task Modal state
  const [slotPrompt, setSlotPrompt] = useState(null); // { slotKey, slotLabel, startHHMM, endHHMM, activityLabel }
  const [slotTaskTitle, setSlotTaskTitle] = useState('');
  const [slotTaskSubject, setSlotTaskSubject] = useState(subjects[0] || 'Physics');
  const [slotStartTime, setSlotStartTime] = useState('');
  const [slotEndTime, setSlotEndTime] = useState('');
  const [slotTaskError, setSlotTaskError] = useState('');

  const weekDays = useMemo(() => getWeekCalendarDays(selectedDate), [selectedDate]);
  const activeMonthAnchor = parseLocalDate(selectedDate) || new Date();
  const monthCells = useMemo(
    () =>
      getMonthCalendarGrid(
        activeMonthAnchor.getFullYear(),
        activeMonthAnchor.getMonth()
      ),
    [activeMonthAnchor]
  );

  const dayGridData = hourlyPlan?.[selectedDate] || {};

  const activeBrush = useMemo(
    () => allActivities.find((a) => a.id === activeBrushId) || null,
    [allActivities, activeBrushId]
  );

  // Compute live right-side Daily Summary (STUDY, PLANNED, FREE) in 0.5h increments
  const dailySummary = useMemo(() => {
    const entries = Object.values(dayGridData);
    const plannedSlots = entries.length;
    const studySlots = entries.filter((e) =>
      isActivityStudyRelated(e, allActivities)
    ).length;
    const studyHrs = Math.round(studySlots * 0.5 * 10) / 10;
    const plannedHrs = Math.round(plannedSlots * 0.5 * 10) / 10;
    const freeHrs = Math.max(0, Math.round((24 - plannedHrs) * 10) / 10);

    // Group painted 30-min slots by activity one-by-one (>0m), sorted descending
    const byActivity = {};
    entries.forEach((e) => {
      if (!e || !e.label) return;
      const key = e.id || e.label;
      if (!byActivity[key]) {
        byActivity[key] = {
          id: key,
          label: e.label,
          color: e.color || '#6366F1',
          minutes: 0,
        };
      }
      byActivity[key].minutes += 30;
    });

    const totalPlannedMins = Math.max(1, plannedSlots * 30);
    const activityBreakdown = Object.values(byActivity)
      .filter((a) => a.minutes > 0)
      .sort((a, b) => b.minutes - a.minutes)
      .map((a) => ({
        ...a,
        pctOfPlanned: Math.round((a.minutes / totalPlannedMins) * 100),
      }));

    return { studyHrs, plannedHrs, freeHrs, activityBreakdown };
  }, [dayGridData, allActivities]);

  const dateTasks = useMemo(
    () => (plannerTasks || []).filter((t) => t.deadline === selectedDate),
    [plannerTasks, selectedDate]
  );

  const backlogTasks = useMemo(
    () =>
      (plannerTasks || []).filter(
        (t) =>
          !t.completed &&
          (t.stage === 'Backlog' || (t.deadline && t.deadline < todayStr))
      ),
    [plannerTasks, todayStr]
  );

  const applyBrushToSlot = (slotKey) => {
    if (activeBrushId === 'erase') {
      onPaintSlot(selectedDate, slotKey, null);
    } else if (activeBrush) {
      onPaintSlot(selectedDate, slotKey, {
        id: activeBrush.id,
        label: activeBrush.label,
        color: activeBrush.color,
        isStudy: activeBrush.isStudy !== false,
      });
    }
  };

  const handleQuickAddSubmit = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) {
      setQuickError('Task description cannot be blank.');
      return;
    }
    if ((quickStartTime || quickEndTime) && !(quickStartTime && quickEndTime)) {
      setQuickError('Provide both Start and End times, or leave both blank.');
      return;
    }
    if (quickStartTime && quickEndTime && quickEndTime <= quickStartTime) {
      setQuickError('You are giving invalid input: End time must be after start time.');
      return;
    }
    setQuickError('');

    onAddTask({
      subject: quickSubject,
      title: quickTitle.trim(),
      stage: quickStage,
      deadline: selectedDate,
      startTime: quickStartTime,
      endTime: quickEndTime,
      estMinutes: 45,
    });

    setQuickTitle('');
    setQuickStartTime('');
    setQuickEndTime('');
    setQuickOptionalRecall(false);
  };

  const handleSaveCustomActivity = (e) => {
    e.preventDefault();
    const trimmed = customActName.trim();
    if (!trimmed) {
      setCustomActError('Activity name cannot be blank.');
      return;
    }
    if (allActivities.some((a) => a.label.toLowerCase() === trimmed.toLowerCase())) {
      setCustomActError(`"${trimmed}" already exists in your palette.`);
      return;
    }
    const id = `custom_${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now()}`;
    onAddCustomActivity({
      id,
      label: trimmed,
      color: customActColor,
      isStudy: customActIsStudy,
    });
    setActiveBrushId(id);
    setCustomActName('');
    setCustomActIsStudy(true);
    setCustomActError('');
    setShowCustomCreator(false);
  };

  const handleOpenSlotModal = (slot, paintedObj) => {
    setSlotPrompt({
      slotKey: slot.key,
      slotLabel: slot.label,
      activityLabel: paintedObj.label,
    });
    setSlotTaskTitle('');
    setSlotTaskSubject(subjects[0] || 'Physics');
    setSlotStartTime(slot.startHHMM);
    setSlotEndTime(slot.endHHMM);
    setSlotTaskError('');
  };

  const handleConfirmSlotTask = (e) => {
    e.preventDefault();
    if (!slotTaskTitle.trim()) {
      setSlotTaskError('Please enter what your task is at this particular time.');
      return;
    }
    if (!slotStartTime || !slotEndTime || slotEndTime <= slotStartTime) {
      setSlotTaskError('You are giving invalid input: End time must be after start time.');
      return;
    }
    setSlotTaskError('');
    const [sh, sm] = slotStartTime.split(':').map(Number);
    const [eh, em] = slotEndTime.split(':').map(Number);
    const mins = Math.max(15, eh * 60 + em - (sh * 60 + sm));

    onAddTask({
      subject: slotTaskSubject,
      title: slotTaskTitle.trim(),
      stage: slotPrompt.activityLabel || 'Self Study',
      deadline: selectedDate,
      startTime: slotStartTime,
      endTime: slotEndTime,
      estMinutes: mins,
    });
    setSlotPrompt(null);
  };

  const renderSlotRow = (slot) => {
    const painted = dayGridData[slot.key];
    const showPlusForStudy = isActivityStudyRelated(painted, allActivities);
    return (
      <div
        key={slot.key}
        onMouseDown={() => {
          setIsPaintingDrag(true);
          applyBrushToSlot(slot.key);
        }}
        onMouseEnter={() => {
          if (isPaintingDrag) applyBrushToSlot(slot.key);
        }}
        onMouseUp={() => setIsPaintingDrag(false)}
        className="flex items-center gap-2 border-b border-[var(--ss-border)] py-1.5 px-2 select-none hover:bg-[var(--ss-surface-2)]/70 transition-colors"
      >
        <span className="font-mono text-xs font-bold text-slate-500 w-20 shrink-0">
          {slot.label}
        </span>

        {painted ? (
          <div
            className="flex-1 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 text-white shadow-sm min-h-[36px]"
            style={{ backgroundColor: painted.color || '#3B82F6' }}
          >
            <span className="text-xs font-extrabold truncate">{painted.label}</span>
            {showPlusForStudy && (
              <button
                type="button"
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenSlotModal(slot, painted);
                }}
                aria-label={`Assign task at ${slot.label}`}
                title="Add task for this slot"
                className="h-6 w-6 rounded-lg bg-black/25 hover:bg-black/45 flex items-center justify-center text-white shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex-1 h-8 rounded-lg border border-dashed border-transparent hover:border-indigo-400/50 transition-colors cursor-pointer" />
        )}
      </div>
    );
  };

  return (
    <div
      id="tour-plan"
      className="space-y-6"
      onMouseUp={() => setIsPaintingDrag(false)}
      onMouseLeave={() => setIsPaintingDrag(false)}
    >
      {/* =================================================================
          1. TOP 7-DAY DATE BAR + MONTHLY CALENDAR TOGGLE
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
              TestonGo-Style 30-Min Time-Block Grid
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              {formatWeekdayShort(selectedDate)}, {formatDisplayDate(selectedDate)}
              {selectedDate === todayStr && (
                <span className="ml-2 text-sm font-extrabold text-emerald-500">
                  (Today)
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDate(addDays(selectedDate, -7))}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-2.5 cursor-pointer"
              aria-label="Previous week"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(todayStr)}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2 text-xs font-bold cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(addDays(selectedDate, 7))}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] p-2.5 cursor-pointer"
              aria-label="Next week"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'day' ? 'month' : 'day'))}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                viewMode === 'month'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              {viewMode === 'day' ? 'Month View' : 'Week Strip'}
            </button>
          </div>
        </div>

        {viewMode === 'day' ? (
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
            {weekDays.map((cell) => {
              const active = cell.dateStr === selectedDate;
              const isToday = cell.dateStr === todayStr;
              const hasWork =
                Object.keys(hourlyPlan?.[cell.dateStr] || {}).length > 0 ||
                (plannerTasks || []).some((t) => t.deadline === cell.dateStr);
              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => setSelectedDate(cell.dateStr)}
                  className={`rounded-2xl py-2.5 px-1 text-center transition-all cursor-pointer border ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                      : isToday
                      ? 'border-emerald-500/60 bg-emerald-500/10'
                      : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400'
                  }`}
                >
                  <div className="text-xs font-bold opacity-80">
                    {formatWeekdayShort(cell.dateStr)}
                  </div>
                  <div className="font-display text-lg font-extrabold mt-0.5">
                    {cell.dayNumber}
                  </div>
                  {hasWork && (
                    <span
                      className={`inline-block h-1.5 w-1.5 rounded-full mt-1 ${
                        active ? 'bg-white' : 'bg-indigo-500'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-1.5 pt-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div
                key={d}
                className="text-center text-xs font-bold text-slate-500 py-1"
              >
                {d}
              </div>
            ))}
            {monthCells.map((c) => {
              const active = c.dateStr === selectedDate;
              const count = (plannerTasks || []).filter(
                (t) => t.deadline === c.dateStr
              ).length;
              return (
                <button
                  key={c.dateStr}
                  type="button"
                  onClick={() => {
                    setSelectedDate(c.dateStr);
                    setViewMode('day');
                  }}
                  className={`rounded-xl p-2 text-center border cursor-pointer ${
                    active
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : c.inCurrentMonth
                      ? 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
                      : 'border-transparent opacity-40'
                  }`}
                >
                  <div className="text-sm font-bold">{c.dayNumber}</div>
                  {count > 0 && (
                    <div className="text-xs font-semibold text-indigo-400">
                      {count} task{count > 1 ? 's' : ''}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* =================================================================
          2. QUICK TO-DO CREATOR + BACKLOG PANEL
      ================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* To-Do Creator & Selected Date Tasks (0 XP on create, +5 XP on check) */}
        <section className="lg:col-span-2 rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="font-display text-lg font-extrabold">
              To-Do List for {formatDisplayDate(selectedDate)}
            </h2>
            <span className="text-xs font-bold text-emerald-500">
              Complete 1 task = +5 XP • Complete all for day = +10 XP Bonus
            </span>
          </div>

          <form onSubmit={handleQuickAddSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={quickTitle}
                onChange={(e) => {
                  setQuickTitle(e.target.value);
                  setQuickError('');
                }}
                placeholder="What are you studying?"
                className="flex-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
              <select
                value={quickSubject}
                onChange={(e) => setQuickSubject(e.target.value)}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={quickStage}
                onChange={(e) => setQuickStage(e.target.value)}
                className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2.5 text-sm font-bold"
              >
                {allActivities.map((a) => (
                  <option key={a.id} value={a.label}>
                    {a.label}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[44px]"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                <span>Optional Time:</span>
                <input
                  type="time"
                  aria-label="Task start time"
                  value={quickStartTime}
                  onChange={(e) => {
                    setQuickStartTime(e.target.value);
                    setQuickError('');
                  }}
                  className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-2.5 py-1.5 text-xs"
                />
                <span>to</span>
                <input
                  type="time"
                  aria-label="Task end time"
                  value={quickEndTime}
                  onChange={(e) => {
                    setQuickEndTime(e.target.value);
                    setQuickError('');
                  }}
                  className="rounded-lg border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-2.5 py-1.5 text-xs"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={quickOptionalRecall}
                  onChange={(e) => setQuickOptionalRecall(e.target.checked)}
                />
                Optional 1-3-7 recall tag (off by default)
              </label>
            </div>

            {quickError && (
              <p className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {quickError}
              </p>
            )}
          </form>

          {/* Date Task Rows */}
          {dateTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-5 text-center text-sm text-slate-500">
              Nothing planned yet for {formatDisplayDate(selectedDate)}. Paint a 30-min slot below and click <strong>+</strong>!
            </div>
          ) : (
            <div className="space-y-2">
              {dateTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => onToggleTask(task.id)}
                    className={`rounded-2xl border p-3.5 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      task.completed
                        ? 'border-emerald-500/25 bg-emerald-500/12'
                        : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/65 hover:border-indigo-400/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleTask(task.id);
                        }}
                        aria-label={`Toggle ${task.title}`}
                        className="shrink-0 text-indigo-400 cursor-pointer"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-extrabold text-indigo-400">
                            {task.subject}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {task.stage}
                          </span>
                          {task.startTime && task.endTime && (
                            <span className="font-mono text-xs font-bold text-slate-500">
                              {task.startTime}–{task.endTime}
                            </span>
                          )}
                          {task.completed && (
                            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-extrabold text-emerald-400">
                              +5 XP Earned
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-base font-bold break-words ${
                            task.completed ? 'line-through opacity-60' : ''
                          }`}
                        >
                          {task.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTask(task.id);
                        }}
                        aria-label={`Delete task ${task.title}`}
                        className="rounded-xl p-2 text-slate-400 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
              ))}
            </div>
          )}
        </section>

        {/* Backlog Panel */}
        <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              Backlog ({backlogTasks.length})
            </h2>
          </div>

          {backlogTasks.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              Zero backlog items. Paint a <strong>Backlog</strong> slot or defer overdue tasks here.
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {backlogTasks.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-amber-500">{t.subject}</span>
                    <span className="text-slate-500">{t.deadline}</span>
                  </div>
                  <p className="text-sm font-bold">{t.title}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleTask(t.id)}
                      className="rounded-lg bg-emerald-500/15 border border-emerald-500/25 px-3 py-1.5 text-xs font-bold text-emerald-400 cursor-pointer"
                    >
                      Complete (+5 XP)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* =================================================================
          3. ACTIVITY PAINT PALETTE BAR
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold">
            Select Activity Brush &amp; Click/Drag 30-Minute Slots Below:
          </span>
          {Object.keys(dayGridData).length > 0 && (
            <button
              type="button"
              onClick={() => onClearDatePlan(selectedDate)}
              className="text-xs font-bold text-rose-500 hover:underline cursor-pointer"
            >
              Clear Day Grid
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allActivities.map((act) => {
            const active = activeBrushId === act.id;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => setActiveBrushId(act.id)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer min-h-[38px] ${
                  active
                    ? 'text-white shadow-md scale-[1.03]'
                    : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
                }`}
                style={active ? { backgroundColor: act.color } : undefined}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: act.color }}
                />
                {act.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setShowCustomCreator((v) => !v);
              setCustomActError('');
            }}
            className="inline-flex items-center gap-1 rounded-full border border-dashed border-indigo-400 bg-indigo-500/10 px-3.5 py-2 text-xs font-bold text-indigo-500 cursor-pointer min-h-[38px]"
          >
            <Plus className="w-3.5 h-3.5" /> Add Activity
          </button>

          <button
            type="button"
            onClick={() => setActiveBrushId('erase')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold cursor-pointer min-h-[38px] ${
              activeBrushId === 'erase'
                ? 'bg-rose-600 text-white shadow'
                : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)]'
            }`}
          >
            <Eraser className="w-3.5 h-3.5" /> Erase
          </button>
        </div>

        {showCustomCreator && (
          <form
            onSubmit={handleSaveCustomActivity}
            className="rounded-2xl border border-indigo-400/40 bg-[var(--ss-surface-2)] p-4 space-y-3"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <input
                type="text"
                aria-label="New activity name"
                value={customActName}
                onChange={(e) => {
                  setCustomActName(e.target.value);
                  setCustomActError('');
                }}
                placeholder="e.g., Coding, Music, Rest, Miscellaneous"
                className="flex-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
              />
              <div className="flex items-center gap-1.5">
                {CUSTOM_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setCustomActColor(hex)}
                    className={`h-7 w-7 rounded-full border-2 cursor-pointer ${
                      customActColor === hex
                        ? 'border-white scale-110 shadow'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: hex }}
                    aria-label={`Color ${hex}`}
                  />
                ))}
              </div>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-xs font-bold cursor-pointer min-h-[38px]"
              >
                Save Activity
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Is this activity related to study?
              </span>
              <button
                type="button"
                onClick={() => setCustomActIsStudy(true)}
                aria-pressed={customActIsStudy}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-all cursor-pointer ${
                  customActIsStudy
                    ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface)] text-slate-500 hover:border-emerald-400'
                }`}
              >
                Related to Study (shows + task icon)
              </button>
              <button
                type="button"
                onClick={() => setCustomActIsStudy(false)}
                aria-pressed={!customActIsStudy}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-all cursor-pointer ${
                  !customActIsStudy
                    ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface)] text-slate-500 hover:border-rose-400'
                }`}
              >
                Not Related to Study (no + icon)
              </button>
            </div>

            {customActError && (
              <p className="text-xs font-bold text-rose-500">{customActError}</p>
            )}
          </form>
        )}
      </section>

      {/* =================================================================
          4. RESPONSIVE 30-MINUTE TIME-BLOCK GRID + DAILY SUMMARY
      ================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        {/* 24-Hour Split Into 48 Responsive 30-Min Slots */}
        <section className="xl:col-span-3 rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4 sm:p-5 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/30 overflow-hidden">
              <div className="bg-[var(--ss-surface-2)] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-indigo-500 border-b border-[var(--ss-border)]">
                12:00 AM — 12:00 PM (30m Slots)
              </div>
              <div className="max-h-[480px] overflow-y-auto">
                {AM_SLOTS.map(renderSlotRow)}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/30 overflow-hidden">
              <div className="bg-[var(--ss-surface-2)] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-indigo-500 border-b border-[var(--ss-border)]">
                12:00 PM — 12:00 AM (30m Slots)
              </div>
              <div className="max-h-[480px] overflow-y-auto">
                {PM_SLOTS.map(renderSlotRow)}
              </div>
            </div>
          </div>
        </section>

        {/* Right Live Daily Time Summary */}
        <aside className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 shadow-sm space-y-4 h-fit">
          <h3 className="font-display text-lg font-extrabold flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-500" />
            Daily Summary
          </h3>

          <div className="space-y-3">
            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
                STUDY
              </span>
              <span className="font-mono text-2xl font-extrabold text-indigo-500">
                {dailySummary.studyHrs}h
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                PLANNED
              </span>
              <span className="font-mono text-2xl font-extrabold text-emerald-500">
                {dailySummary.plannedHrs}h
              </span>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-500">
                FREE
              </span>
              <span className="font-mono text-2xl font-extrabold text-amber-500">
                {dailySummary.freeHrs}h
              </span>
            </div>
          </div>

          {/* Live Time Breakdown by Activity */}
          <div className="pt-4 border-t border-[var(--ss-border)] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-400">
                Time Breakdown by Activity
              </h4>
            </div>

            {dailySummary.activityBreakdown.length === 0 ? (
              <p className="text-xs text-slate-400 leading-relaxed">
                Paint 30-min slots on the grid to see your exact time split by activity.
              </p>
            ) : (
              <div className="space-y-2.5">
                {dailySummary.activityBreakdown.map((act) => (
                  <div
                    key={act.id}
                    className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-2 truncate">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: act.color }}
                        />
                        <span className="truncate">{act.label}</span>
                      </span>
                      <span className="font-mono font-extrabold shrink-0">
                        {formatMinutesAsHoursMins(act.minutes)}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800/30 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${act.pctOfPlanned}%`,
                          backgroundColor: act.color,
                        }}
                      />
                    </div>
                    <div className="text-right font-mono text-xs font-bold text-slate-400">
                      {act.pctOfPlanned}% of planned
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* =================================================================
          5. CLICK '+' SLOT TASK MODAL ("What is your task at this particular time?")
      ================================================================= */}
      {slotPrompt && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmSlotTask}
            className="w-full max-w-md rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
                  {slotPrompt.activityLabel} • {slotPrompt.slotLabel}
                </span>
                <h3 className="font-display text-xl font-extrabold mt-0.5">
                  What is your task at this particular time?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSlotPrompt(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                aria-label="Close slot task modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label htmlFor="slot-task-title" className="block text-sm font-bold mb-1">
                Task / Chapter
              </label>
              <input
                id="slot-task-title"
                type="text"
                value={slotTaskTitle}
                onChange={(e) => {
                  setSlotTaskTitle(e.target.value);
                  setSlotTaskError('');
                }}
                placeholder="e.g., Solve HC Verma Ch. 5 Questions 1–20"
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
                autoFocus
              />
            </div>

            <div>
              <label htmlFor="slot-task-subject" className="block text-sm font-bold mb-1">
                Subject
              </label>
              <select
                id="slot-task-subject"
                value={slotTaskSubject}
                onChange={(e) => setSlotTaskSubject(e.target.value)}
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base font-semibold"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="slot-start" className="block text-xs font-bold mb-1">
                  Start Time
                </label>
                <input
                  id="slot-start"
                  type="time"
                  value={slotStartTime}
                  onChange={(e) => {
                    setSlotStartTime(e.target.value);
                    setSlotTaskError('');
                  }}
                  className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="slot-end" className="block text-xs font-bold mb-1">
                  End Time
                </label>
                <input
                  id="slot-end"
                  type="time"
                  value={slotEndTime}
                  onChange={(e) => {
                    setSlotEndTime(e.target.value);
                    setSlotTaskError('');
                  }}
                  className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-sm"
                />
              </div>
            </div>

            {slotTaskError && (
              <p className="text-xs font-bold text-rose-500 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {slotTaskError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSlotPrompt(null)}
                className="rounded-xl border border-[var(--ss-border)] px-4 py-2.5 text-sm font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
              >
                Add to To-Do List (0 XP)
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
