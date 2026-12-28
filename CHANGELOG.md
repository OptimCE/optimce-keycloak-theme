# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-11

### Added

- **Email theme** (`src/email/`, Keycloak's native FreeMarker). Every email
  Keycloak sends now has the layout of the app's own emails: header with the
  logo (a PNG served from the theme), white card, footer, in OptimCE green. Password reset, address confirmation,
  account update and social account linking get their own text and a button,
  in fr/en/nl/de; the others keep Keycloak's text inside the same layout.
  A realm uses it once its `emailTheme` is `optimce`.

### Changed

- `Dockerfile`: the packaged jar declares the `email` type next to `login`.
  **Whoever rewrites `META-INF/keycloak-themes.json` must do the same**, or
  Keycloak ignores the email theme.

## [0.1.0] - 2026-11-29

### Added

- Social login buttons. The login page renders the realm's enabled identity
  providers (`kcContext.social.providers`), one full-width button each with the
  provider's own logo for Google, Microsoft and Facebook and an initial badge
  for any other provider ("Continue with …" in en/fr/nl/de). Nothing is
  rendered when the realm has no provider, so the page is unchanged by default.
  The `social-<alias>` ids are kept.
- On a re-login (step-up before signing or exporting), the providers the
  account is linked to come first, above "Or use your password": Keycloak lists
  only those there, so a social-only account no longer faces a password field
  it cannot use. Password-only accounts and the ordinary login page are
  unchanged.
- Styles for the pages a first social login shows: review profile, update
  profile, account-link confirmation and link by email. Secondary buttons
  (`kcButtonDefaultClass`) are now outlined instead of primary green.
- Translations Keycloakify's bundles lack on those pages:
  `loginIdpReviewProfileTitle` (nl), `confirmOverrideIdpTitle` and
  `confirmOverrideIdpContinue` (fr, nl).
- Storybook stories for the three providers, an unknown provider, and the
  `idp-review-user-profile`, `login-idp-link-confirm` and `login-idp-link-email`
  pages.

### Changed

- The header of every page is now the app's brand lockup, as on its `/auth`
  page: the logo (a real image, 64 px, 52 px on phones), "OptimCE" in bold and
  a short green bar. It was the logo as a CSS background over plain text.
- The favicon is the OptimCE logo, as in the app and on the website (it was a
  generic green square with a plus sign).
- Keycloakify 11.15.3 → 11.16.4 (Keycloak 26.8.2 support, passkey fixes).
- The theme is natively named `optimce` (`themeName` in `vite.config.ts`): the
  jar holds `theme/optimce/` and the page's `kcContext.themeName` is `optimce`.
  The rename step of the Dockerfile is now only a fallback.

### Fixed

- The tab title follows the page's language. It was set once, at the first
  render, and kept the English fallback ("Sign in to …") on a French page
  whenever the messages arrived later.

### Removed

- `keycloakify.config.ts`, which Keycloakify 11 never read.
- `yarn.lock`: the builds use npm and `package-lock.json`, but CI's
  `bahmutov/npm-install` preferred the stale yarn lockfile.
- The dead `.kcSocial*` CSS rules (no page ever emitted those classes).
- `public/favicon-32x32.png`, a starter-template icon nothing used.
