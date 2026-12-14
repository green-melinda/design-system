# Changelog

All notable changes to Tensegrity are documented here.
Format: `## v[version] · [month year]` followed by a brief list. Versions follow semantic versioning: a change that breaks what a project already built on goes up a major version.

---

## v1.1.0 · December 2026

### Added
- **Table:** three styles (lines, striped, grid) and two densities (40px and 32px rows)
- Pinned columns stay in view while a wide table scrolls sideways
- The `caption` prop shows above the scroll area and keeps a real caption for screen readers
- Headers use the theme's label style, so they're uppercase in Civic Ink and sentence case in Neutral

---

## v1.0.0 · November 2026

First release under the Tensegrity name. Tensegrity started from Civic Ink v1.7 in `working-with-me`, which stays archived at that version. Civic Ink lives on here as a theme.

### Architecture
- Themeable component library: shadcn/ui on React 19, Tailwind 4, and Storybook 10, with a matching Figma library
- Three token layers: palette, slots, and component overrides. Components read slots, never raw values
- One CSS file per theme, scoped to `data-theme` on `<html>`. Dark mode is the `.dark` class
- Themes change color, fonts, heading style, radius, border width, shadows, focus style, and motion. Every theme shares spacing, the type size scale, breakpoints, and layout widths
- `token-inventory.md` (Draft 2) lists every slot and its job

### Themes
- **Neutral:** slot defaults in `tokens.css`. Plain grays, Roboto and Roboto Mono
- **Civic Ink:** the first theme. Storybook opens on it

### Changed from Civic Ink v1.7
- **Page:** white (`#FFFFFF`) replaces Paper `#F5F0E8` in light mode. Night keeps `#111008`
- **Primary action:** cobalt by day, acid by night. v1.7 used acid for actions in both modes
- **Acid:** `#E2DC00`, with `#C9C000` for hover. Was `#D6E000`
- **Rule color:** cool light gray `#EEF0F3` replaces Warm Rule `#E8E0D0`. The `--ci-warm-rule` name stays so nothing else changes
- **Secondary text:** ink replaces Charcoal `#2A2A2A`
- **Headings:** Schibsted Grotesk replaces Playfair Display, as a placeholder until a heading face is chosen
- **Corners:** every corner size reads one `--radius` slot, 2px in both themes. Replaces the 4px `--radius-sm`
- **Grid:** a 4pt grid, with 8pt steps preferred where they fit. Replaces the strict 8pt grid. Border widths, focus ring widths (1px to 3px), and the 2px radius are exempt
- **Elevation:** flat. Elevation slots use a zero-size transparent shadow, never `none`, so focus rings still render

### Added
- **Status colors:** success emerald `#047857` (night `#34D399`), warning orange `#CC4D0A` (night `#F97316`), and info in cobalt. Text on status colors is white by day and ink by night
- **Placeholder slot:** `#6B6E73` by day (5.12:1) and `#8E897F` by night (5.48:1). Fields use visible labels and helper text, never placeholders, for instructions
- **Overlay slot** for dialog scrims
- **Motion slots:** 100ms, 200ms, and 350ms durations, with ease-out and ease-in-out curves
- **State slots:** 2px focus ring, 2px ring offset, 0.4 disabled opacity
- **Components**, each with stories: Button, Input, Label, Checkbox, Switch, Card, Badge, Alert, Tabs, Dialog
  - Badge: status variants, tinted by default, 24px size
  - Alert: tinted status variants that announce politely to screen readers
  - Tabs: segmented, line, and enclosed styles
  - Dialog: wired to the overlay, border, and motion slots
- **Foundations:** a Colors page
- **Showcase:** a Project settings page that puts the components together
- **Figma sync:** variables and text styles in the Figma library. Text styles fix letter spacing and text case to Civic Ink values, because Figma can't vary them by theme
- **Publishing:** Storybook deploys to GitHub Pages on every push to `main`

### Fixed
- Focus rings that never showed
- Two Neutral defaults that didn't match Figma

### Known gaps
- The comment at the top of `themes/civic-ink.css` still says the theme loads Playfair Display
- Civic Ink still uses the Neutral chart colors
- The heading face is a placeholder
- `package.json` is still at 0.0.0 under the name `@greenmelinda/ui`
