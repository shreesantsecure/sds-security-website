/**
 * Site-wide configuration.
 *
 * ─── Maintenance mode ───────────────────────────────────────────────────────
 * To DISABLE the site (show the maintenance screen to all visitors):
 *   Set  SITE_DISABLED = true,  commit, and push to GitHub.
 *   Vercel will automatically deploy the change.
 *
 * To RE-ENABLE the site:
 *   Set  SITE_DISABLED = false,  commit, and push to GitHub.
 *   Vercel will automatically deploy the change.
 *
 * No environment variables or Vercel dashboard changes are needed.
 * ────────────────────────────────────────────────────────────────────────────
 */
export const SITE_DISABLED = false;
