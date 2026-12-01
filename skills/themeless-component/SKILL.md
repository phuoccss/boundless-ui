---
name: themeless-component
description: 'Authors a themeless component styled by a Visual Sonata theme, in any front-end framework or on top of any component library: CSS that only describes structure and reads every visual value from theme-token custom properties, appearance variants exposed as `data-v-*` attributes, and interaction states styled by the theme. Use when creating a component whose look should come entirely from theme tokens, writing its CSS with `--vs-*` custom properties, adding `component.*` tokens or `$variant` axes, or rendering variant attributes.'
---

# Themeless component

A themeless component has no look of its own. The component decides structure and behavior. The theme decides every visual value. The two meet in CSS custom properties that the theme build generates from tokens.

```text
component.my_card.padding  (token)  →  --vs-MyCard-padding  (custom property)  →  var(--vs-MyCard-padding)  (component CSS)
```

Change the theme and the component changes. The component file never does. Nothing here depends on the framework or the component library: the contract is a class name, custom properties and `data-*` attributes.

## The contract

A component is themeless when:

1. Its root element has the class `vsc-<PascalName>`. Theme rules for the component's variants and states are scoped to this class.
2. Its CSS reads every visual value from `var(--vs-<PascalName>-...)`.
3. It renders each appearance option as a `data-v-<axis>="<option>"` attribute on the root.
4. It writes no CSS for interaction states. The theme styles them.

## Name

The name appears in several spellings:

| Used in         | Spelling                                       | Example                     |
| --------------- | ---------------------------------------------- | --------------------------- |
| token path      | `component.` + snake_case                      | `component.my_card.padding` |
| CSS class       | `vsc-` + PascalCase                            | `vsc-MyCard`                |
| custom property | `--vs-` + PascalCase + token path (kebab-case) | `--vs-MyCard-padding`       |
| variant lookup  | PascalCase                                     | `'MyCard'`                  |
| files           | kebab-case                                     | `my-card.css`               |

Pick a name no other component in the project or its theme uses. Two components with the same name share every theme rule.

## CSS

Structure is literal. Every visual value is a custom property.

```css
.vsc-MyCard {
  display: flex;
  flex-direction: column;
  gap: var(--vs-MyCard-gap);
  padding: var(--vs-MyCard-padding);

  color: var(--vs-MyCard-text-color);
  background-color: var(--vs-MyCard-background-color);
  border-radius: var(--vs-MyCard-radius);
  box-shadow: var(--vs-MyCard-shadow);
}
```

- Literal: `display`, `position`, `flex*`, `grid*`, `overflow`, `box-sizing`, `appearance`, `user-select`, `touch-action`.
- Custom property: every color, length, radius, font, border, shadow, opacity, transition and duration. That includes gap, padding and size.
- No interaction-state rules: no `:hover`, `:active`, `:focus`, `:disabled`, and no selectors for the library's state attributes (`[data-state="open"]`, `[aria-selected="true"]`, `[data-disabled]`). The theme targets those (see States).
- Layout attributes may change structure, for example `[data-orientation='vertical']`.
- Inner parts get their own class under the root (`.vsc-MyCard-header`) and read `--vs-MyCard-*` properties. Give a part its own component name only when the theme should style it on its own.
- A parent that must restyle a child component sets `--ovr-ChildName-token`. The child reads `var(--ovr-ChildName-token, var(--vs-ChildName-token))`.
- A property the theme may leave out: give every `var(--vs-...)` in that declaration a fallback, `padding: var(--vs-MyCard-padding-y, 0) var(--vs-MyCard-padding-x, 0)`, or give none of them one. Do not mix.

## Tokens

Component tokens live under `component.<snake_name>` in a token file the theme build includes. The path after the name becomes the custom property, in kebab-case: `component.my_card.padding.x` → `--vs-MyCard-padding-x`.

```json5
{
  component: {
    my_card: {
      gap: { $value: '{size.8}' },
      padding: { $value: '{size.16}' },
      text_color: { $value: '{text_color.mono.90}' },
      background_color: { $value: '{background_color.mono.10}' },
      radius: { $value: '{border_radius.md}' },
    },
  },
}
```

- The `theme-tokens` skill covers the whole token format: types, references, conditions, keyframes and each type's value shape. Use it for anything beyond the component tokens shown here.
- Reference the theme's existing tokens with `{path}` rather than writing raw values, so the component follows the theme. Look up real paths in the theme's token sources or its generated CSS before using one.
- Set `$type` when the value alone is ambiguous, for example `$type: 'gradient'` or `$type: 'length'`.
- Math works on lengths: `{size.48} * 4`.
- One token can reference another: `{component.my_card.text_color}`.

## Variants

An appearance option (tone, size, emphasis) is a variant axis under `$variant`. With `$kind: 'theme'`, each option becomes a `.vsc-MyCard[data-v-<axis>="<option>"]` rule.

```json5
{
  component: {
    my_card: {
      $variant: {
        tone: {
          $kind: 'theme',
          $default: 'mono',
          $options: {
            mono: { $value: 'mono' },
            accent: { $value: 'accent' },
          },
        },
      },
      background_color: {
        $type: 'color',
        $set: [
          {
            $variant: { tone: '*' },
            $value: '{background_color.[[tone]].10}',
          },
        ],
      },
    },
  },
}
```

- `$set` lists values with the conditions they apply under. `$variant: { tone: 'accent' }` applies to one option. `tone: '*'` applies to every option, and `[[tone]]` in the value is replaced by the option name.
- `$default` is the option used when the component is not given one.
- `$description` and `$deprecated` on an axis carry through to the generated types.

### Rendering variant attributes

The theme build's component-variants output (`component-variants.ts`) holds the variants as data. A `vsui` project gets it by default. A theme built with the `visualsonata` CLI gets it only when its config includes `componentVariantsPlugin()` from `visualsonata/plugins`, so add it if the file is missing. It lists only axes a prop selects through a `data-v-*` attribute, never a `$kind: 'state'` axis: the end user's interaction sets states.

- `ComponentVariantEntries`: per component, `[prop, attribute, default?]` for each axis, for example `['$tone', 'tone', 'mono']`.
- `ComponentVariants`: per component, the TypeScript prop types (`$tone?: 'mono' | 'accent'`).

Turn the component's props into attributes with a small helper:

```ts
import { ComponentVariantEntries } from './theme/component-variants.ts'

type Entry = readonly [prop: string, attribute: string, defaultValue?: unknown]

export function variantAttributes(
  component: string,
  props: Record<string, unknown>
) {
  const entries =
    (ComponentVariantEntries as Record<string, ReadonlyArray<Entry>>)[
      component
    ] ?? []

  const attributes: Record<string, string | undefined> = {}

  for (const [prop, attribute, defaultValue] of entries) {
    const value = props[prop] ?? defaultValue

    // themes match boolean options on presence, so false must render nothing
    attributes[`data-v-${attribute}`] =
      value == null || value === false ? undefined : String(value)
  }

  return attributes
}
```

Bind the result to the root element the way the framework spreads attributes (`{...attrs}` in JSX, `v-bind="attrs"` in Vue, `{...attrs}` in Svelte, host bindings in Angular, `setAttribute` in a web component). Do not forward the `$` props themselves to the DOM. A component name the theme has no variants for returns no attributes, so the component works before any variant token exists.

Type the props with `ComponentVariants['MyCard']` where TypeScript is available. That key does not exist until the theme defines variants for the component, so guard it: `'MyCard' extends keyof ComponentVariants ? ComponentVariants['MyCard'] : {}`.

## States

Leave interaction states to whatever already reports them, the browser or the component library, and let the theme style them. A variant axis without `$kind: 'theme'` gives each option a selector in `$css`, which the theme build appends to the component class:

```json5
{
  component: {
    my_card: {
      $variant: {
        hover: {
          $kind: 'property',
          $options: {
            true: { $value: 'true', $css: ':hover' },
          },
        },
      },
    },
  },
}
```

That produces `.vsc-MyCard:hover { ... }`. Use the selector that matches how the component reports the state: a pseudo-class (`:hover`, `:focus-visible`, `:disabled`), an ARIA attribute (`[aria-pressed="true"]`) or the library's own attribute (`[data-state="open"]`, `[data-hovered]`). Then condition the state's values on that axis in `$set`. If the element reports a state nowhere, set an attribute for it in the component (`data-disabled` when disabled) so the theme has something to match.

## Check

1. Rebuild the theme and confirm the generated CSS declares every `--vs-MyCard-*` property the component CSS reads.
2. Render each variant option and confirm the root element has the `vsc-` class and the `data-v-*` attributes you expect, and no `$` attributes.
3. Trigger each state and confirm the theme's state values apply.
4. Search the component CSS for raw colors, lengths and state selectors. Each one is a value the theme cannot change.
