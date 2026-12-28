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
- UX portfolio uses a custom combined mark: envelope with a small corner badge containing two clearly interlocking rounded chain links. Envelope must dominate the icon (larger, with clear fold lines); chain must be visibly recognizable, not an abstract line pattern. Badge proportionally smaller, centered above the envelope. Matches the email CTA styling.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); portfolio row → "Email me for access" (pre-filled email to hello@megfeil.com).
- Link/icon changes must be applied to both the bundled snapshot and the fallback baseline; the Google Sheet remains live source of truth and must match in-app values.
- Brand SVG paths live in a shared icons file; unused Lucide imports removed. `.bolt/prompt` prefers lucide-react, but accurate brand marks + custom combined envelope-link icon were explicitly requested as exceptions.
- User has confirmed they updated the Google Sheet to match.
- User iterates closely on icon details; abstract/simplified glyph substitutes rejected — favor literal, recognizable shapes (real envelope, real chain links).

## Open questions & assumptions

- Latest envelope/chain icon refinement awaits user visual confirmation after publish.
- Full portfolio section/content list beyond links not yet known.