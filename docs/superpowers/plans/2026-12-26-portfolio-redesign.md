# Portfolio Redesign & `.po` Multi-Language Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the portfolio into a minimalist, highly readable single-page experience inspired by `kevinkantona.com`, rewrite all content cleanly, and add Indonesian/English multi-language support backed by `.po` files.

**Architecture:** Laravel parses `lang/id.po` and `lang/en.po` via `App\Services\PoTranslationService` based on session/cookie locale, sharing `locale` and `translations` to React through `HandleInertiaRequests`. React components consume translations via `useTranslation()` and render a clean neutral, sans-serif UI across `/`, `/portfolio`, and `/portfolio/{slug}`.

**Tech Stack:** Laravel 12, Inertia.js v2, React 19, TypeScript, Tailwind CSS v4, Pest/PHPUnit.

**Spec:** `docs/superpowers/specs/2026-12-26-portfolio-redesign-design.md`

## Global Constraints

- Supported locales are strictly `id` and `en`, defaulting to `id`.
- `.po` files live at `lang/id.po` and `lang/en.po` using standard gettext `msgid`/`msgstr` format.
- No dummy blog posts, dummy testimonials, or `(Target)` certificates on the public landing page.
- No `Instrument Serif` / `Cormorant Garamond` display headings or olive/gold luxury accents on the redesigned public pages.
- Must pass `./vendor/bin/pest`, `npm run types`, and `npm run build`.

## Review Focus

- Malformed or missing `.po` file, or missing `msgstr` (empty translation): must fall back gracefully to `msgid` or the provided fallback string without throwing.
- Multi-line `.po` strings and escaped characters (`\n`, `\"`) must parse accurately.
- Invalid locale submitted to `POST /locale` (e.g. `fr` or empty): must fail validation cleanly without corrupting session/cookie.
- Switching language on `/` or `/portfolio/{slug}` must persist across page navigations and reloads.
- Database `PortfolioSeeder` data vs `.po` keys: missing `.po` key for a newly added DB project must fall back cleanly to the DB `title`/`description`/`content`.

---

### Task 1: Backend `.po` Translation Service & Locale Endpoint

**Files:**
- Create: `app/Services/PoTranslationService.php`
- Create: `app/Http/Controllers/LocaleController.php`
- Modify: `app/Http/Middleware/HandleInertiaRequests.php`
- Modify: `routes/web.php`
- Test: `tests/Unit/PoTranslationServiceTest.php`
- Test: `tests/Feature/LocaleTest.php`

**Interfaces:**
- Produces:
  - `PoTranslationService::parseFile(string $path): array<string, string>`
  - `PoTranslationService::getTranslations(string $locale): array<string, string>`
  - `PoTranslationService::getLocale(Request $request): string`
  - `POST /locale` (`locale.update`) accepting `{ locale: 'id' | 'en' }`
  - Inertia shared props: `locale: string`, `translations: array<string, string>`

- [ ] **Step 1: Write failing unit & feature tests**
  - Test `PoTranslationService::parseFile()` with single-line, multi-line, escaped `\n`/`\"`, comments, and empty `msgstr` fallback.
  - Test `POST /locale` sets session/cookie for `id` and `en`, and rejects invalid locales with 422/302 validation error.
  - Test `GET /` shares `locale` and `translations` props via Inertia.

- [ ] **Step 2: Run tests to verify they fail**
  - Run: `./vendor/bin/pest tests/Unit/PoTranslationServiceTest.php tests/Feature/LocaleTest.php`

- [ ] **Step 3: Implement `PoTranslationService`, `LocaleController`, route, and `HandleInertiaRequests` sharing**
  - Implement clean `.po` parser supporting `#` comments, `msgid`, `msgstr`, consecutive quoted lines, and `\n` / `\"` / `\\` unescaping.
  - Wire `POST /locale` in `routes/web.php` and share `locale` + `translations` in `HandleInertiaRequests::share()`.

- [ ] **Step 4: Run tests to verify they pass**
  - Run: `./vendor/bin/pest tests/Unit/PoTranslationServiceTest.php tests/Feature/LocaleTest.php`

---

### Task 2: `.po` Translation Files (`lang/id.po`, `lang/en.po`) & `PortfolioSeeder.php` Content Rewrite

**Files:**
- Create: `lang/id.po`
- Create: `lang/en.po`
- Modify: `database/seeders/PortfolioSeeder.php`

**Interfaces:**
- Produces: Complete `id` and `en` `.po` dictionaries covering:
  - Navigation (`nav.about`, `nav.experience`, `nav.projects`, `nav.contact`)
  - Hero (`hero.badge`, `hero.title`, `hero.subtitle`, `hero.cta_contact`, `hero.cta_projects`, `hero.cta_resume`)
  - About (`about.heading`, `about.p1`, `about.p2`, `about.location_label`, `about.focus_label`, `about.education_label`, `about.availability_label`, etc.)
  - Experience & Education (`exp.heading`, `exp.present`, per-experience role/company/summary/bullets, `edu.heading`, per-education degree/description)
  - Skills (`skills.heading`, category labels)
  - Projects (`projects.heading`, `projects.subtitle`, `projects.view_all`, `projects.back`, `projects.live`, `projects.source`, `projects.filter_all`, `projects.filter_erp`, `projects.filter_web`, plus clean titles/descriptions/case studies keyed by `project.<slug_prefix>.title`, `project.<slug_prefix>.description`, `project.<slug_prefix>.content`)
  - Contact & Footer (`contact.heading`, `contact.subtitle`, `contact.email_cta`, `footer.rights`)
- Updates `PortfolioSeeder.php` with clean, professional Indonesian baseline copy (matching `id.po`) and removes `(Target)` placeholder certificates.

- [ ] **Step 1: Create `lang/id.po` and `lang/en.po`**
- [ ] **Step 2: Clean up & rewrite `database/seeders/PortfolioSeeder.php` copy and re-seed database**
- [ ] **Step 3: Verify `.po` files parse cleanly via Pest test**

---

### Task 3: Minimalist Theme, Typography & `useTranslation` Hook

**Files:**
- Modify: `resources/css/app.css`
- Create: `resources/js/hooks/use-translation.ts`

**Interfaces:**
- Produces:
  - `useTranslation(): { t: (key: string, fallback?: string) => string; locale: 'id' | 'en' }`
  - Clean `Plus Jakarta Sans` + `ui-monospace` theme tokens in `resources/css/app.css` with high-contrast neutral light/dark variables.

- [ ] **Step 1: Update `resources/css/app.css`**
  - Remove `Cormorant Garamond` / `Instrument Serif` imports and olive/gold luxury tokens.
  - Keep clean neutral light/dark palette (`#ffffff` / `#09090b` / `#fafafa` / `#18181b` / `#71717a` / `#e4e4e7` / `#27272a`) with comfortable typography defaults.
- [ ] **Step 2: Create `resources/js/hooks/use-translation.ts`**
  - Implement `useTranslation()` reading `locale` and `translations` from Inertia `usePage().props`.

---

### Task 4: Redesign Home Page & Section Components

**Files:**
- Modify: `resources/js/pages/home/page.tsx`
- Modify: `resources/js/pages/home/components/header.tsx`
- Modify: `resources/js/pages/home/components/hero.tsx`
- Modify: `resources/js/pages/home/components/about.tsx`
- Modify: `resources/js/pages/home/components/experience.tsx`
- Create: `resources/js/pages/home/components/skills.tsx`
- Modify: `resources/js/pages/home/components/projects.tsx`
- Modify: `resources/js/pages/home/components/contact.tsx`

**Interfaces:**
- Consumes: `useTranslation()`, `HomePageProps` (`profile`, `skills`, `experiences`, `educations`, `socialLinks`, `projects`).

- [ ] **Step 1: Update `header.tsx`** (brand `Asmin`, clean nav links, `ID | EN` switcher posting to `/locale`, `ModeToggle`, responsive mobile menu).
- [ ] **Step 2: Rewrite `hero.tsx`** (concise role badge, crisp `font-sans` headline, clear 2-sentence bio, primary & secondary CTAs).
- [ ] **Step 3: Rewrite `about.tsx`** (2-column narrative + quick facts grid: location, current role, education, availability).
- [ ] **Step 4: Rewrite `experience.tsx`** (clean chronological Experience list + Education block underneath).
- [ ] **Step 5: Create `skills.tsx`** (4-category grouped grid without percentage bars).
- [ ] **Step 6: Rewrite `projects.tsx`** (2-column clean card grid showing top 6 curated projects, concise description, tech stack pills, detail & external links, and "View all projects" link to `/portfolio`).
- [ ] **Step 7: Rewrite `contact.tsx` & update `home/page.tsx`** (clean Contact CTA, social links, minimal footer; wire all sections in `home/page.tsx`).

---

### Task 5: Redesign Portfolio Index & Detail Pages

**Files:**
- Modify: `resources/js/pages/portfolio/index.tsx`
- Modify: `resources/js/pages/portfolio/show.tsx`

**Interfaces:**
- Consumes: `Header`, `Contact` (or minimal footer), `useTranslation()`, `projects` / `project` props.

- [ ] **Step 1: Redesign `resources/js/pages/portfolio/index.tsx`**
  - Replace `FloatingHeader` / `Footer` with the new `Header`, use `.po` translations, clean filter tabs (`All`, `ERP & Odoo`, `Web & Mobile`), and matching 2-column minimalist project cards.
- [ ] **Step 2: Redesign `resources/js/pages/portfolio/show.tsx`**
  - Replace `FloatingHeader` / `Footer` with the new `Header`, use `.po` translations, clean readable case study layout with metadata, tech stack, markdown content, and back link.

---

### Task 6: Final Verification

- [ ] **Step 1: Run Pest test suite** (`./vendor/bin/pest`)
- [ ] **Step 2: Run TypeScript type check** (`npm run types`)
- [ ] **Step 3: Run Vite production build** (`npm run build`)
- [ ] **Step 4: Verify HTTP routes render cleanly** (`php artisan test` / quick Inertia response check)
