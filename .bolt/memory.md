# Project memory

## Product intent & audience

- Personal portfolio/link-in-bio site for Megan Feil (megfeil.com; email hello@megfeil.com).
- Rows: LinkedIn, Substack, and gated UX portfolio — visitors email to request access.
- Content sourced live from a Google Sheet ("links" tab: label / URL / secondary label) at runtime, with a bundled CMS snapshot and fallback baseline so the site degrades gracefully if the Sheet is unreachable. `llms.txt` regenerated at build.

## Brand personality & voice

- Warm, direct first-person CTAs: "Connect with me", "Read my writing", "Email me for access"; concise secondary labels beneath links.
- Friendly-professional tone.

## Visual design & UX direction

- Link-row pattern: primary label + destination + secondary CTA text underneath.
- Mailto-style CTAs open pre-filled email drafts, not placeholder links.
- Official brand marks required (not approximations): LinkedIn filled "in" square, Substack flag/bookmark mark. Icons inherit site text color and darken to sage green on hover.
- UX portfolio icon: custom combined mark — dominant envelope (larger, bold fold lines) with a wider corner badge above it. Badge contains a single classic interlocking chain-link: proportionate (not vertically compressed), larger visible size, heavier rounded white stroke, diagonal orientation with rounded ends. User demands an exact copy of the reference image's top badge; abstract or simplified glyph substitutes (e.g., two small rounded rectangles) rejected.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); portfolio row → "Email me for access" (pre-filled email to hello@megfeil.com).
- Link/icon changes must be applied to both the bundled snapshot and the fallback baseline; the Google Sheet remains live source of truth and must match in-app values.
- Brand SVG paths live in a shared icons file; unused Lucide imports removed. `.bolt/prompt` prefers lucide-react, but accurate brand marks + custom combined envelope-link icon were explicitly requested as exceptions.
- User iterates closely on icon details using reference images; expects precise visual replication, verified via build + type check before publish.

## Open questions & assumptions

- Latest proportionate chain-link badge awaits user visual confirmation after publish.
- Full portfolio section/content list beyond links not yet known.