# WCAG 2.2 AA baseline: CD public marketing/demo sites

**Status: AA baseline hardening. This is NOT a certification, an audit report, or a legal shield.**
It lowers common, easy-to-detect accessibility risk on public marketing and demo pages. It does not
replace a manual audit (keyboard + screen reader + zoom) or an accessibility statement/remediation process.

Date of pass: 2026-12-01. Method: code review plus `tsc --noEmit` where `node_modules` exists. No automated
a11y scan (axe/Lighthouse) or screen-reader testing was run as part of this pass.

## Sites covered (13 roots)

Templates (`Clients/templates/`): `cd-template-hvac`, `cd-template-waste`, `cd-template-plumbing`,
`cd-template-electrical`, `cd-template-landscaping`, `cd-template-cleaning`, `cd-template-towing`,
`cd-template-roofing`, `cd-gc`, `cd-beauty`, `cd-cuts`.
Website (`CD-Website/`): `cd` (main marketing site), `cd-demosite` (demo hub).

## Gates completed (public home / hub / main site)

| Gate | WCAG | What was done |
| --- | --- | --- |
| A. Skip link | 2.4.1 | First focusable element, targets `#main`. EN + ES ("Saltar al contenido") wherever the site already translates chrome. Small `SkipLink` component per site (landscaping/cuts: existing EN-only links replaced by the shared pattern + ES). `.skip-link` styles live in each site's main CSS. |
| B. Main landmark | 1.3.1 / 2.4.1 | `<main id="main" tabIndex={-1}>` on every public index/shell. `CD-Website/cd`: added to all routes (Home, Book, FAQ, Articles, Systems, Tools, Start, legal pages, 404). `main:focus` outline suppressed so skip-link focus does not flash a box. |
| C. Focus visible | 2.4.7 / 2.4.11 | Global `:focus-visible` outline in each site's main CSS using the site ring/primary color. Light-surface sites (roofing, gc, beauty) use a two-tone ring (dark outline + brand-color halo) because the brand ring color alone is too light on white. Inputs that used `outline-none` + border-only focus (hvac modal, beauty booking modal) got `focus-visible:ring-2`. |
| D. `<html lang>` sync | 3.1.1 | Already present in 10 sites. Added to `cd-template-plumbing` and `cd-demosite`. `CD-Website/cd` already syncs through `SEOManager` (react-helmet `<html lang>`). |
| E. Language toggles | 4.1.2 / 2.5.3 | `aria-pressed` + `lang` + accessible name ("English" / "Español", contains the visible EN/ES text) on all segmented toggles. `CD-Website/cd` and `cd-demosite` use a single switch button, so they got a descriptive `aria-label` naming the target language instead of `aria-pressed`. Also `aria-pressed` on estimator/size/filter/tab button groups where they were missing (waste, beauty). |
| F. Hero images | 1.1.1 | Decorative background hero photos set to `alt=""` (hvac, waste, towing, roofing, plumbing, `cd` nav logo next to its text). Existing `alt=""` heroes left as is. No invented alts. Content images (service cards, galleries) were not changed. |
| G. Touch targets | 2.5.8 (24px min) | Lang toggles, header CTAs, hero text-link buttons and mobile menu buttons now `min-h-11` (44px, above the AA 24px minimum). Menu toggles also got `aria-expanded` where missing. |
| H. Form labels | 1.3.1 / 3.3.2 / 4.1.2 | hvac `ServiceModal`: `role="dialog"`, `aria-modal`, `aria-labelledby`, `aria-label` on placeholder-only inputs, `autoComplete`. electrical: `Field` now binds `<Label htmlFor>` to the input via `useId`. beauty `BookingModal`: dialog role, `aria-label` + `autoComplete` on inputs. cuts: demo card inputs got `aria-label`. waste/landscaping/cleaning/towing/roofing/gc/plumbing/demosite forms already used `Label htmlFor` (verified, not changed). |
| I. Reduced motion | 2.3.3 (AAA) / user pref | `scroll-behavior: auto` under `prefers-reduced-motion`. Decorative CSS animations disabled under reduce where there was none (`rise-in`, `radar-dot`, `animate-fade-in`, `animate-ping`, `animate-fade-up`, demosite `Reveal`). `MotionConfig reducedMotion="user"` for framer-motion on `cd`, `cd-gc`, `cd-template-roofing`. Proof widgets (ProofTicket / ProofJobCard) already had their own reduce handling and were not touched. |
| J. Contrast | 1.4.3 | Raised low-opacity text on dark/photo hero overlays (`white/70`, `sky-100/75`, `foreground/70`, `white/45` -> stronger), `placeholder:text-slate-600` -> `slate-400` (plumbing forms), `zinc-500` -> `zinc-400` (`cd` articles/tools), beauty `obsidian/45`, `champagne/40`/`50` -> higher opacity. Brand colors and overlays not redesigned. Values were estimated, not measured with a tool. |

## Residual risks (do not skip)

- **Not audited.** No axe/Lighthouse/NVDA/VoiceOver run. Treat everything above as "likely better", not "verified conformant".
- **Third-party embeds.** Calendly inline widget on `CD-Website/cd/book`, Stripe Checkout (cuts), Google Fonts, Google Places autocomplete (plumbing), and the live-preview `<iframe>` in `cd-demosite` are outside our control. The iframe has a `title`, but its content is another template's accessibility.
- **Dialogs/modals.** Most modals are custom `div`s (hvac, electrical, beauty) without a focus trap, focus restore, or Escape handling. Dialogs built on the shadcn/Radix `Dialog` primitive (e.g. waste, towing) give focus trapping for free, but none were tested. Not fixed in this pass.
- **Form errors.** Inline validation messages are mostly not tied to inputs with `aria-describedby`/`aria-invalid`, and several errors/toasts are not announced (3.3.1, 4.1.3).
- **Hard-coded English labels.** Some `aria-label`s ("Close", "Toggle menu", card-number inputs) are English-only on bilingual sites.
- **Focus ring contrast on photos/gradients.** A single ring color cannot be guaranteed 3:1 on every section (e.g. teal/green rings on dark hero gradients in cleaning/landscaping). Two-tone ring was only applied where the ring was light-on-light.
- **Contrast estimates.** Text over photos depends on the image; re-check after any hero image or overlay change. Muted greys used in many `text-muted-foreground` spots were not measured.
- **Out of scope pages.** Owner boards / portals / command centers (`/app`, `/portal`, dashboards), auth pages, and tool-heavy demo UIs were not hardened (only incidental fixes where shared components were touched).
- **Other WCAG items not examined:** reflow/zoom at 400%, text spacing, heading order, link purpose, captions/transcripts for any video (`VideoGate` on `cd`), `aria-live` for the demo proof widgets, drag-and-drop alternatives (landscaping photo upload has a button alternative), PDF/documents.
- `cd-template-cleaning` has no `node_modules` installed, so its edits were not type-checked.
- Existing repos have unrelated pre-existing `tsc` errors (strict config); this pass added none.

## Future client sites must repeat these gates

Every new site cloned from these templates must keep, at minimum: skip link (+ ES if bilingual), `<main id="main">`,
global `:focus-visible` that is visible on that site's actual backgrounds, `<html lang>` sync, `aria-pressed`/named
language toggles, `alt=""` for decorative heroes and real alts for content images, 44px primary targets, labelled form
controls in every booking/estimate flow, reduced-motion handling for any new animation, and a contrast check after
brand colors/photos are swapped. Add a real accessibility statement + contact path before launch, and run a manual
keyboard + screen-reader pass on the branded build.

## Quick verification checklist (per site, manual)

1. Tab once from page load: "Skip to content" appears first; Enter moves focus into `<main>`.
2. Tab through header, hero, modal triggers: focus ring visible on every stop, on light and dark sections.
3. Toggle EN/ES: `document.documentElement.lang` changes; toggle announces pressed state.
4. Open each booking/estimate modal: every field has an accessible name; Escape/close works.
5. OS "reduce motion" on: no looping decorative animation; proof widgets still show their final state.
6. Zoom to 200% and 400% width: no horizontal scroll or clipped CTAs.
