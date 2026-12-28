import { defineRouting } from "next-intl/routing";

// French stays unprefixed at the root ("/", "/customize", ...) since that's
// the site's existing, already-indexed URL structure — English
// gets a "/en" prefix instead of moving French under "/fr" and
// breaking every backlink and search-indexed URL that exists today.
// Italian was removed (2026-12-28): /it URLs redirect to French, see next.config.ts.
export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
