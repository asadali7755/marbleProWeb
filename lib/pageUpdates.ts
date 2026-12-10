/**
 * Date each page's content last really changed, by path. The sitemap uses it as
 * that page's <lastmod>, so Google sees which pages changed and recrawls them.
 *
 * The page routine (docs/automation/page-routine.md) adds or updates one line
 * here every time it changes or adds a page. Pages not listed keep the
 * sitemap's default date. Use the date the change went live, as 'YYYY-MM-DD'.
 */
export const PAGE_UPDATES: Record<string, string> = {
  '/': '2026-12-04',
  '/locations/al-wasl': '2026-11-29',
  '/locations/dubai': '2026-12-10',
  '/services/crystallization-sealing': '2026-12-01',
  '/services/marble-polishing-dubai': '2026-12-03',
};
