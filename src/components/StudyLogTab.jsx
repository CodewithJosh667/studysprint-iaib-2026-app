import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  Check,
  ClipboardCheck,
  Clock,
  Edit3,
  Filter,
  PenLine,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  formatDisplayDate,
  formatLocalTimeLabel,
  formatMinutesAsHoursMins,
  formatWeekdayShort,
  getTodayStr,
  parseLocalDate,
} from '../utils/dateUtils';

const SUBJECT_PALETTE = [
  '#6366F1',
  '#10B981',
  '#F59E0B',
  '#EC4899',
  '#06B6D4',
  '#8B5CF6',
  '#EF4444',
];

function validateLogFields({ date, subject, topic, minutes, confidence }, todayStr) {
  const errors = {};
  const dt = parseLocalDate(date);
  if (!date || !dt) {
    errors.date = 'Enter a valid calendar date.';
  } else if (date > todayStr) {
    errors.date = 'Date cannot be in the future.';
  }

  if (!subject || !String(subject).trim()) {
    errors.subject = 'Please choose a subject.';
  }

  if (!topic || !String(topic).trim()) {
    errors.topic = 'Topic / Notes cannot be blank.';
  }

  const minsRaw = String(minutes ?? '').trim();
  if (!minsRaw) {
    errors.minutes = 'Minutes studied is required.';
  } else if (!/^\d+$/.test(minsRaw)) {
    errors.minutes = 'Enter a positive whole number of minutes (1–1440, no decimals).';
  } else {
    const minsNum = Number(minsRaw);
    if (minsNum < 1 || minsNum > 1440) {
      errors.minutes = 'Minutes studied must be between 1 and 1440.';
    }
  }

  const confNum = Number(confidence);
  if (!Number.isInteger(confNum) || confNum < 1 || confNum > 5) {
    errors.confidence = 'Pick a confidence rating from 1 to 5.';
  }

  return errors;
}

export default function StudyLogTab({
  studyLogs,
  mockResults,
  subjects,
  prefillData,
  focusSignal,
  onClearPrefill,
  onAddLog,
  onUpdateLog,
  onDeleteLog,
  onAddCustomSubject,
  onLaunchSubjectFocus,
}) {
  const todayStr = getTodayStr();

  // Separate Subject Tab Bar state ('All Logs' or specific subject name)
  const [selectedSubjectTab, setSelectedSubjectTab] = useState('All');
  const [selectedCalendarDate, setSelectedCalendarDate] = useState('');

  // Custom subject modal/inline bar
  const [addingSubject, setAddingSubject] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectError, setNewSubjectError] = useState('');

  // F1 Add Form State
  const [date, setDate] = useState(todayStr);
  const [subject, setSubject] = useState(subjects[0] || 'Physics');
  const [customSubjectMode, setCustomSubjectMode] = useState(false);
  const [topic, setTopic] = useState('');
  const [minutes, setMinutes] = useState('');
  const [confidence, setConfidence] = useState(3);
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');

  // F3 Edit State
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [editErrors, setEditErrors] = useState({});

  // F4 Filter & Search State
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterFrom, setFilterFrom] = useState('');
  const [filterTo, setFilterTo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const f1TopicRef = useRef(null);
  const historyRef = useRef(null);
  const searchRef = useRef(null);

  // Sync subject dropdown if stream subjects change (unless typing custom subject)
  useEffect(() => {
    if (!customSubjectMode && subjects.length > 0 && !subjects.includes(subject)) {
      setSubject(subjects[0]);
    }
  }, [subjects, subject, customSubjectMode]);

  // Apply prefill from Focus / Alerts / Mocks
  useEffect(() => {
    if (!prefillData) return;
    if (prefillData.date) setDate(prefillData.date);
    if (prefillData.subject) setSubject(prefillData.subject);
    if (typeof prefillData.topic === 'string') setTopic(prefillData.topic);
    if (prefillData.minutes) setMinutes(String(prefillData.minutes));
    setFormErrors({});
    setFormSubmitted(false);
  }, [prefillData]);

  // Respond to F1 / F2 / F3 / F4 global shortcuts
  useEffect(() => {
    if (!focusSignal?.id) return;
    if (focusSignal.type === 'f1') {
      f1TopicRef.current?.focus?.();
      f1TopicRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    } else if (focusSignal.type === 'f2' || focusSignal.type === 'f3') {
      historyRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    } else if (focusSignal.type === 'f4') {
      searchRef.current?.focus?.();
      searchRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }
  }, [focusSignal]);

  // Subject Summary Metrics + Chart Data
  const subjectStats = useMemo(() => {
    const map = {};
    subjects.forEach((s) => {
      map[s] = { subject: s, minutes: 0, count: 0, confSum: 0 };
    });
    (studyLogs || []).forEach((log) => {
      if (!map[log.subject]) {
        map[log.subject] = { subject: log.subject, minutes: 0, count: 0, confSum: 0 };
      }
      map[log.subject].minutes += Number(log.minutes || 0);
      map[log.subject].count += 1;
      map[log.subject].confSum += Number(log.confidence || 0);
    });
    return Object.values(map).map((item, idx) => ({
      ...item,
      hours: Math.round((item.minutes / 60) * 10) / 10,
      avgConfidence:
        item.count > 0 ? Math.round((item.confSum / item.count) * 10) / 10 : 0,
      color: SUBJECT_PALETTE[idx % SUBJECT_PALETTE.length],
    }));
  }, [subjects, studyLogs]);

  // F2 Newest-first + F4 Filtering + Subject Tab + Calendar Date filter
  const filteredLogs = useMemo(() => {
    const sorted = [...(studyLogs || [])].sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return Number(b.createdAt || 0) - Number(a.createdAt || 0);
    });

    return sorted.filter((log) => {
      if (
        selectedSubjectTab !== 'All' &&
        (log.subject || '').trim().toLowerCase() !== selectedSubjectTab.toLowerCase()
      ) {
        return false;
      }
      if (selectedCalendarDate && log.date !== selectedCalendarDate) {
        return false;
      }
      if (
        filterSubject !== 'All' &&
        (log.subject || '').trim().toLowerCase() !== filterSubject.toLowerCase()
      ) {
        return false;
      }
      if (filterFrom && log.date < filterFrom) return false;
      if (filterTo && log.date > filterTo) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${log.subject} ${log.topic} ${log.date}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    studyLogs,
    selectedSubjectTab,
    selectedCalendarDate,
    filterSubject,
    filterFrom,
    filterTo,
    searchQuery,
  ]);

  const subjectMocks = useMemo(() => {
    if (selectedSubjectTab === 'All') return [];
    return (mockResults || []).filter((m) => m.subject === selectedSubjectTab);
  }, [mockResults, selectedSubjectTab]);

  // Live validation helper on field change
  const updateLiveField = (field, val) => {
    const draft = { date, subject, topic, minutes, confidence, [field]: val };
    if (field === 'date') setDate(val);
    if (field === 'subject') setSubject(val);
    if (field === 'topic') setTopic(val);
    if (field === 'minutes') setMinutes(val);
    if (field === 'confidence') setConfidence(val);

    if (formSubmitted || field === 'minutes' || field === 'date') {
      const nextErr = validateLogFields(draft, todayStr);
      if (formSubmitted) {
        setFormErrors(nextErr);
      } else {
        setFormErrors((prev) => ({ ...prev, [field]: nextErr[field] || '' }));
      }
    }
  };

  const handleF1Submit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    const errors = validateLogFields({ date, subject, topic, minutes, confidence }, todayStr);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onAddLog({
      date,
      loggedTime: prefillData?.loggedTime || formatLocalTimeLabel(new Date()),
      subject: subject.trim(),
      topic: topic.trim(),
      minutes: Number(minutes.trim()),
      confidence: Number(confidence),
    });

    setCustomSubjectMode(false);
    setSubject(subjects[0] || 'Physics');
    setTopic('');
    setMinutes('');
    setConfidence(3);
    setFormErrors({});
    setFormSubmitted(false);
    setSavedBanner('Session logged! (+1 XP) • Dashboard & Alerts updated.');
    setTimeout(() => setSavedBanner(''), 3000);
  };

  const handleSaveEdit = (logId) => {
    if (!editDraft) return;
    const errors = validateLogFields(editDraft, todayStr);
    setEditErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onUpdateLog({
      ...editDraft,
      id: logId,
      topic: editDraft.topic.trim(),
      minutes: Number(String(editDraft.minutes).trim()),
      confidence: Number(editDraft.confidence),
    });
    setEditingId(null);
    setEditDraft(null);
    setEditErrors({});
  };

  const handleCreateCustomSubject = (e) => {
    e.preventDefault();
    const trimmed = newSubjectName.trim();
    if (!trimmed) {
      setNewSubjectError('Subject name cannot be blank.');
      return;
    }
    if (subjects.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setNewSubjectError(`"${trimmed}" already exists.`);
      return;
    }
    onAddCustomSubject(trimmed);
    setSubject(trimmed);
    setSelectedSubjectTab(trimmed);
    setNewSubjectName('');
    setNewSubjectError('');
    setAddingSubject(false);
  };

  return (
    <div id="tour-log" className="space-y-6">
      {/* =================================================================
          1. TOP STUDY BREAKDOWN GRAPH + CALENDAR DATE PICKER
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
              Analytics &amp; Calendar Lookup
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
              Study Log &amp; Subject Diaries
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label
              htmlFor="log-calendar-lookup"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 dark:text-slate-300"
            >
              <Calendar className="w-4 h-4 text-indigo-500" />
              Inspect Date:
            </label>
            <input
              id="log-calendar-lookup"
              type="date"
              max={todayStr}
              value={selectedCalendarDate}
              onChange={(e) => setSelectedCalendarDate(e.target.value)}
              className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3 py-2 text-sm font-semibold"
            />
            {selectedCalendarDate && (
              <button
                type="button"
                onClick={() => setSelectedCalendarDate('')}
                className="inline-flex items-center gap-1 rounded-xl bg-rose-500/15 text-rose-500 px-3 py-2 text-xs font-bold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Clear Date
              </button>
            )}
          </div>
        </div>

        {/* Breakdown Bar Chart */}
        <div className="h-56 w-full rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={subjectStats} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis
                dataKey="subject"
                tick={{ fontSize: 12, fontWeight: 700, fill: '#94A3B8' }}
              />
              <YAxis
                tick={{ fontSize: 12, fontWeight: 600, fill: '#94A3B8' }}
                unit="m"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#334155',
                  borderRadius: '14px',
                  color: '#F8FAFC',
                  fontSize: '13px',
                }}
                formatter={(val) => [`${val} mins (${Math.round((val / 60) * 10) / 10} hrs)`, 'Studied']}
              />
              <Bar dataKey="minutes" radius={[10, 10, 0, 0]}>
                {subjectStats.map((entry) => (
                  <Cell key={entry.subject} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* =================================================================
          2. SEPARATE SUBJECT TABS BAR + DEDICATED SUBJECT DIARY HEADER
      ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedSubjectTab('All')}
            className={`shrink-0 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer min-h-[42px] ${
              selectedSubjectTab === 'All'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400'
            }`}
          >
            All Logs ({(studyLogs || []).length})
          </button>

          {subjects.map((sub) => {
            const st = subjectStats.find((s) => s.subject === sub);
            const active = selectedSubjectTab === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubjectTab(sub)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer min-h-[42px] ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'border border-[var(--ss-border)] bg-[var(--ss-surface)] hover:border-indigo-400'
                }`}
              >
                <span>{sub}</span>
                <span
                  className={`font-mono text-xs px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-white/20 text-white' : 'bg-[var(--ss-surface-2)] text-slate-500'
                  }`}
                >
                  {st?.count || 0}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setAddingSubject((v) => !v);
              setNewSubjectError('');
            }}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-2xl border border-dashed border-indigo-400/60 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2.5 text-sm font-bold text-indigo-600 dark:text-indigo-300 cursor-pointer min-h-[42px]"
          >
            <Plus className="w-4 h-4" /> Add Subject
          </button>
        </div>

        {addingSubject && (
          <form
            onSubmit={handleCreateCustomSubject}
            className="rounded-2xl border border-indigo-400/40 bg-[var(--ss-surface)] p-4 flex flex-col sm:flex-row items-stretch sm:items-start gap-3"
          >
            <div className="flex-1">
              <input
                type="text"
                value={newSubjectName}
                onChange={(e) => {
                  setNewSubjectName(e.target.value);
                  setNewSubjectError('');
                }}
                placeholder="Enter custom subject (e.g., Computer Science)"
                className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)] px-3.5 py-2.5 text-base"
              />
              {newSubjectError && (
                <p className="text-sm font-bold text-rose-500 mt-1">{newSubjectError}</p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[42px]"
              >
                Save Subject
              </button>
              <button
                type="button"
                onClick={() => setAddingSubject(false)}
                className="rounded-xl border border-[var(--ss-border)] px-3.5 py-2.5 text-sm font-bold cursor-pointer min-h-[42px]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Dedicated Isolated Subject Diary Card */}
        {selectedSubjectTab !== 'All' && (
          <div className="rounded-3xl border border-indigo-500/35 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 p-5 sm:p-6 space-y-4">
            {(() => {
              const st = subjectStats.find((s) => s.subject === selectedSubjectTab) || {
                minutes: 0,
                count: 0,
                avgConfidence: 0,
              };
              return (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
                        Isolated Subject Diary
                      </span>
                      <h2 className="font-display text-2xl font-extrabold mt-0.5">
                        {selectedSubjectTab}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLaunchSubjectFocus(selectedSubjectTab)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 text-sm font-bold cursor-pointer min-h-[44px]"
                    >
                      <Play className="w-4 h-4 fill-current" /> Focus on {selectedSubjectTab}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
                      <div className="text-xs font-bold text-slate-500">Total Studied</div>
                      <div className="font-mono text-2xl font-extrabold text-indigo-500 mt-1">
                        {formatMinutesAsHoursMins(st.minutes)}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
                      <div className="text-xs font-bold text-slate-500">Average Confidence</div>
                      <div className="font-mono text-2xl font-extrabold text-amber-500 mt-1">
                        {st.count > 0 ? `${st.avgConfidence} / 5` : '—'}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-4">
                      <div className="text-xs font-bold text-slate-500">Mocks Completed</div>
                      <div className="font-mono text-2xl font-extrabold text-emerald-500 mt-1">
                        {subjectMocks.length}
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </section>

      {/* =================================================================
          3. F1: ADD STUDY ENTRY FORM (+1 XP & STRICT INTEGER VALIDATION)
      ================================================================= */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-extrabold rounded-lg bg-indigo-500/15 text-indigo-500 px-2.5 py-1">
              F1
            </span>
            <h2 className="font-display text-xl font-extrabold">
              Add Study Entry (+1 XP)
            </h2>
          </div>
          {prefillData && (
            <button
              type="button"
              onClick={() => {
                onClearPrefill();
                setTopic('');
                setMinutes('');
              }}
              className="text-xs font-bold text-indigo-500 hover:underline cursor-pointer"
            >
              Prefilled from Focus/Action • Clear
            </button>
          )}
        </div>

        {savedBanner && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-600 dark:text-emerald-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            {savedBanner}
          </div>
        )}

        <form onSubmit={handleF1Submit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date */}
            <div>
              <label htmlFor="f1-date" className="block text-sm font-bold mb-1.5">
                Date
              </label>
              <input
                id="f1-date"
                type="date"
                max={todayStr}
                value={date}
                onChange={(e) => updateLiveField('date', e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-base bg-[var(--ss-surface-2)] ${
                  formErrors.date ? 'border-rose-500' : 'border-[var(--ss-border)]'
                }`}
              />
              {formErrors.date && (
                <p className="text-xs font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {formErrors.date}
                </p>
              )}
            </div>

            {/* Subject */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="f1-subject" className="text-sm font-bold">
                  Subject
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setCustomSubjectMode((v) => {
                      const next = !v;
                      if (next) setSubject('');
                      else setSubject(subjects[0] || 'Physics');
                      return next;
                    });
                  }}
                  className="text-xs font-bold text-indigo-400 hover:underline cursor-pointer"
                >
                  {customSubjectMode ? 'Use dropdown' : 'Type custom'}
                </button>
              </div>
              {customSubjectMode ? (
                <input
                  id="f1-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => updateLiveField('subject', e.target.value)}
                  placeholder="e.g., science - optics"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-base bg-[var(--ss-surface-2)] ${
                    formErrors.subject ? 'border-rose-500' : 'border-[var(--ss-border)]'
                  }`}
                />
              ) : (
                <select
                  id="f1-subject"
                  value={subject}
                  onChange={(e) => updateLiveField('subject', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-base bg-[var(--ss-surface-2)] ${
                    formErrors.subject ? 'border-rose-500' : 'border-[var(--ss-border)]'
                  }`}
                >
                  {subjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              )}
              {formErrors.subject && (
                <p className="text-xs font-bold text-rose-500 mt-1">{formErrors.subject}</p>
              )}
            </div>

            {/* Minutes Studied (Strict Whole Integer 1-1440) */}
            <div>
              <label htmlFor="f1-minutes" className="block text-sm font-bold mb-1.5">
                Minutes Studied (1–1440)
              </label>
              <input
                id="f1-minutes"
                type="text"
                inputMode="numeric"
                value={minutes}
                onChange={(e) => updateLiveField('minutes', e.target.value)}
                placeholder="e.g., 45"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-base bg-[var(--ss-surface-2)] font-mono ${
                  formErrors.minutes ? 'border-rose-500' : 'border-[var(--ss-border)]'
                }`}
              />
              {formErrors.minutes && (
                <p className="text-xs font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {formErrors.minutes}
                </p>
              )}
            </div>

            {/* Confidence 1-5 Clean Pill Buttons Only */}
            <div>
              <span className="block text-sm font-bold mb-1.5">
                Confidence Rating (1–5)
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Confidence 1 to 5">
                {[1, 2, 3, 4, 5].map((lvl) => {
                  const active = confidence === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateLiveField('confidence', lvl)}
                      className={`flex-1 rounded-xl py-2.5 font-mono text-base font-extrabold transition-all cursor-pointer min-h-[44px] ${
                        active
                          ? lvl <= 2
                            ? 'bg-rose-600 text-white shadow'
                            : lvl === 3
                            ? 'bg-amber-500 text-slate-950 shadow'
                            : 'bg-emerald-600 text-white shadow'
                          : 'border border-[var(--ss-border)] bg-[var(--ss-surface-2)] hover:border-indigo-400'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
              {formErrors.confidence && (
                <p className="text-xs font-bold text-rose-500 mt-1">{formErrors.confidence}</p>
              )}
            </div>
          </div>

          {/* Topic / Task */}
          <div>
            <label htmlFor="f1-topic" className="block text-sm font-bold mb-1.5">
              Topic / Task Studied
            </label>
            <input
              ref={f1TopicRef}
              id="f1-topic"
              type="text"
              value={topic}
              onChange={(e) => updateLiveField('topic', e.target.value)}
              placeholder="e.g., Rotational Dynamics — Moment of Inertia PYQs"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-base bg-[var(--ss-surface-2)] ${
                formErrors.topic ? 'border-rose-500' : 'border-[var(--ss-border)]'
              }`}
            />
            {formErrors.topic && (
              <p className="text-xs font-bold text-rose-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {formErrors.topic}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-base font-extrabold shadow-lg cursor-pointer min-h-[48px]"
            >
              <PenLine className="w-4 h-4" />
              Save Study Entry (+1 XP)
            </button>
          </div>
        </form>
      </section>

      {/* =================================================================
          4. F4: FILTER & SEARCH + F2/F3: SAVED HISTORY (NEWEST FIRST)
      ================================================================= */}
      <section
        ref={historyRef}
        className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-extrabold rounded-lg bg-emerald-500/15 text-emerald-500 px-2.5 py-1">
              F2–F4
            </span>
            <h2 className="font-display text-xl font-extrabold">
              {selectedSubjectTab === 'All'
                ? 'Saved Study History (Newest First)'
                : `${selectedSubjectTab} Chronological Diary`}
            </h2>
          </div>
          <span className="text-sm font-bold text-slate-500">
            Showing {filteredLogs.length} record{filteredLogs.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* F4 Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/70 p-3.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="F4: Keyword search..."
              className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] pl-9 pr-3 py-2 text-sm"
            />
          </div>

          <select
            aria-label="Filter by subject"
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm font-semibold"
          >
            <option value="All">All Subjects</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <input
            type="date"
            aria-label="Filter from date"
            value={filterFrom}
            onChange={(e) => setFilterFrom(e.target.value)}
            className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
          />

          <div className="flex items-center gap-2">
            <input
              type="date"
              aria-label="Filter to date"
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
              className="flex-1 rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
            />
            {(filterSubject !== 'All' || filterFrom || filterTo || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setFilterSubject('All');
                  setFilterFrom('');
                  setFilterTo('');
                  setSearchQuery('');
                }}
                className="rounded-xl bg-rose-500/15 text-rose-500 px-3 py-2 text-xs font-bold cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* History List */}
        {filteredLogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--ss-border)] p-8 text-center space-y-2">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-base font-bold">No study logs match this view yet.</p>
            <p className="text-sm text-slate-500">
              Log your first session above using F1 or start a Focus Sprint!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLogs.map((log) => {
              const isEditing = editingId === log.id;
              if (isEditing && editDraft) {
                return (
                  <div
                    key={log.id}
                    className="rounded-2xl border-2 border-indigo-500 bg-[var(--ss-surface-2)] p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <input
                          type="date"
                          max={todayStr}
                          value={editDraft.date}
                          onChange={(e) =>
                            setEditDraft((d) => ({ ...d, date: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
                        />
                        {editErrors.date && (
                          <p className="text-xs font-bold text-rose-500 mt-1">{editErrors.date}</p>
                        )}
                      </div>
                      <select
                        value={editDraft.subject}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, subject: e.target.value }))
                        }
                        className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
                      >
                        {subjects.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <div>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={editDraft.minutes}
                          onChange={(e) =>
                            setEditDraft((d) => ({ ...d, minutes: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm font-mono"
                        />
                        {editErrors.minutes && (
                          <p className="text-xs font-bold text-rose-500 mt-1">{editErrors.minutes}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setEditDraft((d) => ({ ...d, confidence: c }))}
                            className={`flex-1 rounded-lg py-2 font-mono text-sm font-bold cursor-pointer ${
                              editDraft.confidence === c
                                ? 'bg-indigo-600 text-white'
                                : 'bg-[var(--ss-surface)] border border-[var(--ss-border)]'
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        value={editDraft.topic}
                        onChange={(e) =>
                          setEditDraft((d) => ({ ...d, topic: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] px-3 py-2 text-sm"
                      />
                      {editErrors.topic && (
                        <p className="text-xs font-bold text-rose-500 mt-1">{editErrors.topic}</p>
                      )}
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditDraft(null);
                          setEditErrors({});
                        }}
                        className="rounded-xl border border-[var(--ss-border)] px-3.5 py-2 text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(log.id)}
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Save Changes
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={log.id}
                  className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-indigo-400/60 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-500/15 text-indigo-400 px-2.5 py-1 text-xs font-extrabold">
                        {log.subject}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {formatWeekdayShort(log.date)}, {formatDisplayDate(log.date)}
                        {log.loggedTime ? ` • ${log.loggedTime}` : ''}
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold ${
                          log.confidence <= 2
                            ? 'bg-rose-500/15 text-rose-500'
                            : log.confidence === 3
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        Conf {log.confidence}/5
                      </span>
                    </div>
                    <p className="text-base font-bold break-words">{log.topic}</p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ss-surface)] border border-[var(--ss-border)] px-3 py-1.5 font-mono text-sm font-extrabold">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      {log.minutes}m
                    </span>
                    <button
                      type="button"
                      aria-label={`Edit ${log.topic}`}
                      onClick={() => {
                        setEditingId(log.id);
                        setEditDraft({ ...log, minutes: String(log.minutes) });
                        setEditErrors({});
                      }}
                      className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-2.5 hover:border-indigo-400 hover:text-indigo-500 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${log.topic}`}
                      onClick={() => onDeleteLog(log.id)}
                      className="rounded-xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-2.5 hover:border-rose-400 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
