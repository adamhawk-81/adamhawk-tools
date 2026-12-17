# Frame hierarchy — approved December 3, 2026

Adam approved this hierarchy after reviewing the Steel Table Designer and comparing its frames with the homepage.

- Use a 1px dark olive #374239 outline on the outermost panel or connected workspace frame.
- Use 1px light grey-green #B9C7B9 outlines on nested panels, viewer windows, internal disclosures, tab strips, inactive tab seams, and internal frame separators.
- A nested frame stays light even when it encloses a technical drawing. Apply the dark outline only once around each independent panel.
- Active white tabs connect to the white workspace through an open bottom seam. Keep inactive seams and the rest of the tab strip light grey-green.
- Reserve larger corner radii for the top-left and top-right corners of the topmost panel or workspace. Use a 2px radius on its lower corners.
- Keep panels below the topmost panel and all nested frames nearly square. Use a subtle 2px radius on all four corners. This includes disclosures and secondary panels.
- Header/footer rules, button borders, input borders, focus outlines, drawing strokes, and geometry colors follow their own component specifications.

Use this hierarchy for new work and revisions to existing pages. The migration authorized on December 3 covers current local pages and existing GitHub Pages routes. Archive snapshots remain historical references.

These corner rules apply to tool pages. The homepage follows its own [homepage standard](HOMEPAGE.md).

## Outer-panel shadow — approved December 3, 2026

Adam approved the Steel Table outer-frame shadow trial as a shared rule. Apply box-shadow: 0 3px 12px rgba(55,66,57,.10) to the outermost independent panel or connected workspace, together with its 1px #374239 border. Nested viewer windows, tabs, disclosures and internal frames stay flat. Apply the shadow once per outer panel and avoid stacking it on its children. Button shadows continue to follow the button rulebook. This supersedes earlier flat outer-panel treatments.
