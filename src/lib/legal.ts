/**
 * The dates of the Terms of Use and Privacy Policy that people are agreeing
 * to. Saved with each workspace and each sign-up, so there is a record of
 * which wording was in front of them. Change these whenever either page's
 * "Last updated" date changes.
 */
export const TERMS_VERSION = "2026-12-04";
export const PRIVACY_VERSION = "2026-12-04";
/** One stamp for both, as saved in the database. */
export const AGREED_VERSION = `terms ${TERMS_VERSION}, privacy ${PRIVACY_VERSION}`;
