// @polaris/generated — edit with caution
import type { ISODateString } from '@polaris/types';

/** Returns the current UTC datetime as an ISO 8601 string. */
export function nowISO(): ISODateString {
  return new Date().toISOString();
}

/** Adds a number of days to a date and returns a new Date. */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Formats a Date to YYYY-MM-DD. */
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0] ?? '';
}

/** Returns true if the date is in the past. */
export function isPast(date: Date): boolean {
  return date < new Date();
}

/** Returns true if the date is in the future. */
export function isFuture(date: Date): boolean {
  return date > new Date();
}

/**
 * Parses an ISO date string to a Date object.
 * Throws if the string is invalid.
 */
export function parseISO(isoString: ISODateString): Date {
  const date = new Date(isoString);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date string: "${isoString}"`);
  }
  return date;
}
