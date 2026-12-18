/**
 * Local-timezone safe YYYY-MM-DD date helpers.
 * Avoids UTC offset bugs so "today" and "last 7 days" are always accurate in the user's browser.
 */

export function formatLocalDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayStr() {
  return formatLocalDate(new Date());
}

export function parseLocalDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d, 0, 0, 0, 0);
  if (
    dt.getFullYear() !== y ||
    dt.getMonth() !== m - 1 ||
    dt.getDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function addDays(dateStr, days) {
  const dt = parseLocalDate(dateStr);
  if (!dt) return getTodayStr();
  dt.setDate(dt.getDate() + Number(days));
  return formatLocalDate(dt);
}

/**
 * Returns integer days from `fromDateStr` to `toDateStr` (positive when to > from).
 */
export function diffDays(fromDateStr, toDateStr) {
  const a = parseLocalDate(fromDateStr);
  const b = parseLocalDate(toDateStr);
  if (!a || !b) return 0;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((b.getTime() - a.getTime()) / msPerDay);
}

/**
 * Strict IAIB Rule:
 * "This week" MUST calculate strictly the last 7 days (today plus the 6 preceding days).
 */
export function isWithinLast7Days(dateStr, todayStr = getTodayStr()) {
  const delta = diffDays(dateStr, todayStr);
  return delta >= 0 && delta <= 6;
}

export function getLast7Days(todayStr = getTodayStr()) {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    days.push(addDays(todayStr, -i));
  }
  return days;
}

export function formatDisplayDate(dateStr) {
  const dt = parseLocalDate(dateStr);
  if (!dt) return dateStr || '';
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr) {
  const dt = parseLocalDate(dateStr);
  if (!dt) return dateStr || '';
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatWeekdayShort(dateStr) {
  const dt = parseLocalDate(dateStr);
  if (!dt) return '';
  return dt.toLocaleDateString('en-US', { weekday: 'short' });
}

export function getMonthCalendarGrid(year, monthIndex) {
  const firstOfMonth = new Date(year, monthIndex, 1);
  const startDayOfWeek = firstOfMonth.getDay(); // 0 = Sun
  const gridStart = new Date(year, monthIndex, 1 - startDayOfWeek);
  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i
    );
    cells.push({
      dateStr: formatLocalDate(d),
      dayNumber: d.getDate(),
      inCurrentMonth: d.getMonth() === monthIndex,
    });
  }
  return cells;
}

export function getWeekCalendarDays(anchorDateStr) {
  const anchor = parseLocalDate(anchorDateStr) || new Date();
  const dayOfWeek = anchor.getDay();
  const sunday = new Date(
    anchor.getFullYear(),
    anchor.getMonth(),
    anchor.getDate() - dayOfWeek
  );
  const days = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(
      sunday.getFullYear(),
      sunday.getMonth(),
      sunday.getDate() + i
    );
    days.push({
      dateStr: formatLocalDate(d),
      dayNumber: d.getDate(),
      inCurrentMonth: true,
    });
  }
  return days;
}

export function timeToMinutes(hhmm) {
  if (!hhmm || typeof hhmm !== 'string' || !hhmm.includes(':')) return 0;
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function calculateSleepDurationHours(bedtime, wakeup) {
  const bedMin = timeToMinutes(bedtime);
  const wakeMin = timeToMinutes(wakeup);
  let diffMin = wakeMin - bedMin;
  if (diffMin <= 0) {
    diffMin += 24 * 60;
  }
  return Math.round((diffMin / 60) * 10) / 10;
}

export function formatMinutesAsHoursMins(totalMinutes) {
  const mins = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatLocalTimeLabel(date = new Date()) {
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const suffix = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${minutes} ${suffix}`;
}
