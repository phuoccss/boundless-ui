---
name: migrate-to-themeless-component
description: 'Migrates an existing styled component, in any front-end framework or component library, to a Visual Sonata themeless component: structure-only CSS, every visual value moved into theme tokens, appearance props turned into theme variants, and hover/focus/disabled styles moved into variant tokens. Works from any styling method (utility classes, CSS modules, CSS-in-JS, scoped styles, inline styles, plain stylesheets). Use when converting, porting or refactoring a component so a Visual Sonata theme controls its look.'
---

# Migrate to a themeless component

The goal is a component that looks the same under the current theme, while every visual value now comes from tokens. Do it as an inventory, then a split, then a parity check. Do not restyle the component along the way.

The target is defined by the `themeless-component` skill: a `vsc-<PascalName>` root class, CSS that reads `--vs-<PascalName>-*` properties, `data-v-*` attributes for variants and no state rules. Read it first. This skill covers getting an existing component there.

## 1. Inventory

Read the component and everything that styles it: its stylesheet, module or scoped `<style>` block, utility classes (including ones assembled by helpers such as `cn()`, `clsx()` or `cva`), CSS-in-JS blocks, inline `style` bindings and any theme object it reads. Write down, per element:

- **Structure**: display, layout, positioning, overflow. These stay in CSS.
- **Values**: every color, length, radius, font, border, shadow, opacity, transition and duration, with the condition it applies under (always, in dark mode, at a breakpoint, for one prop value).
- **Appearance props**: props that only change the look (`variant`, `color`, `tone`, `size`, `intent`, `rounded`). These become theme variants.
- **States**: hover, active/pressed, focus, focus-visible, disabled, selected, invalid, open, loading, and how each is detected today (pseudo-class, prop, ARIA attribute, a library attribute such as `data-state`).
- **Behavior props**: everything else. They stay as they are.

Keep the inventory in the conversation. Every later step checks against it.

## 2. Keep the behavior, drop the styling

Keep the element or library component the original renders. Only its styling changes. If it comes from a component library, find which attributes or pseudo-classes it already uses to report states (Radix and Headless UI use `data-state` and `data-*` flags, React Aria uses `data-hovered`, `data-pressed` and others, native elements have pseudo-classes). The theme will target those directly. Remove the library's own theme or styling layer for this component if it has one.

## 3. Name it

Choose the component name and its spellings: `component.snake_name` for tokens, `vsc-PascalName` and `--vs-PascalName-*` in CSS, `'PascalName'` for variant lookups. Pick a name no other component in the theme uses. Add the root class to the root element, next to any classes that must stay for other reasons.

## 4. Move values into tokens

For each value in the inventory:

1. Replace it in the CSS with a custom property: `background-color: var(--vs-Name-background-color)`.
2. Add the token `component.snake_name.background_color` in a token file the theme build includes.
3. Point the token at the closest existing theme token rather than the raw value: a hex color becomes a palette alias, `16px` a size alias, a font stack a typography alias. Search the theme's token sources for real paths. Use a raw value only when nothing in the theme fits, and say so in your summary.

Values that depended on a condition keep it in the token: dark-mode values use the theme's conditions in `$set`, not a `.dark` rule in the component CSS. The `theme-tokens` skill has the token format and the value shape of every token type.

Utility classes that only set structure become literal declarations in the component stylesheet. Classes and style bindings that set visual values are deleted once their token exists.

## 5. Turn appearance props and states into variants

**Appearance props.** Each one becomes a `$variant` axis with `$kind: 'theme'`, one `$options` entry per value and `$default` set to the old default. Tokens that changed with the prop move into `$set` entries conditioned on that axis. In the component, replace the class-picking code (lookup objects, `cva`, conditional classes) with the variant-attribute helper from the `themeless-component` skill, bound to the root element.

The variant props are `$`-prefixed (`$tone`, `$size`). If other code passes the old prop names, either update every call site or keep each old prop as an alias that maps onto the new one, and list the call sites you changed.

**States.** Remove every state rule from the component CSS (`:hover`, `:focus-visible`, `:disabled`, `.is-active`, `[data-state="open"]` and so on). For each one, add a variant axis without `$kind: 'theme'` whose option carries the original selector in `$css` (`$css: ':hover'`, `$css: '[data-state="open"]'`), and put the state's values in `$set` entries conditioned on it. If a state was driven by a class the component toggled itself (`.is-active`), render an attribute instead (`data-active`) and target that.

## 6. Parity check

1. Rebuild the theme and type-check if the project uses TypeScript.
2. Render the old and new component side by side for every appearance prop value and every state you listed. Compare the computed styles of each element (`getComputedStyle`), not just screenshots: color, background, border, radius, padding, gap, font, shadow, transition.
3. Every difference is either a bug to fix or an intended snap to the nearest theme token. List the snaps in your summary.
4. Search the new CSS for raw colors, lengths and state selectors, and the component for leftover visual classes or style bindings. Each one is a value the theme still cannot change.
5. Delete the old styling files and helpers, not just their uses.

## Report

Summarize the component's new name, its variant axes and defaults, any prop renames with the call sites updated, values that had no matching theme token, and any visual differences you accepted.
