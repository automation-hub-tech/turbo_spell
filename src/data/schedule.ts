import type { Word } from '../types';

/** First curriculum day. Index 0 in the ordered word bank. */
export const SCHEDULE_START = '2026-12-07';

const HK_OFFSET = '+08:00';

export function hkToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export function hkDateTimeLabel(instant: string | Date): string {
  const date = typeof instant === 'string' ? new Date(instant) : instant;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}年${Number(get('month'))}月${Number(get('day'))}日 ${get('hour')}:${get('minute')}:${get('second')}（香港時間）`;
}

export function hkNowInput(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}

/** Treat a datetime-local value as Hong Kong wall time. */
export function hkInputToIso(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const date = new Date(`${value}:00${HK_OFFSET}`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

export function formatHKDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${year}年${Number(month)}月${Number(day)}日`;
}

/** Kid-facing day name: 今天, 昨天, or a calendar date. */
export function dayLabel(isoDate: string, today: string): string {
  if (isoDate === today) return '今天';
  if (addDays(today, -1) === isoDate) return '昨天';
  return formatHKDate(isoDate);
}

export function daysFromStart(isoDate: string): number {
  const start = Date.parse(`${SCHEDULE_START}T00:00:00${HK_OFFSET}`);
  const current = Date.parse(`${isoDate}T00:00:00${HK_OFFSET}`);
  return Math.round((current - start) / 86_400_000);
}

export function addDays(isoDate: string, days: number): string {
  const time = Date.parse(`${isoDate}T00:00:00${HK_OFFSET}`) + days * 86_400_000;
  return hkToday(new Date(time));
}

/**
 * Ordered bank, one word per Hong Kong calendar day from 2026-12-07.
 * A per-date override wins. Dates before the start stay on word 1.
 * After the bank ends, the schedule wraps so there is always a word.
 */
export function wordForDate(
  isoDate: string,
  words: Word[],
  overrides: Record<string, string>,
): Word | null {
  if (words.length === 0) return null;
  const overrideId = overrides[isoDate];
  if (overrideId) {
    const overridden = words.find((word) => word.id === overrideId);
    if (overridden) return overridden;
  }
  const delta = daysFromStart(isoDate);
  const index = delta < 0 ? 0 : delta % words.length;
  return words[index] ?? null;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00${HK_OFFSET}`);
  return Number.isFinite(time) && hkToday(new Date(time)) === value;
}
