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
- UX portfolio icon concept (user-approved): rounded charcoal envelope with symmetrical V flap, overlapped by a circular badge containing a simplified vertical chain-link mark; clean transparent negative-space separation between badge and envelope.
- Icon refinements (latest iteration): envelope weight increased ~15% to match LinkedIn/Substack optical weight; flap corrected from asymmetric checkmark to centered symmetrical V; chain-link cutout simplified; charcoal `currentColor`, transparent background.
- User evaluates icons at actual rendered size (~30px), not enlarged in isolation; expects exact replication of references, may discard a direction entirely and restart from a new reference.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); portfolio row → "Email me for access" (pre-filled email to hello@megfeil.com).
- Link/icon changes must be applied to both the bundled snapshot and the fallback baseline; the Google Sheet remains live source of truth and must match in-app values.
- Brand SVG paths live in a shared icons file; unused Lucide imports removed. `.bolt/prompt` prefers lucide-react, but accurate brand marks + the custom portfolio icon were explicitly requested as exceptions.
- Icon refinements are SVG-only: no changes to text alignment, spacing, typography, or other homepage elements.
- Verify via build + type check before publish (both pass after latest icon refinement).

## Open questions & assumptions

- Latest envelope/badge refinement awaits user visual confirmation after publish.
- Full portfolio section/content list beyond links not yet known.