// Date math for the trip Track Events. Trip dates are ISO dates (`YYYY-MM-DD`), so they're
// compared as UTC midnights to keep daylight saving time out of the day counts.
const DAY_MS = 24 * 60 * 60 * 1000;

/** The number of days a trip covers, counting both its start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number {
  return Math.round((Date.parse(endDate) - Date.parse(startDate)) / DAY_MS) + 1;
}

/** The number of days from today (local date) to the trip's start date. Negative if it already started. */
export function daysUntilStart(startDate: string): number {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.parse(startDate) - today) / DAY_MS);
}
