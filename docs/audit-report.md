# Accessibility and Architecture Audit

- Website: https://www.tgsrtc.telangana.gov.in (home page)
- Date: 28 December 2026
- Tool: PageSpeed Insights, Lighthouse 13.9.0, Mobile (emulated Moto G Power, slow 4G)
- Scores: Accessibility 91, Performance 71, Best Practices 96, SEO 83
- Keyboard-only pass: not performed yet

WCAG mapping and user impact are the expected effects of each failed check. They were not confirmed with a screen reader.

| ID | Issue | Priority |
|---|---|---|
| WEB-001 | Focusable items inside `aria-hidden="true"` | High |
| WEB-002 | No main landmark | Medium |
| WEB-003 | `<html>` has no `lang` | High |
| WEB-004 | Layout shift (CLS 0.23) | Medium |
| WEB-005 | Slow largest paint (LCP 7.6 s, lab) | Medium |

## WEB-001: Focusable items inside aria-hidden content
- WCAG: 4.1.2 Name, Role, Value
- Impact: keyboard and screen reader users can reach controls that are not announced.
- Fix: add `inert` to hidden containers, or set `tabindex="-1"` on their controls.

![Evidence](screenshots/accessibility-score-aria.jpg)

## WEB-002: No main landmark
- WCAG: related to 1.3.1 and 2.4.1 (best practice)
- Impact: screen reader users cannot jump straight to the main content.
- Fix: wrap the primary content in one `<main>` element.

![Evidence](screenshots/accessibility-failures.jpg)

## WEB-003: Page language not declared
- WCAG: 3.1.1 Language of Page
- Impact: screen readers may use the wrong pronunciation.
- Fix: set `<html lang="en">` (or `te` on Telugu pages).

![Evidence](screenshots/accessibility-failures.jpg)

## WEB-004: Content shifts while the page is used
- Type: architecture / user experience
- Evidence: real-user CLS 0.23 (28-day field data); Core Web Vitals failed.
- Impact: users can lose their place or tap the wrong item.
- Fix: reserve width and height for images, banners and sliders.

![Evidence](screenshots/field-cls.jpg)

## WEB-005: Largest content loads slowly in the lab test
- Type: architecture / performance
- Evidence: lab LCP 7.6 s (real-user LCP was 2.3 s).
- Impact: users on slow networks wait longer to see the main content.
- Fix: preload the main image or text font, compress images, defer non-critical scripts.

![Evidence](screenshots/lab-lcp.jpg)
