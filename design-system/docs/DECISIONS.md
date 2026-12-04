# Decision register

The homepage implementation is approved by Adam on November 29, 2026. The proposals below continue to describe the broader tool-page candidate. Proposed values are exact within candidate specimens, so no implementer needs to improvise.

| ID | Proposal | Current production / prior behavior | Status |
|---|---|---|---|
| D01 | Charcoal, acid, salmon, paper shell palette | Teal-based shell | Pending |
| D02 | System display/reading/mono stacks in specification | Helvetica-based pages | Pending; font rendering varies by OS |
| D03 | Acid-left, paper-right rectangular shell slider | Teal-left, apricot-right, white oval thumb | Pending |
| D04 | Homepage-only 7/5 composition and optional 16px illustration offset | Existing industrial homepage | Pending |
| D05 | 3px structural borders, square corners, action-only block shadows | Multiple rounded and thinner legacy components | Pending |
| D06 | Calm technical canvases with existing drawing palette preserved | Per-tool drawings | Preserve for initial migration |

## Approved homepage standard

Adam explicitly requested “lets make this the new standard for teh homepage” on November 29, 2026. The authoritative homepage reference is `references/home.html` with `styles/tokens.css` and `styles/components.css`.

- Off-white #F4F4F6 surfaces with charcoal #121214 text and illustration linework.
- Salmon #FF8C74 for “Make.” letterforms, Design Tools and Forging Calculators launch buttons, section dividers, illustration separators, and planned-card headers.
- Yellow-green #C4EC1C for directory-icon accents, converter buttons, and active access badges.
- “Design. Calculate.” on the first headline line and “Make.” on the second.
- Homepage header with branding, Artist Website, and Instagram.
- Original tool subjects, destinations, access labels, and planned-tool carousel.
- Transparent bitmap backdrops with filled accents on the gear hub, knife handle, and chasing hammer face.
- Subtle 5% illustration zoom on linked-artwork or launch-button hover and keyboard focus, respecting reduced motion.
- Square frames, shared system typography, responsive grids, and the recorded homepage typography adjustments.

E02–E05 are accepted homepage variations. Further homepage work starts from these files. Tool-page theme adoption remains pending. Deployment requires separate authorization.

The design source checker passed at approval recording. Earlier Chromium checks covered responsive layouts, navigation, accents, hover/focus behavior, and reduced motion. Safari and live endpoint verification remain pending. This directory has no Git baseline commit.

On approval, record: decision ID; exact accepted values; Adam's instruction/date; implementation commit; reference paths and capture viewport/font details. Never mark every decision approved because a single color or page was approved.

### Approved file fingerprints

- `references/home.html` SHA-256 `a823ced97c73ec41b8192dde3218eaeaa0d36e12cf22c559624d25f724cc39bf`
- `styles/tokens.css` SHA-256 `d7d5083bcfabce746ccf9705ec0caf52fcf302001aab92894b4c24cc1e7a6595`
- `styles/components.css` SHA-256 `ca7c855ddc071e674be558fdf1f7c397bc6bee1d3186ee87676be2f59b7091c1`

## Inner-page development

The earlier functional Taper proposal is preserved in references/taper.html. See the December 2 visual calculator workspace decision below for the current direction.

Homepage wordmark update accepted for now by Adam on November 29, 2026. Use the shared outlined yellow-green treatment around the heavier “TOOLS” lettering on both the homepage and Taper reference. This revision supersedes the earlier homepage file fingerprints.

## Workspace tabs approved

Adam accepted the tab proposal as the current guideline on November 29, 2026. Follow docs/TABS.md and references/tabs.html when implementing interfaces within a shared frame. Use square tabs, a white connected active panel with an open bottom seam, neutral inactive separators, yellow-green hover, visible charcoal keyboard focus, preserved workspace state, and the documented keyboard navigation. The earlier Taper proposal uses stacked views. The current Taper preview uses 2D and 3D tabs.

## Two-level navigation finalized

On November 29, 2026, Adam approved the final two-level interface navigation in references/tabs.html. The broader interface buttons use salmon fills, flat inactive states, and a heavier black shadow for the selected state. Selected interface buttons remain stationary during hover and press. Inner connected workspace tabs use yellow-green hover fills. docs/TABS.md records the complete behavior.

## Homepage visual reset — November 30, 2026

Adam requested the original homepage design as the new starting point, retaining updated language. references/home.html restores the accepted v2 handoff styling and illustrations, with the public-beta notice and current published 3D Laser Designer availability carried forward. The prior homepage visual approval is superseded. Future changes should be incremental, with restrained typography and controls. Publishing this reset is pending.

## Current homepage working palette — November 30, 2026

Adam selected the refined Fresh Citrus palette for ongoing homepage work. references/home.html is updated from explorations/palettes/bright.html.

- Header surface #F8F6EE.
- Golden yellow #F2CF4A for buttons.
- Rose pink #C96F86 for the headline accent.
- Illustration green #439156, including the gear, knife, and chasing hammer image treatment.
- Dark interface green #365C3E.
- Preferred accent green #A1CA5E is retained as a palette choice. The header trial using it was replaced by warm off-white.

The restored original typography, icon compositions, layout, and updated use notice remain the baseline. This is the working palette for incremental refinements. Publishing these local changes requires authorization.

## Restrained homepage and Taper direction — November 30, 2026

Adam requested the latest Taper refinements on the homepage. Use white navigation with a 3px charcoal divider (#354239), a softened cream page (#FBFAF6), and 1.5px charcoal outlines for primary frames. Homepage illustration surfaces are white. Keep the current yellow, green, and rose accents and original layout and typography. The Taper trial uses restrained grey geometry with a slight green tint and thin drafting-style sliders with rectangular yellow handles. Local references remain the review source until publishing is authorized.

## Current typography standard — November 30, 2026

Adam selected the current homepage font stack for ongoing UI work: "Helvetica Neue", Helvetica, Arial, sans-serif. Use this family across branding, headings, body copy, and controls, with hierarchy created through size, weight, and spacing. This supersedes the earlier candidate’s Arial Black and Courier New typography proposal for future UI revisions. Preserve existing technical drawing typography until its tool is reviewed.

## Current homepage palette revision — November 30, 2026

Adam selected the earlier salmon/yellow-green palette comparison as the new working homepage version. references/home.html now uses salmon #FF8C74 accents, yellow-green #C4EC1C interface accents, and darker olive #697C32 for the principal icon paint. Typography, layout, and icon compositions follow the current restored homepage. This supersedes the Fresh Citrus working selection. Publishing remains pending.

## Color theme approved — November 30, 2026

Adam established the current homepage palette as the new color theme. Salmon #FF8C74 is the primary action and headline accent; yellow-green #C4EC1C is a sparse highlight; olive #697C32 is the illustration ink with translucent fills; pale mint #A8E5B9 at 22% opacity forms the illustration grid. Use white header and illustration surfaces, off-white #F4F4F6 page surfaces, charcoal #242426 and #343437 text and strong dividers, and muted grey-green supporting separators. Yellow-green repeats in the live-tool badges with a narrow left accent and pale #F0F5D4 fill. This supersedes the prior experimental palette selections. Preserve current layout, font stack, and icon compositions. Future tools use this theme while retaining specified functional drawing colors.

## Restrained tab system approved — November 30, 2026

Adam approved the revised references/tabs.html. docs/TABS.md is the current authority. White connected workspace tabs use pale yellow-green hover on inactive tabs. Broader interface switches use salmon selection and outlined white alternatives. All selected controls remain stationary. This supersedes the earlier shadow-based selection and bright hover treatment.

## Slider standard approved — November 30, 2026

Adam approved the soft-corner yellow-green thumb and olive active-track option in explorations/sliders.html. Every slider must include an adjacent editable value field for measurements, percentages, or other quantities. Follow docs/SLIDERS.md.

The approved slider treatment is implemented in references/taper-original-palette.html on November 30, 2026. Its nine sliders retain paired editable inputs and synchronize active tracks after linked edits and reset.

## Navigation typography approved — November 30, 2026

Adam approved matching the brand subtitle to the navigation links and applying it across existing navigation bars and future pages. Follow docs/NAVIGATION.md and styles/navigation.css. Use Helvetica Neue, Helvetica, Arial, sans-serif at 11px, weight 750, .065em tracking, and 1.3 line height, uppercase. This covers the subtitle and navigation links while preserving the main wordmark hierarchy.

## Slider refinement finalized — November 30, 2026

Adam approved the refined Taper sliders as the new slider standard. Use a 9×24px softly rounded yellow-green #C4EC1C handle, 2px olive #697C32 active track, light grey #CFD3CB unused track, rounded track ends, and a 44px interaction area. Track endpoints account for the handle’s 4.5px half-width. Render the active fill as a block element. Every slider has an adjacent editable value with units or %. Follow docs/SLIDERS.md. The local reference includes these refinements; publishing remains pending.

## Button Design System V1.0 integration — November 30, 2026

Adam approved the canonical structure and local Taper pilot. docs/buttons/RULEBOOK.md and styles/buttons.css are copied unchanged from the supplied package. references/buttons/reference.html changes only its CSS path. docs/BUTTONS.md points to the canonical rulebook. scripts/embed_button_css.py generates standalone embedded CSS and its SHA-256 marker.

Taper uses secondary compact zoom/Reset View controls with 44px target wrappers and a standard destructive Reset calculator with confirmation. Existing IDs and calculation/model behavior are preserved. Legacy Taper button selectors were removed.

Chromium verified cancel and confirm paths, default calculation and reset, zoom/reset view, target wrapper dimensions, four responsive widths, reduced motion, and simulated loading/success in the supplied reference. Safari/WebKit testing is pending because the WebKit runner is unavailable. The broader source checker reports pre-existing raw color and corner-radius rules in styles/components.css; the canonical button CSS is intentionally separate. No deployment or wider migration was performed.

## Button standard adopted platform-wide — November 30, 2026

Adam approved Button Design System V1.0 as the default for all website buttons moving forward unless explicitly specified otherwise, and requested active page chats apply it. docs/buttons/RULEBOOK.md and styles/buttons.css remain the canonical appearance and behavior sources.

The Taper pilot’s in-page Reset calculator dialog is accepted. Use an accessible in-page confirmation for destructive resets, following the canonical button classes. Give Cancel initial focus, support Escape, retain focus correctly, and perform the destructive operation only after explicit confirmation. This avoids browser-generated “This page says” chrome.

This records local rollout authorization. Deployment remains a separate task.

## Header alignment required — November 30, 2026

Adam approved the corrected Taper header alignment and required it for all future pages. The salmon vertical line aligns to the main content edge at every viewport. Follow docs/HEADERS.md and the corresponding AGENTS.md requirement.

## Destructive-button color approved — November 30, 2026

Adam approved white destructive buttons with salmon #FF8C74 text and outline. The canonical --aht-danger token now uses salmon, superseding red #A33B32. Remaining states and safeguards are preserved. The Taper reset trigger and confirmation now consume this shared token without a local override.

## Design-window grid approved — December 1, 2026

Adam approved the Taper study grid as the default for all design windows. Use white surfaces with a 25px square pale-mint #A8E5B9 grid at 22% opacity, as documented in docs/DESIGN_WINDOWS.md. The grid is screen-space decoration without dimensional or snapping meaning.

## V37 homepage approved — December 2, 2026

Adam approved the updated v37 homepage and authorized publication. This homepage replaces the earlier homepage composition. See [Homepage standard](HOMEPAGE.md) for the approved layout, header, type choices, and homepage-specific treatments. The homepage approval does not change the tool-page rules or publication scope.

GitHub Pages published the homepage-only [release commit 93acce5](https://github.com/adamhawk-81/adamhawk-tools/commit/93acce5e2a8e91c8c4b520289fecd177bd2cdccc) from the root of main. The live homepage HTML and shared navigation CSS matched the release files. The preceding commit was f07d532.

### Homepage card layout finalized — December 2, 2026

Adam approved three standard tool cards across on desktop, with cards wider than tall. Steel Table Designer remains the extra-wide featured exception while it is the only launchable Design Tools entry. Its 760px desktop cap, side-by-side layout, original copy spacing, and responsive stacking are documented in [Homepage standard](HOMEPAGE.md). The approved version is published in homepage-only commit [96697f4](https://github.com/adamhawk-81/adamhawk-tools/commit/96697f4).

## Visual calculator workspace — December 2, 2026

Adam endorsed the revised Stock Drawing Calculator direction and asked to update the local kit to reflect it. Use references/taper-original-palette.html for the connected, rounded-top calculator workspace. Lead with live drawings, follow with a pale result strip and olive divider, then group the controls below. Use tabs when views share a viewport and show complementary drawings together for comparison. See docs/TOOL_PAGE_RULES.md for scope and verification.

## Calculator control groups — December 2, 2026

Adam confirmed the revised Stock Drawing settings panel looks better. Use one Dimensions & stock settings panel containing the Reset action, Starting stock and Finished stock groups, and the calculation note. Follow Taper’s compact uppercase subsection typography and thin internal divider. The panel background and outer frame enclose the groups and note. Stock Drawing was checked live at 1440px and 390px. See [Tool Page Rules](TOOL_PAGE_RULES.md) and [Acceptance](ACCEPTANCE.md).


## Tenon visualizer and settings refinements — December 2, 2026

Adam confirmed the updated local Tenon calculator and asked to carry these refinements forward. Keep standalone drawing captions outside the mint-grid surface, align controls across rows with wrapped labels, and match the current Taper preview’s rendered slider sizing and responsive columns. See [Design Windows](DESIGN_WINDOWS.md) and [Sliders](SLIDERS.md). Chromium measurements matched Taper at nine widths from 320px to 1440px. The Tenon update is local.

## Tenon 3D cursor and tab seams — December 2, 2026

Adam confirmed that Taper-style 3D tools use the shared orbit cursor and that the active tab must visibly join its panel. Follow [Cursors](CURSORS.md), [Tabs](TABS.md), and the [browser checks](ACCEPTANCE.md).

## Outermost frame contrast approved — December 3, 2026

Adam requested that only the outermost frames retain the homepage’s 1px dark olive #374239 outline. All nested panel and viewer frames, tabs and internal frame separators return to 1px light grey-green #B9C7B9. Follow docs/FRAMES.md. Adam also authorized notifying website chats, updating existing local and published pages, and publishing this border migration through GitHub.

### Frame migration release verification

Published as GitHub commit 4cd288fe7388d1b38038bb08075a760e544fd3a8 on December 3, 2026. GitHub Pages completed successfully. Live HTML for nine tool routes, five calculator stylesheets, and the published frame rule matched the release bytes. Chromium verified border hierarchy, original default values, unchanged application scripts, and no new horizontal overflow at 1440, 768, 390, and 320px. The three legacy converters retain pre-existing narrow-screen overflow. Safari verification remains pending. The homepage already used the accepted outer-frame color.

## Outer-panel shadow approved — December 3, 2026

Adam approved the local Steel Table trial as the shared rule: 0 3px 12px rgba(55,66,57,.10) on outermost panels only. Nested frames stay flat. See docs/FRAMES.md. Adam authorized applying it to existing pages and republishing them. Adam also established a standing instruction that every “make it a rule” or “design rule” request updates this local folder and notifies the UI guide chat. Cloudflare publication of the current Steel Table preview is a separate upcoming discussion.

### Outer-shadow release verification

Published as commit 2321d8b9104ca5ac6f50e6251234258d6682b8c8 on December 3, 2026. GitHub Pages completed successfully. Live homepage, nine tool pages, five calculator stylesheets, and FRAMES.md matched the release. Chromium verified exact outer shadow values, flat nested frames, unchanged application scripts/defaults, and no new overflow at 1440, 768, 390, and 320px. Three legacy converters retain prior mobile overflow. Safari verification remains pending.

## Steel Table export scope — December 3, 2026

Adam reserved SVG export for local use and requested its removal from the published beta and future releases. Published beta builds retain CSV and both PDF exports. The local development version retains SVG. See docs/EXPORTS.md and table/RELEASE_POLICY.md. Corrected Cloudflare version ba312322 is active at 100% traffic.

## Compact slider numeric fields approved — December 3, 2026

Adam approved 60 × 24px number fields after reviewing 68 × 32px, 60 × 28px and 60 × 24px in the Steel Table Quick Adjust panel. The 24px field height matches the 9 × 24px slider thumb. Keep the field/unit group right-aligned above the slider and preserve editing behavior. See [Sliders](SLIDERS.md). Implemented locally in table/ui-preview/table.css. Publication remains pending explicit instruction following the requested local review. Notify the UI guide chat of this shared standard.

### Compact numeric-field migration authorized

Adam explicitly authorized updating all existing slider pages and publishing the result. Six public calculator routes (Taper, Stock, Scroll, Swage, Tenon and Upsetting), their active local styles/sources, and the Steel Table private beta use the approved compact fields. Units sit outside the box. The 44px slider interaction area is preserved. Chromium verified field dimensions, unchanged application scripts/defaults, keyboard slider and manual-entry parity against the previous release, and responsive overflow at 1440, 768, 390 and 320px. Safari verification remains pending.
