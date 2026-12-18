/** The one place the trial length and price are written down. */
export const TRIAL_DAYS = 7;
export const PRICE = "$19 a month";
/** Paying for a year up front: $150 instead of $228, 34% off (a saving of $78). */
export const PRICE_YEARLY = "$150 a year";

/**
 * The free pilot. Until the end of this day (Pacific time), every workspace is
 * free and is told so in place of the trial countdown. Set by Dom on Dec 1, 2026.
 * To end the pilot early or extend it, change this one date.
 */
export const PILOT_UNTIL = "2027-02-28";

/** The pilot's last day written out, for example "February 28, 2027". */
export const PILOT_DAY = new Date(`${PILOT_UNTIL}T12:00:00-08:00`).toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "long", day: "numeric" });

/** True until midnight Pacific at the end of the pilot's last day. */
export function pilotOpen(now: number = Date.now()): boolean {
  return now <= new Date(`${PILOT_UNTIL}T23:59:59-08:00`).getTime();
}
