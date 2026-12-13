import {
  getDatesWithMetadata,
  type CalendarDate,
  type CalendarMatrix,
  type MonthType,
} from "./dateutil";

/**
 * Generates calendar dates and 6x7 date matrices for a given month.
 */
class CalendarDates {
  /**
   * Returns a 42-entry list of calendar dates covering a 6-week calendar grid
   * for the month of the provided Date.
   */
  async getDates(date: Date): Promise<CalendarDate[]> {
    return getDatesWithMetadata(date);
  }

  /**
   * Returns a 6x7 matrix of calendar dates (6 weeks of 7 days)
   * for the month of the provided Date.
   */
  async getMatrix(date: Date): Promise<CalendarMatrix> {
    const daysInAWeek = 7;
    const dates = await getDatesWithMetadata(date);
    const rows: CalendarMatrix = [];

    for (let i = 0; i < dates.length; i += daysInAWeek) {
      rows.push(dates.slice(i, i + daysInAWeek));
    }

    return rows;
  }
}

export type { CalendarDate, CalendarMatrix, MonthType };
export default CalendarDates;
