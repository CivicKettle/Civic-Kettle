import type { Organization, Session } from "@/lib/db";
import { PILOT_UNTIL, PRICE, PRICE_YEARLY, TRIAL_DAYS } from "@/lib/pricing";
import { fmtDate } from "@/lib/time";

export type Trial = { state: "pilot" | "active" | "ended"; daysLeft: number; endsOn: string };

/** The last moment of the pilot: midnight Pacific at the end of PILOT_UNTIL. */
export function pilotEndsAt(): number {
  return new Date(`${PILOT_UNTIL}T23:59:59-08:00`).getTime();
}

/**
 * Where an organization stands in its free trial. Nothing is locked when a
 * trial ends: payments aren't built yet, so this only tells people the date.
 * Returns null for CivicKettle's own workspace.
 */
export async function trialFor(session: Session, org: Organization): Promise<Trial | null> {
  if (!org.created_at) return null;
  try {
    const { data } = await session.supabase.rpc("is_platform_member");
    if (data === true) return null;
  } catch {
    /* older database: treat as a normal organization */
  }
  const now = Date.now();
  const pilotEnd = pilotEndsAt();
  // During the pilot everyone is free. A workspace's own trial never ends before the pilot does.
  const end = Math.max(new Date(org.created_at).getTime() + TRIAL_DAYS * 86400000, pilotEnd);
  const daysLeft = Math.ceil((end - now) / 86400000);
  if (now <= pilotEnd) {
    const endsOn = new Date(pilotEnd).toLocaleDateString("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "long", day: "numeric" });
    return { state: "pilot", daysLeft: Math.max(0, daysLeft), endsOn };
  }
  return { state: daysLeft > 0 ? "active" : "ended", daysLeft: Math.max(0, daysLeft), endsOn: fmtDate(new Date(end).toISOString(), org.time_zone, { year: "numeric" }) };
}

/** One sentence for the dashboard and Settings. */
export function trialLine(t: Trial): string {
  if (t.state === "pilot") {
    return `Free pilot through ${t.endsOn}. Everything is included. After the pilot CivicKettle is ${PRICE} or ${PRICE_YEARLY}, and only if you choose to continue. Nothing is charged automatically.`;
  }
  return t.state === "active"
    ? `Free trial: ${t.daysLeft} day${t.daysLeft === 1 ? "" : "s"} left, until ${t.endsOn}. After that CivicKettle is ${PRICE} or ${PRICE_YEARLY}. Nothing is charged automatically.`
    : `Your free trial ended on ${t.endsOn}. CivicKettle is ${PRICE} or ${PRICE_YEARLY}. Paying isn't set up yet, so nothing changes for you right now.`;
}
