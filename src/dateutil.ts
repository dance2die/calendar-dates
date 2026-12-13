/**
 * Metadata tag indicating whether a calendar cell belongs to the previous,
 * current, or next month.
 */
export const monthTypes = {
  PREVIOUS: "previous",
  CURRENT: "current",
  NEXT: "next",
} as const;

export type MonthType = (typeof monthTypes)[keyof typeof monthTypes];

/**
 * Single calendar entry with day-of-month, ISO date string, and month type.
 */
export interface CalendarDate {
  date: number;
  iso: string;
  type: MonthType;
}

/**
 * Six-row by seven-column calendar matrix.
 */
export type CalendarMatrix = CalendarDate[][];

interface RawCalendarDate {
  date: number;
  iso: string;
}

export const MIN_YEAR = 1;
export const MAX_YEAR = 9999;

const DAYS_IN_CALENDAR_GRID = 42;

const isDateInstance = (value: unknown): value is Date =>
  value instanceof Date ||
  Object.prototype.toString.call(value) === "[object Date]";

/**
 * Throws a TypeError if the input is not a valid Date instance.
 */
export function throwIfDateIsInvalid(date: unknown): asserts date is Date {
  if (!isDateInstance(date) || Number.isNaN(date.getTime())) {
    throw new TypeError("Invalid date was passed");
  }
}

/**
 * Throws a RangeError if the Date's year falls outside 0001..9999.
 */
export const throwIfDateIsOutOfRange = (date: Date): void => {
  const year = date.getFullYear();
  if (year < MIN_YEAR || year > MAX_YEAR) {
    throw new RangeError(
      "Date is out of range: It should be between 0001-01-01 and 9999-12-31",
    );
  }
};

// Construct at local noon and apply setFullYear so years 0..99 are not mapped
// to 1900..1999 and midnight DST shifts cannot roll the calendar day backward.
const createLocalDate = (year: number, month: number, day = 1): Date => {
  const d = new Date(2000, 0, 1, 12, 0, 0, 0);
  d.setFullYear(year, month, day);
  return d;
};

const pad = (value: number, width = 2, padCharacter = "0"): string =>
  String(value).padStart(width, padCharacter);

/**
 * Formats a Date in local YYYY-MM-DD notation with a 4-digit padded year.
 */
export const iso8601 = (date: Date): string =>
  `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/**
 * Returns the last day-of-month (28..31) for the given Date's month.
 */
export const getLastDate = (date: Date): number =>
  createLocalDate(date.getFullYear(), date.getMonth() + 1, 0).getDate();

/**
 * Returns the 0-based weekday index (0 = Sun .. 6 = Sat) of the first day of the month.
 */
export const getFirstDayIndex = (date: Date): number =>
  createLocalDate(date.getFullYear(), date.getMonth(), 1).getDay();

const buildMonthDates = (
  year: number,
  month: number,
  length: number,
  startDay = 1,
): RawCalendarDate[] =>
  Array.from({ length }, (_, index) => {
    const day = startDay + index;
    return {
      date: day,
      iso: iso8601(createLocalDate(year, month, day)),
    };
  });

/**
 * Returns day entries for the month of the provided Date.
 */
export const getCurrentDates = (currentDate: Date): RawCalendarDate[] =>
  buildMonthDates(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    getLastDate(currentDate),
  );

/**
 * Returns trailing days from the preceding month needed to pad the first week.
 */
export const getPreviousDates = (currentDate: Date): RawCalendarDate[] => {
  const prevYear = currentDate.getFullYear();
  const prevMonth = currentDate.getMonth() - 1;
  const prevMonthLastDate = getLastDate(createLocalDate(prevYear, prevMonth));
  const firstDayIndex = getFirstDayIndex(currentDate);
  const startDay = prevMonthLastDate - firstDayIndex + 1;

  return buildMonthDates(prevYear, prevMonth, firstDayIndex, startDay);
};

/**
 * Returns leading days from the following month needed to fill a 42-day grid.
 */
export const getNextDates = (
  currentDate: Date,
  daysSoFar: number,
): RawCalendarDate[] =>
  buildMonthDates(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    DAYS_IN_CALENDAR_GRID - daysSoFar,
  );

const withType = (dates: RawCalendarDate[], type: MonthType): CalendarDate[] =>
  dates.map(({ date, iso }) => ({ date, iso, type }));

/**
 * Validates the input Date and resolves a 42-day list of calendar entries.
 */
export const getDatesWithMetadata = async (
  date: Date,
): Promise<CalendarDate[]> => {
  throwIfDateIsInvalid(date);
  throwIfDateIsOutOfRange(date);

  const previousDates = withType(getPreviousDates(date), monthTypes.PREVIOUS);
  const currentDates = withType(getCurrentDates(date), monthTypes.CURRENT);
  const combined = [...previousDates, ...currentDates];
  const nextDates = withType(
    getNextDates(date, combined.length),
    monthTypes.NEXT,
  );

  return [...combined, ...nextDates];
};
