# Design notes: Cafe Seating

Table cards show held/capacity, total seats held.

The [actual stylesheet](cafe-seating.css) carries pastel ink, paper panel and evening-themed accents. Read final custom properties and component-specific declarations before overriding. Preserve native labels, focus and textual results; visual scene is not functional evidence.

Native table/size labels. Generated Release labels use zero-based index even though displayed table names are human-readable; inspect row context, redraw can lose focus.

Review rendered responsive behavior and reduced motion. [Source demo](index.html) · [Accessibility](ACCESSIBILITY.md)
