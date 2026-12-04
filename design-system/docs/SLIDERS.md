# Slider standard — approved November 30, 2026

Adam selected the soft-corner yellow-green handle with an olive active track in explorations/sliders.html.

- Yellow-green #C4EC1C handle, olive #697C32 active track to its left, light grey #CFD3CB unused track to its right, providing subtle contrast against the olive active segment.
- Use a 9px-wide, 24px-high thumb for the current Taper implementation. Track endpoints account for its 4.5px half-width.
- Track lines are 2px high with rounded ends. Clip the olive fill inside the rounded unused track. The fill must be a block element with measurable width and height.
- Slightly rounded rectangular thumb with a charcoal outline. No decorative shadow or bounce.
- At least 44px interaction height. Visible olive keyboard focus.
- Every slider must have an adjacent editable numeric field for the same value, including measurements, percentages, and other quantities.
- Show units or % beside the field and identify them in its accessible label. A read-only output is insufficient.
- Keep range and numeric entry synchronized in both directions, including changes from linked controls, reset, unit conversion, and loaded projects.
- Preserve a tool’s established bounds, precision, units, and validation. Do not clamp or round valid numeric entries merely to match a slider’s convenient range. Reflect out-of-range entries according to the tool’s existing validation rules.
- Permit temporary empty or partial entries during typing. Show validation clearly without discarding user input.
- Preserve native keyboard operation and meaningful aria-valuetext. A selected numeric value must remain understandable without color.
- Track fill must account for the thumb’s half-width inset at both endpoints.

## Calculator sizing — December 2, 2026

Match the rendered [current Taper preview](../references/taper-original-palette.html) when adopting the visual calculator workspace. Use four equal settings columns above 1050px, three from 681px to 1050px, two from 411px to 680px, and one at 410px and below. Let each slider fill the remaining width beside the numeric field with a 9px gap. The December 3 compact numeric-field rule below supersedes the former 73px field width. Use a 44px interaction height and retain the 9×24px thumb and 2px track. Keep the unit visible. Units now sit beside the compact field, including Tenon, under the December 3 rule.

Align labels at the top and the controls at the bottom of each settings row. Reserve the space used by the longest wrapped label so sliders, numeric fields, and selects line up.

Steel Table now pairs all six Quick Adjust sliders with synchronized editable numeric fields. Confirm the active source when adopting changes, since archived versions remain in the workspace.

## Compact numeric fields — approved December 3, 2026

Adam approved the Steel Table slider-field trial as the shared slider number-field rule:

- Default visible numeric field: **60px wide × 24px high**, using border-box sizing. Its height matches the 24px slider thumb.
- Use 2px vertical and 6px horizontal padding, the existing calculator typeface and text size, a 1px light grey-green #B9C7B9 border, 4px corners, white fill, and charcoal text.
- Keep units visible beside the field and in its accessible label. Units sit outside the 60px field width.
- For labels and numeric fields above a slider, right-align the field/unit group with the slider track’s right endpoint and keep numeric fields on the same horizontal row across the controls. Preserve the established vertical placement.
- Retain the slider’s 44px interaction height and existing focus, validation, precision, partial-entry and synchronization behavior.
- Allow a wider field when a tool’s valid values or units require it. Do not truncate or round values to fit this default.

This supersedes the earlier default numeric-field width. The approved local example is table/ui-preview/table.css in the tools workspace. Adam subsequently authorized migration across the existing tools and publication of the updated results. Preserve calculations, geometry, exports and access policies during adoption.
