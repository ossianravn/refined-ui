# AGENTS.md

Working instructions for coding agents in Refined UI.

## What this is

Refined UI is a shadcn-style component library built on [UI SDK](https://ui-sdk.dev) (`@ui-sdk/react`, `@ui-sdk/core`). UI SDK supplies behavior, focus and ARIA; Refined supplies the look. A demo site shows the components working inside real screens.

- **The kit** (`src/refined/`) is what consumers will install through a shadcn registry. **The site** (`src/site/`, `src/pages/`) documents and exercises it. Kit code imports nothing from the site.
- Stack: Astro, React 19, Tailwind CSS 4, pnpm. Dev server on port 4801, preview on 4802 (`pnpm dev`, `pnpm preview`). Never use framework default ports.
- The visual direction is **proposed, not approved**. The specimen is two screens: a dashboard (`src/pages/index.astro`) and a settings page (`src/pages/settings.astro`), with tint, typeface and appearance switches in the dark strip on top.
- An earlier direction (flat lilac ground, square controls, oversized figures) was set aside on 2026-11-30. Its source is kept unpublished in `.dev-docs/archive/direction-1-lilac/` when that folder exists. Do not bring its patterns back without being asked.

## Before using UI SDK

Follow the `ui-sdk` skill, and read `node_modules/@ui-sdk/react/docs/llms.txt` first. Then read the page of each component you use (`docs/components/<name>.md`). To build a component UI SDK does not ship, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

UI SDK is in beta (`0.1.0-beta.x`) and pinned to an exact version. Read the installed docs, not memory.

## How the two skills fit together

Both the `ui-sdk` and `shadcn` skills are installed. They overlap, and UI SDK wins for components:

| Topic | Follow |
| --- | --- |
| Which component to use, its parts, props, state attributes, forms, popups, testing | `ui-sdk` |
| Registry authoring (`registry.json`, item types, dependencies, addresses) | `shadcn` (`registry.md`) |
| Token names (`--background`, `--primary`, `--muted-foreground`), `cn()`, `gap-*` over `space-*`, `size-*`, `data-slot` | `shadcn` |

Ignore the parts of the `shadcn` skill that assume Radix or Base UI: `asChild`, the required `SelectGroup` wrapper, `ToggleGroup` for option sets (use UI SDK's Segmented Control), `sonner`, and `shadcn add <official component>`. The shadcn CLI only knows the `base`, `radix` and `aria` foundations, so an official component added with it would bring a second primitive library into the kit. Never add one to `src/refined/`.

Refined does not import `@ui-sdk/core/web.css`. Every part is styled here. Keep `@layer ui-sdk;` as the first line of `src/refined/styles/refined.css`.

## UI SDK rules learned here

- **Popups render in place, not in a portal.** Never put a Select, Menu or Popover inside a `<label>`, a link or a clickable card: the click on an option reaches the wrapper and reopens the popup. Name the trigger with `aria-labelledby` or a `Field` label.
- **A popup inherits the tokens of whatever opened it**, for the same reason. Every popup part (`SelectContent`, and each menu, popover or dialog added later) sets `data-surface="base"`, which starts the palette again. Without it a list opened from an inverse strip is white text on white.
- **A part's `className` and `children` can be functions of state.** Kit wrappers narrow them to `string` and `ReactNode` so `cn()` can merge classes.
- **The library positions some parts with inline styles** (slider thumb and indicator, segmented indicator, meter indicator). Read the rendered DOM before adding position or `translate` classes.
- Style from `data-slot` and state attributes (`data-checked`, `data-open`, `data-highlighted`), never from generated ids.

## Design language (proposed)

The values come from measuring a shipping banking product's interface (Mercury's public demo). Refined follows its grammar, never its name, logo or content.

- **One hue runs through everything.** `--tint-h` in `src/refined/styles/tokens.css` tints the ink, the hairlines and the fills; `--accent-h` and `--accent-c` set the single accent. Nothing is pure black.
- **Four inks, one grey.** Text uses `foreground`, `foreground-soft`, `muted-foreground` and `subtle-foreground`. Hairlines and fills are one tinted grey at three strengths (`line`, `border`, `input`; `fill`, `fill-strong`).
- **Nothing is bold.** Text is 400, titles and figures 380, emphasis 500. Sizes: 15 px text, 14 px in dense rows (`text-small`), 12 px captions (`text-caption`), one 28 px title (`text-title`) and one figure size (`text-figure`).
- **Money and counts are figures:** tabular, tightened, decimals raised and smaller (`Amount`).
- **Shape says what a thing is.** Actions are pills. Fields, nav rows and segmented tracks have an 8 px radius, cards 12 px, badges 6 px.
- **Depth is for things that float.** Cards have a hairline edge and no shadow. Only popups and the chosen segment are raised.
- **One accent, used sparingly:** the primary action, the checked state, a link, the chart line. Green and red appear only for direction and status.
- **Sizes are few:** controls 32 px (40 px on touch), fields 40 px, rows 52 px.
- **Surfaces re-scope tokens.** `data-surface="inverse"` changes ink, fills and lines for whatever sits inside, so components need no "on dark" variants.
- **Make dimensions serve content.** A control is as wide as its value plus padding. Settings rows sit in a narrow column (44 rem) with the label beside the control.
- **Edges share lines.** The top bar and the page sit in one column, so the search, the title, the buttons and the cards start on one left line and end on one right line. Left chrome (strip text, workspace mark, nav icons) shares a second line. A control with invisible bounds (ghost button, inline select) at a column edge is pulled out by its padding so its glyph sits on the line; where that is not possible, use a variant with a visible edge.

A token that points at another token is resolved where it is declared. Put `data-tint`, `data-type` and the appearance class (`light` or `dark`) on the same element, and declare alias tokens in every appearance.

## Verification

Run `pnpm typecheck` always and `pnpm build` when routes, styles or dependencies change. Then look at the changed screen at wide and narrow widths, in light and dark, with a headless test browser (`agent-browser --session refined ...`), never the user's installed browsers. Never create unit tests.
