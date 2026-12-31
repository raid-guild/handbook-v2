# Retired Nextra Mirror Audit

Status: warning, locally verified for owner-authorized merge.

Source: raid-guild/handbook-v2 main at `0e3993a`. This source serves the Vercel mirror, not the current canonical handbook.

The patch maps the mirror root and 29 existing documents to verified HTTP 200 canonical equivalents. In particular, `/resources/glossary` maps to `/docs/resources/glossary`; the unprefixed canonical URL returns 404. All redirects are permanent and restricted to `rg-handbook-nextra.vercel.app`. No assets are redirected or removed. Unmapped mirror routes receive `X-Robots-Tag: noindex`, without blocking crawler access or inventing canonical destinations.

Three Node tests and lint pass after adding the missing node:url import in the test. Frozen Yarn installation succeeded. Default production build compiled/passed TypeScript but was killed at page data collection with47 workers (exit137). `CIRCLE_NODE_TOTAL=2 yarn build` passed with one worker, including Pagefind; no tracked deployment configuration changed.

Local production server verified using node:http with explicit Host: all30 mappings return permanent redirects and preserve paths and both query parameters; unknown mirror path404 includes noindex, existing `/img/magic.svg` remains200, and other-host glossary requests remain unredirected without the mirror noindex header. First Node fetch probe did not send intended Host and was discarded, not treated as an application pass. Server stopped in finally. Live deployment remains pending after merge.

Exact content hash: `c3fe209afe36637bae5c503c7b01ed5bae32286d8e4d21f6688680f8a8f9cebf`, using sorted path + NUL + file bytes + NUL for `legacy-mirror.mjs`, `next.config.mjs`, and `tests/legacy-mirror.test.mjs`; source revision d5a2031.

Canonical handbook robots, breadcrumb hierarchy and social image remain outside this patch because their current source is not this repository. No content, client quotes or publication terms changed.
