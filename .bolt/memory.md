# Project memory

## Product intent & audience

- Personal portfolio/link-in-bio site for Megan Feil (megfeil.com; email hello@megfeil.com).
- Rows: LinkedIn, Substack, and gated UX portfolio — visitors email to request access.
- Content sourced live from a Google Sheet ("links" tab: label / URL / secondary label) at runtime, with a bundled CMS snapshot and fallback baseline so the site degrades gracefully if the Sheet is unreachable. `llms.txt` regenerated at build.

## Brand personality & voice

- Warm, direct first-person CTAs: "Connect with me", "Read my writing", "Email me for access"; concise secondary labels beneath links.
- Friendly-professional tone.

## Visual design & UX direction

- Desktop layout: two-column composition — portrait left, heading + link rows + dividers right; mobile stacks the photo full-width above the text (must remain untouched).
- Desktop alignment rule: portrait top aligns with the heading top; portrait bottom aligns with the final divider beneath the Substack CTA. Achieved via subtle portrait-width adjustments (currently 348px wide, ~435px tall at natural 4:5) plus minor gap/spacing tweaks; right column is ~440px tall.
- Preserve the portrait's natural aspect ratio (4:5), flattering framing, no stretching or meaningful cropping; generous whitespace, editorial aesthetic, consistent CTA row heights, unchanged typography.
- Link-row pattern: primary label + destination + secondary CTA text underneath.
- Mailto-style CTAs open pre-filled email drafts, not placeholder links.
- Official brand marks required (not approximations): LinkedIn filled "in" square, Substack flag/bookmark mark. Icons inherit site text color and darken to sage green on hover.
- UX portfolio icon (user-approved concept, fully redrawn from scratch on a clean 32×32 grid): charcoal envelope toward bottom-right, circular badge toward top-left, transparent gap between them; badge holds two vertically interlocking chain links with open interiors and uniform strokes. Height/weight matches the other brand marks; `currentColor`, transparent background.
- User evaluates icons and layout at actual rendered size (~30px icons), not enlarged in isolation; expects exact replication of references, and may discard a direction entirely and restart from scratch with fresh geometry.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); portfolio row → "Email me for access" (pre-filled email to hello@megfeil.com).
- Link/icon changes must be applied to both the bundled snapshot and the fallback baseline; the Google Sheet remains live source of truth and must match in-app values.
- Brand SVG paths live in a shared icons file; unused Lucide imports removed. `.bolt/prompt` prefers lucide-react, but accurate brand marks + the custom portfolio icon were explicitly requested as exceptions.
- Icon changes are SVG-only: preserve layout, typography, text alignment, and spacing elsewhere. Desktop alignment changes must not affect the mobile stacked layout.
- Verify via build + type check before publish (both pass after the icon redraw and desktop alignment pass).

## Open questions & assumptions

- Latest from-scratch icon redraw awaits user visual confirmation at rendered size.
- Desktop portrait/divider alignment awaits user confirmation; if the bottom edge is off at their screen size, fine-tune the portrait width.
- Full portfolio section/content list beyond links not yet known.