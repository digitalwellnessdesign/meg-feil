# Project memory

## Product intent & audience

- Personal portfolio/link-in-bio site for Megan Feil (megfeil.com; email hello@megfeil.com).
- Rows: LinkedIn, Substack, and gated UX portfolio — visitors email to request access.
- Content sourced live from a Google Sheet ("links" tab: label / URL / secondary label) at runtime, with a bundled CMS snapshot and fallback baseline so the site degrades gracefully if the Sheet is unreachable. `llms.txt` regenerated at build.

## Brand personality & voice

- Warm, direct first-person CTAs: "Connect with me", "Read my writing", "Email me for access"; concise secondary labels beneath links.
- Friendly-professional tone.

## Visual design & UX direction

- Desktop layout: two-column composition — portrait left, heading + intro paragraph + link rows + dividers right; mobile stacks the photo full-width above the text (must remain untouched).
- Desktop column proportions: ~44% portrait / ~56% text, excluding the gap; container max-width raised 800px → 872px so the text gets more breathing room without shrinking the portrait meaningfully.
- Desktop alignment rule: portrait top aligns with heading top; portrait bottom aligns with the final divider beneath the Substack CTA. Achieved via portrait sizing (~370px wide, natural 4:5) and spacing tweaks; right column ~440px tall.
- Intro paragraph should wrap into two balanced lines on wide desktop screens (aided by the wider text column).
- Whitespace above the footer reduced ~20% (64px → 51px).
- Prioritize natural photo proportions and readability over forcing exact alignment at every viewport width; preserve the portrait's 4:5 aspect ratio, no stretching or meaningful cropping.
- Editorial aesthetic, generous whitespace, consistent CTA row heights, unchanged typography and colors.
- Link-row pattern: primary label + destination + secondary CTA text underneath.
- Mailto-style CTAs open pre-filled email drafts, not placeholder links.
- Official brand marks required (not approximations): LinkedIn filled "in" square, Substack flag/bookmark mark. Icons inherit site text color and darken to sage green on hover.
- UX portfolio icon (user-approved concept, fully redrawn on a 32×32 grid): charcoal envelope toward bottom-right, circular badge toward top-left with two vertically interlocking chain links; height/weight matches other brand marks, `currentColor`, transparent background.
- User evaluates icons and layout at actual rendered size (~30px icons); expects exact replication of references, and may discard a direction and restart from scratch with fresh geometry.

## Decisions, constraints & rationale

- External links: LinkedIn → https://www.linkedin.com/in/meganfeil/ ("Connect with me"); Substack → https://substack.com/@meganfeil ("Read my writing"); portfolio row → "Email me for access" (pre-filled email to hello@megfeil.com).
- Link/icon changes must be applied to both the bundled snapshot and the fallback baseline; the Google Sheet remains live source of truth and must match in-app values.
- Brand SVG paths live in a shared icons file; unused Lucide imports removed. `.bolt/prompt` prefers lucide-react, but accurate brand marks + the custom portfolio icon were explicitly requested as exceptions.
- Icon changes are SVG-only; desktop alignment/proportion changes must not affect the mobile stacked layout.
- Verify via build + type check before publish (both pass after the latest column rebalance and footer spacing change).

## Open questions & assumptions

- Column rebalance (~44/56 split, 872px max-width, two-line intro, reduced footer gap) awaits user visual confirmation.
- From-scratch icon redraw still awaits user confirmation at rendered size.
- Full portfolio section/content list beyond links not yet known.