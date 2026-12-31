# Retired Nextra Mirror Audit

Status: blocked, not publication-ready.

Source: raid-guild/handbook-v2 main at `0e3993a`. This source serves the Vercel mirror, not the current canonical handbook.

The patch maps the mirror root and 29 existing documents to verified HTTP 200 canonical equivalents. In particular, `/resources/glossary` maps to `/docs/resources/glossary`; the unprefixed canonical URL returns 404. All redirects are permanent and restricted to `rg-handbook-nextra.vercel.app`. No assets are redirected or removed. Unmapped mirror routes receive `X-Robots-Tag: noindex`, without blocking crawler access or inventing canonical destinations.

Three focused Node tests and `git diff --check` pass. No dependency install, production build, rendered redirect test or deployment was performed. Next.js default query forwarding is not overridden; runtime preservation still requires verification.

Exact content hash: `738fe7365c88548de9b70af2c44f9944ce6d0ad2df0ea62efb697a98da1705fb`, using sorted path + NUL + file bytes + NUL for `legacy-mirror.mjs`, `next.config.mjs`, and `tests/legacy-mirror.test.mjs`.

Canonical handbook robots, breadcrumb hierarchy and social image remain outside this patch because their current source is not this repository. No content, client quotes or publication terms changed.
