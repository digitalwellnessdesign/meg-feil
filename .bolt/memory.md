# Project memory

## Product intent & audience

- Personal portfolio site for Megan Feil (megfeil.com; email hello@megfeil.com).
- Sections include a UX portfolio, LinkedIn, and Substack links; UX portfolio access is gated — visitors are invited to email for access.
- Content is sourced from a Google Sheet at runtime, with a bundled CMS snapshot and built-in fallback baseline so the site degrades gracefully if the Sheet is unreachable. `llms.txt` is regenerated at build from content.

## Brand personality & voice

- Warm, direct first-person CTAs: "Connect with me", "Read my writing", "Email me for access".
- Friendly-professional tone; concise secondary labels beneath links.

## Visual design & UX direction

- Link rows/sections pattern: primary label + destination URL + secondary CTA text underneath.
- Prefer mailto-style CTAs that open a pre-filled email draft rather than dead or placeholder links.
- Brand icons must be official/accurate marks, not hand-drawn approximations: LinkedIn filled "in" square, Substack flag/bookmark mark, envelope icon for the UX portfolio row. Icons inherit site text color and darken to sage green on hover; envelope for portfolio matches the email action.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); UX portfolio secondary label → "Email me for access" (opens pre-filled email to hello@megfeil.com).
- Link changes are applied in both the bundled snapshot and the fallback baseline for consistency.
- Google Sheet is the live source of truth: the "links" tab rows (label / URL / secondary label) must match in-app changes or live values will override them at runtime.
- Official brand SVG paths are embedded in a shared icons file; unused Lucide imports are removed to keep the tree clean. Note: `.bolt/prompt` prefers lucide-react, but accurate brand marks were explicitly requested as an exception.

## Open questions & assumptions

- Assumes the user will update the Google Sheet "links" tab to match the new URLs and labels; sync not yet confirmed.
- Exact full list of portfolio sections/content beyond links is not yet known.