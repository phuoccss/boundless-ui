---
name: theme-tokens
description: 'Writes and edits Visual Sonata theme tokens: the JSON5, JSON, YAML or TypeScript token files a theme is built from. Covers token paths and the `--vs-*` names they produce, `$value`, `$type`, `{path}` references and math, `$set` with `$condition` for dark mode, contrast or breakpoints, component tokens with `$variant` axes and `[[axis]]` wildcards, keyframes and animations, and every token type''s value shape. Use when creating or changing a theme, adding or fixing tokens, adding a condition or variant option, or when a theme build reports missing aliases, missing types or invalid tokens.'
---

# Theme tokens

A Visual Sonata theme is a tree of tokens. The build turns each token into a `--vs-*` custom property and writes the rules that switch values under conditions (page-wide: color scheme, contrast, viewport) and variants (per component: tone, size, hover).

[REFERENCE.md](REFERENCE.md) is the full format: every reserved key, how types are found, references, math, conditions, variants, keyframes, and the value shape of every token type. Read the section you need before writing a token whose shape you haven't seen in this project.

## Before writing

1. Find the token sources. In a `visualsonata.config.ts` project they are `sources` (default `theme-tokens/`). In a `vsui` project they are `theme.tokenSources` or `theme.additionalTokenSources` in `vsui.config.ts`; a theme built from `theme.refine` takes its tokens from the catalog, and your own go in an additional token source.
2. Look up the paths you will reference in the existing token files or the generated CSS (`--vs-text-color-mono-90` is `text_color.mono.90`). Do not guess a path: a missing one builds to an empty value.
3. Copy the shape of a nearby token of the same kind. Projects differ in their scales (`size.16` or `space.md`) and condition axes (`color_scheme` or `color_mode`).

## Rules

- Reference theme tokens with `{path}` instead of repeating raw values, so the token follows the theme. Use a raw value only in the scale tokens themselves.
- Keys are snake_case. The first path segment is the category, which gives the type (`background_color` → `color`, `space` → `length_percentage`). Use a listed category for a new top-level group, or set `$type`.
- Set `$type` on a component token, a `$set`, or a raw value whose type the category does not give. A token whose type isn't found is written without its type and reported.
- Prefer the structured value shapes (`{ offset_x, offset_y, blur, spread, color }` for a box shadow) to CSS strings. Most types accept any string and write it as is, so a typo in a string is not caught.
- A value that changes under a condition is a `$set`: one member without `$condition` for the base value, and one member per condition option combination. Add a new condition axis under `condition.<axis>.$options` with each option's `$css` before using it.
- Component tokens live under `component.<snake_name>`. Appearance options are `$variant` axes with `$kind: 'theme'`; states use another `$kind` with a `$css` selector per option. Use `'*'` and `[[axis]]` to cover every option of an axis with one member.
- Inside a longer string (`'@media (width >= {screen.width.md})'`), a reference must point to a single plain value, not a composite one.
- Math needs spaces around the operator: `'{size.48} * 4'`.

## Check

1. Build the theme the way the project does (`visualsonata build`, or `vsui update theme`) and fix every warning it prints: aliases not found, missing types, circular references, collisions, missing variant axes.
2. Where the project has a `visualsonata.config.ts`, set `validate: true` in it, or build once with it, to check each value against its type.
3. Read the generated CSS for the tokens you changed: the custom property exists, its value is what you meant, and each condition or variant produced the selector or at-rule you expected.
