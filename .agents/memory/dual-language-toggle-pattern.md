---
name: Dual independent language toggles (public site vs admin panel)
description: Pattern for apps needing two separate i18n/RTL toggles that don't affect each other — e.g. a public bilingual site and its admin panel.
---

When a bilingual app needs the admin panel's language to be independent from the public site's language (different persisted state, different toggle), use two separate React contexts with separate localStorage keys, not one shared context with a scope flag.

**Why:** Sharing one context (even with an "admin mode" flag) risks cross-contamination — a toggle in one area unexpectedly flips the other, and RTL `dir` attribute management gets tangled between `document.documentElement` (site-wide) vs a scoped wrapper (admin-only).

**How to apply:**
- Public site: a `LanguageProvider` sets `document.documentElement.dir/lang` globally, persists to a `lang` localStorage key, and supports both explicit user toggle and an admin-configurable "default language" (track an separate `langExplicit` flag so the default only applies before the user has manually toggled).
- Admin panel: a separate `AdminLanguageProvider`, own localStorage key (e.g. `adminLang`), and RTL is applied via a `dir` prop on the admin's own root wrapper (not `document.documentElement`), so it never fights the public site's direction.
- Mount the admin provider per-route (wrapping each admin route/page) rather than globally, so the admin-login page (outside any authenticated layout) still gets the same i18n/RTL treatment.
