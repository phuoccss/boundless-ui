This file joins two pages of the Visual Sonata docs: the theme token format and the theme token types.

# Theme token format

A theme is a tree of theme tokens. The build reads the tree, resolves references between tokens and writes one CSS custom property per token, plus the rules that switch values under conditions and component variants.

```json5
{
  size: {
    '8': { $value: '8px' },
    '16': { $value: '16px' },
  },
  space: {
    md: { $value: '{size.16}' }, // → --vs-space-md: var(--vs-size-16)
  },
}
```

## Files and sources

Token files are JSON, JSON5, JSONC, YAML, or a JavaScript or TypeScript module whose default export is the tree. The build reads every file under each source in `visualsonata.config.ts` (`theme-tokens` by default) and merges them into one tree, so a file can hold any part of it.

```ts
// visualsonata.config.ts
import { defineConfig } from 'visualsonata'
import { cssPlugin } from 'visualsonata/plugins'

export default defineConfig({
  sources: ['theme-tokens', 'theme-overrides'],
  plugins: [cssPlugin()],
})
```

When `sources` lists several sources, a later one overrides tokens of an earlier one. Two files in the same source that define the same token produce a collision warning.

## Tokens and groups

An object with a `$value` is a token. Any other object is a group, and its keys are path segments. Write keys in snake_case; numeric keys such as `'16'` are fine.

The path names the custom property: segments joined with `-` in kebab-case, after the `--vs-` prefix.

| Token path              | Custom property           |
| ----------------------- | ------------------------- |
| `space.md`              | `--vs-space-md`           |
| `text_color.mono.90`    | `--vs-text-color-mono-90` |
| `font_size.$root`       | `--vs-font-size`          |
| `component.my_card.gap` | `--vs-MyCard-gap`         |

A group that needs a value of its own as well as children puts it under `$root`: `font_size.$root` is `--vs-font-size`, next to `font_size.sm`.

## Reserved keys

Keys that start with `$` belong to the format. Everything else is a path segment.

| Key            | Where                          | Meaning                                                                                                                        |
| -------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `$value`       | token                          | The value. Its shape depends on the type.                                                                                      |
| `$type`        | token or group                 | The token type. On a group it applies to every token below it.                                                                 |
| `$category`    | token                          | Overrides the category the first path segment gives.                                                                           |
| `$description` | token, variant axis, parameter | Text carried into generated types and tooling.                                                                                 |
| `$deprecated`  | token, variant axis            | `true` or a message saying what to use instead.                                                                                |
| `$set`         | token                          | A list of values, each with the conditions and variants it applies under.                                                      |
| `$condition`   | `$set` member                  | The condition options this value applies under, as `{ axis: 'option' }`.                                                       |
| `$variant`     | component token, `$set` member | The variant options this value applies under. On a component, the variant axes.                                                |
| `$options`     | condition or variant axis      | The axis's options.                                                                                                            |
| `$default`     | variant axis, parameter        | The option or value used when none is given.                                                                                   |
| `$kind`        | variant axis                   | `'theme'` for an appearance option set as a `data-v-*` attribute; `'state'` or `'property'` for a condition matched by `$css`. |
| `$css`         | condition or variant option    | The selector or at-rule the option stands for.                                                                                 |
| `$params`      | keyframes token                | Parameters an animation can pass in.                                                                                           |
| `$root`        | group                          | The group's own value.                                                                                                         |

## Types

Every token has a type, which decides the shapes its `$value` may take and how it is written to CSS. The build finds the type in this order:

1. The token's `$type`.
2. The category: the first path segment, or `$category`. `background_color`, `border_color` and `text_color` give `color`; `size`, `space` and `border_radius` give `length_percentage`; `duration` and `delay` give `time`. The [token type reference](#theme-token-types) lists every category.
3. The nearest group with a `$type`.
4. The token it references, for a value that is only a reference, a math expression or a list of those.

A token whose type can't be found is reported as missing a type, and its value is written as is. Component tokens (`component.*`) have no category, so they rely on `$type`, a group `$type` or their references. Set `$type` whenever the value alone is ambiguous: a raw value in a component token, a `$set`, or a reference to a composite token.

`$type` accepts the snake_case names (`box_shadow`) and also `boxShadow`. Value object keys are snake_case too; `colorSpace`, `offsetX`, `offsetY` and `timingFunction` are accepted and rewritten.

## References

`{path}` references another token by its path. A value that is only a reference takes the referenced token's value and type, and the CSS keeps the link as `var()`:

```json5
{
  background_color: {
    surface: { $value: '{color.neutral.0}' },
  },
}
```

A reference can also sit inside a longer string, such as a `$css` media query or a shorthand. There every reference has to point to a single plain value, not a composite one:

```json5
{
  $css: '@media (width >= {screen.width.md})',
}
```

References work inside composite values too:

```json5
{
  box_shadow: {
    raised: {
      $value: {
        offset_x: '0px',
        offset_y: '{size.2}',
        blur: '{size.8}',
        spread: '0px',
        color: '{box_shadow_color.mono.20}',
      },
    },
  },
}
```

A reference to a path that doesn't exist is reported as an alias not found, and the token is written with an empty value. Tokens that reference each other in a loop are reported as circular.

## Math

A value made of references and numbers joined by `+`, `-`, `*` or `/` with spaces around each operator, optionally in parentheses, is a math expression and becomes `calc()`:

```json5
{
  size: {
    sidebar: { $value: '{size.48} * 4' },
    gutter: { $value: '({space.md} + {space.sm}) / 2' },
  },
}
```

Its type comes from the references, so a math expression needs no `$type`.

## Conditions

A condition is an axis of options that changes values for the whole page: color scheme, contrast, reduced motion, viewport width. Declare each axis under `condition`, with the selector or at-rule of each option in `$css`:

```json5
{
  condition: {
    color_scheme: {
      $options: {
        light: { $value: 'light', $css: '[data-color-scheme="light"]' },
        dark: { $value: 'dark', $css: '[data-color-scheme="dark"]' },
      },
    },
    motion_pref: {
      $options: {
        reduced: {
          $value: 'reduced',
          $css: '@media (prefers-reduced-motion: reduce)',
        },
      },
    },
  },
}
```

`$css` can be a selector, `@media`, `@container` or `@supports`. Without `$css`, an option stands for the attribute `[data-<axis>="<option>"]`.

A token that changes under conditions lists its values in `$set`. The member without `$condition` is the base value. Every other member applies under its condition options:

```json5
{
  background_color: {
    surface: {
      $type: 'color',
      $set: [
        { $value: '{color.neutral.0}' },
        { $condition: { color_scheme: 'dark' }, $value: '{color.neutral.95}' },
        {
          $condition: { color_scheme: 'dark', contrast: 'increased' },
          $value: '{color.neutral.100}',
        },
      ],
    },
  },
}
```

A member with several conditions applies when all of them hold: selectors are combined (`:root[data-color-scheme="dark"][data-contrast="increased"]`), and media queries are joined with `and`. A member with more selector conditions gets a more specific selector, so it wins where both apply.

With `cssPlugin({ useLightDark: true })`, a color, gradient or asset token whose `$set` has a `light` and a `dark` member on the `color_scheme` axis, alike in every other condition and variant, is written as one `light-dark()` value. The axis needs exactly the options `light` and `dark`; pass an axis name instead of `true` to use another one.

## Component tokens

Component tokens live under `component.<name>`, with the name in snake_case. They become custom properties named after the component in PascalCase, declared on the component's class instead of `:root`: `component.my_card.padding` → `--vs-MyCard-padding` on `.vsc-MyCard`. The component's CSS reads them with `var()`.

```json5
{
  component: {
    my_card: {
      padding: { $value: '{space.md}' },
      background_color: {
        $type: 'color',
        $value: '{background_color.surface}',
      },
      radius: { $value: '{border_radius.md}' },
    },
  },
}
```

## Variants

A variant axis is an appearance option or a state of one component. Declare it under the component's `$variant`.

An axis with `$kind: 'theme'` is an appearance option, such as tone or size. The component renders it as a `data-v-<axis>` attribute, and the generated component variant types list its options. `$default` is the option a component gets when it isn't given one.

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
    },
  },
}
```

An axis with `$kind: 'state'` or `'property'` is a condition the component already reports through the browser or its component library: a state is one the end user's interaction changes, such as hover, and a property is one the code using the component sets, such as orientation. Both work the same way: each option's `$css` is appended to the component class. Any other `$kind` gets a warning.

```json5
{
  $variant: {
    hover: {
      $kind: 'state',
      $options: {
        true: { $value: 'true', $css: ':hover' },
      },
    },
  },
}
```

Members of a component token's `$set` apply under variant options with `$variant`, and under conditions with `$condition`:

```json5
{
  background_color: {
    $type: 'color',
    $set: [
      { $variant: { tone: 'mono' }, $value: '{background_color.mono.10}' },
      { $variant: { tone: 'accent' }, $value: '{background_color.accent.10}' },
      {
        $variant: { tone: 'accent', hover: true },
        $value: '{background_color.accent.20}',
      },
    ],
  },
}
```

That produces `.vsc-MyCard[data-v-tone="accent"]` and `.vsc-MyCard:hover[data-v-tone="accent"]` rules. A boolean option is written as `true` in `$variant`.

### Every option at once

`'*'` stands for every option of an axis. In the value, `[[axis]]` is replaced by each option's name, so one member covers the whole axis:

```json5
{
  text_color: {
    $type: 'color',
    $set: [
      {
        $variant: { tone: '*', appearance: 'bold' },
        $value: '{text_color.[[tone]].on_bold.90}',
      },
      {
        $variant: { tone: '*', appearance: 'outline' },
        $value: '{text_color.[[tone]].90}',
      },
    ],
  },
  font_size: {
    $variant: { size: '*' },
    $value: '{typography.control.[[size]].font_size.$root}',
  },
}
```

A single token with `$variant` is turned into a `$set` the same way. For a theme axis, `'*'` without `[[axis]]` in the value means "whichever option is set".

## Keyframes and animations

A `keyframes` token describes motion per property. A list of values is spread evenly; a list of `{ offset, value, easing }` stops places each one. `$params` declares values an animation can pass in, read with `{$params.name}`:

```json5
{
  keyframes: {
    spin: {
      $params: {
        turn: { $type: 'angle', $default: '360deg' },
      },
      $value: {
        rotate: ['0deg', '{$params.turn}'],
      },
    },
  },
  component: {
    spinner: {
      animation: {
        $type: 'animation',
        $value: {
          name: '{keyframes.spin}',
          duration: '{duration.1000}',
          timing_function: '{timing_function.linear}',
          params: { turn: '720deg' },
        },
      },
    },
  },
}
```

A `{$params.name}` can also sit inside a value, such as the amount of a filter function.

The `filter` and `backdrop_filter` tracks take a list of filter functions per stop, and every stop lists the same functions in the same order, so each argument tweens on its own; a stop that should look unfiltered uses neutral values (`blur` 0, `saturate` 1) rather than `none`. `blur`, `drop_shadow` and `backdrop_blur` are shorthand tracks for a single function: `blur` and `drop_shadow` together need the same stops, and none of them mixes with the list track that writes the same property.

A `transform` value is an object with up to four parts, `translate`, `rotate`, `scale` and `skew`, applied in that fixed order around the element's center: `{ translate: { y: '-2px' }, rotate: '-1deg' }`. In a `transform` track, a part one stop leaves out is neutral there (no offset, no turn, a scale of 1, no skew), so stops can name only what moves. The track combines with the `translate`, `rotate` and `scale` tracks rather than replacing them: CSS applies those three first, then `transform`.

The `clip_path` track takes a clip path shape per stop, written like a `clip_path` token's value or an alias to one, and every stop has the same kind of shape so it tweens: insets, circles or ellipses with length radii (not `closest_side` or `farthest_side`), polygons with as many points and the same fill rule, or paths with the same commands in order. A param can set a coordinate or radius, and stepped easing makes the shape jump between stops instead.

```json5
{
  keyframes: {
    reveal: {
      $value: {
        filter: [
          [
            { kind: 'blur', radius: '{blur.8}' },
            { kind: 'saturate', amount: 0.5 },
          ],
          [
            { kind: 'blur', radius: '0px' },
            { kind: 'saturate', amount: 1 },
          ],
        ],
      },
    },
  },
}
```

## Validation

Set `validate: true` in the config to check every token's value against its type during the build. Each mismatch is reported with the token's path, and the token is left out of the CSS:

```ts
export default defineConfig({
  sources: 'theme-tokens',
  plugins: [cssPlugin()],
  validate: true,
})
```

The build also reports, without `validate`, aliases that don't exist, circular references, tokens without a type, variant axes a `'*'` names that the component doesn't declare, and tokens defined twice in one source.

# Theme token types

Every token has one of these types. The [theme token format](#theme-token-format) page says how a token gets its type and how values reference each other. A string value is also accepted for most types and written to CSS as is, so prefer the structured shapes and references below.

## Types and categories

A token's first path segment is its category, which gives its type when `$type` is left out. A category not listed here gives no type.

| Type                    | Categories                                                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `angle`                 | —                                                                                                                                                          |
| `angle_percentage`      | —                                                                                                                                                          |
| `animation`             | `animation`                                                                                                                                                |
| `asset`                 | `asset`                                                                                                                                                    |
| `boolean`               | —                                                                                                                                                          |
| `border`                | `border`                                                                                                                                                   |
| `border_style`          | `border_style`                                                                                                                                             |
| `box_shadow`            | `box_shadow`                                                                                                                                               |
| `clip_path`             | `clip_path`                                                                                                                                                |
| `color`                 | `background_color`, `border_color`, `box_shadow_color`, `color`, `icon_color`, `outline_color`, `text_color`, `text_decoration_color`, `text_shadow_color` |
| `condition`             | `condition`                                                                                                                                                |
| `corner_shape`          | `corner_shape`                                                                                                                                             |
| `dimension`             | —                                                                                                                                                          |
| `drop_shadow`           | `drop_shadow`                                                                                                                                              |
| `filter`                | `backdrop_filter`, `filter`                                                                                                                                |
| `font_family`           | `font_family`                                                                                                                                              |
| `font_style`            | `font_style`                                                                                                                                               |
| `font_variant`          | `font_variant`                                                                                                                                             |
| `font_weight`           | `font_weight`                                                                                                                                              |
| `gradient`              | `gradient`                                                                                                                                                 |
| `keyframes`             | `keyframes`                                                                                                                                                |
| `length`                | `backdrop_blur`, `blur`, `border_width`, `breakpoint`, `container`, `outline_offset`, `outline_width`, `screen`                                            |
| `length_percentage`     | `border_radius`, `font_size`, `letter_spacing`, `size`, `space`, `spacing`, `text_decoration_thickness`, `text_underline_offset`                           |
| `line_height`           | `line_height`                                                                                                                                              |
| `number`                | `layer`, `z_index`                                                                                                                                         |
| `opacity`               | `opacity`                                                                                                                                                  |
| `outline_style`         | `outline_style`                                                                                                                                            |
| `percentage`            | —                                                                                                                                                          |
| `ratio`                 | `aspect_ratio`                                                                                                                                             |
| `string`                | —                                                                                                                                                          |
| `text_decoration_style` | `text_decoration_style`                                                                                                                                    |
| `text_shadow`           | `text_shadow`                                                                                                                                              |
| `text_transform`        | `text_transform`                                                                                                                                           |
| `time`                  | `delay`, `duration`                                                                                                                                        |
| `timing_function`       | `timing_function`                                                                                                                                          |
| `transform`             | `transform`                                                                                                                                                |
| `transition`            | `transition`                                                                                                                                               |
| `transition_property`   | `transition_property`                                                                                                                                      |
| `variant`               | `variant`                                                                                                                                                  |

## Keywords and units

| Name                      | Values                                                                                                                                                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Length units              | `cm`, `mm`, `Q`, `in`, `pc`, `pt`, `px`, `em`, `rem`                                                                                                                                                                                                                         |
| Angle units               | `deg`, `rad`, `grad`, `turn`                                                                                                                                                                                                                                                 |
| Time units                | `ms`, `s`                                                                                                                                                                                                                                                                    |
| Color spaces              | `srgb`, `srgb-linear`, `hsl`, `hwb`, `lab`, `lch`, `oklab`, `oklch`, `display-p3`, `display-p3-linear`, `a98-rgb`, `prophoto-rgb`, `rec2020`, `xyz-d65`, `xyz-d50`                                                                                                           |
| Rectangular color spaces  | `srgb`, `srgb-linear`, `lab`, `oklab`, `display-p3`, `display-p3-linear`, `a98-rgb`, `prophoto-rgb`, `rec2020`, `xyz-d65`, `xyz-d50`                                                                                                                                         |
| Polar color spaces        | `hsl`, `hwb`, `lch`, `oklch`                                                                                                                                                                                                                                                 |
| Hue interpolation methods | `shorter`, `longer`, `increasing`, `decreasing`                                                                                                                                                                                                                              |
| System colors             | `AccentColor`, `AccentColorText`, `ActiveText`, `ButtonBorder`, `ButtonFace`, `ButtonText`, `Canvas`, `CanvasText`, `Field`, `FieldText`, `GrayText`, `Highlight`, `HighlightText`, `LinkText`, `Mark`, `MarkText`, `SelectedItem`, `SelectedItemText`, `VisitedText`        |
| Font styles               | `normal`, `italic`                                                                                                                                                                                                                                                           |
| Font weights              | `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`, `thin`, `hairline`, `extralight`, `ultralight`, `light`, `normal`, `regular`, `book`, `medium`, `semibold`, `demibold`, `bold`, `extrabold`, `ultrabold`, `black`, `heavy`, `extrablack`, `ultrablack` |
| Border styles             | `dashed`, `dotted`, `double`, `groove`, `hidden`, `inset`, `none`, `outset`, `ridge`, `solid`                                                                                                                                                                                |
| Outline styles            | `dashed`, `dotted`, `double`, `groove`, `inset`, `none`, `outset`, `ridge`, `solid`                                                                                                                                                                                          |
| Text decoration styles    | `dashed`, `dotted`, `double`, `solid`, `wavy`                                                                                                                                                                                                                                |
| Corner shapes             | `round`, `scoop`, `bevel`, `notch`, `square`, `squircle`                                                                                                                                                                                                                     |
| Text transforms           | `none`, `capitalize`, `lowercase`, `uppercase`                                                                                                                                                                                                                               |
| Filter amount functions   | `brightness`, `contrast`, `grayscale`, `invert`, `opacity`, `saturate`, `sepia`                                                                                                                                                                                              |
| Clip path fill rules      | `nonzero`, `evenodd`                                                                                                                                                                                                                                                         |
| Clip path radius keywords | `closest_side`, `farthest_side`                                                                                                                                                                                                                                              |
| Clip path arc sweeps      | `cw`, `ccw`                                                                                                                                                                                                                                                                  |
| Clip path arc sizes       | `small`, `large`                                                                                                                                                                                                                                                             |
| Step jumps                | `start`, `end`, `none`, `both`                                                                                                                                                                                                                                               |

## Motion properties

The properties a `keyframes` token animates, and the type of each track value.

| Property           | Type                | Value                   |
| ------------------ | ------------------- | ----------------------- |
| `backdrop_blur`    | `length`            | —                       |
| `backdrop_filter`  | `filter`            | —                       |
| `background_color` | `color`             | —                       |
| `blur`             | `length`            | —                       |
| `border_color`     | `color`             | —                       |
| `border_radius`    | `length_percentage` | —                       |
| `box_shadow`       | `box_shadow`        | —                       |
| `clip_path`        | `clip_path`         | —                       |
| `color`            | `color`             | —                       |
| `drop_shadow`      | `drop_shadow`       | —                       |
| `fill`             | `color`             | —                       |
| `filter`           | `filter`            | —                       |
| `height`           | `length_percentage` | —                       |
| `opacity`          | `opacity`           | —                       |
| `path_trim`        | `number`            | a pair of values        |
| `rotate`           | `angle`             | —                       |
| `scale`            | `number`            | one value or a pair     |
| `stroke`           | `color`             | —                       |
| `stroke_width`     | `length`            | —                       |
| `text_shadow`      | `text_shadow`       | —                       |
| `transform`        | `transform`         | —                       |
| `translate`        | `length_percentage` | a pair of values        |
| `visibility`       | `boolean`           | switches without easing |
| `width`            | `length_percentage` | —                       |

## Value shapes

The `value` of each type below is what `$value` accepts. `AliasValue` is a reference, `{path}`. Object keys are snake_case.

```ts
export type AliasValue = `{${string}}`

type NoneKeyword = 'none'

type ColorComponent = number | NoneKeyword

export type ColorSpace = (typeof COLOR_SPACES)[number]

export type RectangularColorSpace = (typeof RECTANGULAR_COLOR_SPACES)[number]

export type PolarColorSpace = (typeof POLAR_COLOR_SPACES)[number]

export type HueInterpolationMethod = (typeof HUE_INTERPOLATION_METHODS)[number]

export type ColorObjectValue = {
  color_space: ColorSpace
  components: [ColorComponent, ColorComponent, ColorComponent]
  alpha?: number
  hex?: string
}

type SingleColorValue = ColorObjectValue | AliasValue | (string & {})

type ColorValue = SingleColorValue | Array<SingleColorValue>

type AngleUnit = (typeof ANGLE_UNITS)[number]

type AngleValue =
  | `${number}${AngleUnit}`
  | { value: number; unit: AngleUnit }
  | AliasValue
  | (string & {})

type AnglePercentageValue =
  | `${number}${AngleUnit}`
  | `${string}%`
  | { value: number; unit: AngleUnit }
  | AliasValue
  | (string & {})

type DimensionUnit = (typeof DIMENSION_UNITS)[number]

type SingleDimensionValue =
  | `${number}${DimensionUnit}`
  | { value: number; unit: DimensionUnit }
  | AliasValue
  | (string & {})

type DimensionValue = SingleDimensionValue | Array<SingleDimensionValue>

type LengthUnit = (typeof LENGTH_UNITS)[number]

type SingleLengthValue =
  | `${number}${LengthUnit}`
  | { value: number; unit: LengthUnit }
  | AliasValue
  | (string & {})

type LengthValue = SingleLengthValue | Array<SingleLengthValue>

type SingleLengthPercentageValue =
  | `${number}${LengthUnit}`
  | `${string}%`
  | { value: number; unit: LengthUnit }
  | AliasValue
  | (string & {})

type LengthPercentageValue =
  | SingleLengthPercentageValue
  | Array<SingleLengthPercentageValue>

type TimeUnit = (typeof TIME_UNITS)[number]

type TimeValue =
  | `${number}${TimeUnit}`
  | { value: number; unit: TimeUnit }
  | AliasValue
  | (string & {})

type NumberValue = number | `${number}` | AliasValue | (string & {})

type OpacityValue = number | `${number}%` | AliasValue | (string & {})

type BooleanValue = boolean | AliasValue

type PercentageValue = `${number}%` | number | AliasValue | (string & {})

type SingleBorderStyleValue = (typeof BORDER_STYLES)[number] | AliasValue

type BorderStyleValue = SingleBorderStyleValue | Array<SingleBorderStyleValue>

type TransitionPropertyValue =
  | Array<MotionProperty | (string & {})>
  | AliasValue
  | (string & {})

// an easing curve; a spring curve fits the duration it is given
type CurveTimingFunctionValue =
  | {
      kind: 'cubic-bezier'
      points: [number, number, number, number]
    }
  | {
      kind: 'linear'
      params: Array<
        number | `${number} ${number}%` | `${number} ${number}% ${number}%`
      >
    }

type SpringTimingFunctionValue = {
  kind: 'spring'
  // from -0.95, slow with no overshoot, through 0, no overshoot, to 0.95, the
  // bounciest
  bounce: NumberValue
}

type StepsTimingFunctionValue = {
  kind: 'steps'
  count: number
  jump?: (typeof STEP_JUMPS)[number]
}

type TimingFunctionValue =
  | CurveTimingFunctionValue
  | SpringTimingFunctionValue
  | StepsTimingFunctionValue
  | AliasValue
  | (string & {})

type MotionTimingValue = {
  duration: TimeValue
  timing_function: TimingFunctionValue
}

type SingleTransitionValue =
  | (MotionTimingValue & {
      property?: TransitionPropertyValue
      delay?: TimeValue
    })
  | AliasValue
  | (string & {})

type TransitionValue =
  | SingleTransitionValue
  | Array<SingleTransitionValue>
  | AliasValue
  | (string & {})

type SingleAnimationValue =
  | (MotionTimingValue & {
      name?: AliasValue | (string & {})
      params?: Record<string, unknown>
      delay?: TimeValue
    })
  | AliasValue
  | (string & {})

type AnimationValue =
  | SingleAnimationValue
  | Array<SingleAnimationValue>
  | AliasValue
  | (string & {})

type SingleBoxShadowValue =
  | {
      inset?: boolean
      offset_x: SingleLengthValue
      offset_y: SingleLengthValue
      blur: SingleLengthValue
      spread: SingleLengthValue
      color: SingleColorValue
    }
  | AliasValue
  | (string & {})

type BoxShadowValue = SingleBoxShadowValue | Array<SingleBoxShadowValue>

type SingleDropShadowValue =
  | {
      offset_x: SingleLengthValue
      offset_y: SingleLengthValue
      blur: SingleLengthValue
      color: SingleColorValue
    }
  | AliasValue
  | (string & {})

type DropShadowValue = SingleDropShadowValue | Array<SingleDropShadowValue>

type TextShadowValue =
  | {
      offset_x: SingleLengthValue
      offset_y: SingleLengthValue
      blur: SingleLengthValue
      color: SingleColorValue
    }
  | AliasValue
  | (string & {})

// theme tokens

export type AngleBaseThemeToken = { type: 'angle'; value: AngleValue }

export type AnglePercentageBaseThemeToken = {
  type: 'angle_percentage'
  value: AnglePercentageValue
}

export type AnimationBaseThemeToken = {
  type: 'animation'
  value: AnimationValue
}

export type AssetBaseThemeToken = { type: 'asset'; value: string }

export type BooleanBaseThemeToken = {
  type: 'boolean'
  value: BooleanValue
}

export type BorderBaseThemeToken = {
  type: 'border'
  value:
    | {
        color: SingleColorValue
        width: SingleLengthValue
        style: SingleBorderStyleValue
      }
    | AliasValue
    | (string & {})
}

export type BorderStyleBaseThemeToken = {
  type: 'border_style'
  value: BorderStyleValue
}

export type BoxShadowBaseThemeToken = {
  type: 'box_shadow'
  value: BoxShadowValue
}

// A clip path is resolved at layout from the element's own size, so every
// coordinate is a length, a percentage of the size, or a percentage plus a
// fixed offset (CSS calc(100% - 12px)), never a full CSS expression. The
// reference box is always the border box.
type ClipPathCoordinate =
  | SingleLengthPercentageValue
  | { percentage: `${string}%` | AliasValue; offset: SingleLengthValue }

type ClipPathPoint = [ClipPathCoordinate, ClipPathCoordinate]

type ClipPathFillRule = (typeof CLIP_PATH_FILL_RULES)[number]

type ClipPathRadius =
  | SingleLengthPercentageValue
  | (typeof CLIP_PATH_RADIUS_KEYWORDS)[number]

export type ClipPathCommand =
  | { command: 'move'; to: ClipPathPoint }
  | { command: 'line'; to: ClipPathPoint }
  // one control point makes a quadratic curve, two a cubic one
  | {
      command: 'curve'
      to: ClipPathPoint
      control: ClipPathPoint | [ClipPathPoint, ClipPathPoint]
    }
  | {
      command: 'arc'
      to: ClipPathPoint
      radius:
        | SingleLengthPercentageValue
        | [SingleLengthPercentageValue, SingleLengthPercentageValue]
      sweep?: (typeof CLIP_PATH_ARC_SWEEPS)[number]
      size?: (typeof CLIP_PATH_ARC_SIZES)[number]
      rotate?: AngleValue
    }
  | { command: 'close' }

export type ClipPathObjectValue =
  // 1-4 insets from the edges, as in CSS margin, with optional corner radii
  | {
      kind: 'inset'
      inset: LengthPercentageValue
      radius?: LengthPercentageValue
    }
  | { kind: 'circle'; radius?: ClipPathRadius; center?: ClipPathPoint }
  | {
      kind: 'ellipse'
      radius?: [ClipPathRadius, ClipPathRadius]
      center?: ClipPathPoint
    }
  | {
      kind: 'polygon'
      points: Array<ClipPathPoint>
      fill_rule?: ClipPathFillRule
    }
  | {
      kind: 'path'
      from: ClipPathPoint
      commands: Array<ClipPathCommand>
      fill_rule?: ClipPathFillRule
    }

// a raw CSS string is a web-only escape hatch
type ClipPathValue = 'none' | ClipPathObjectValue | AliasValue | (string & {})

export type ClipPathBaseThemeToken = {
  type: 'clip_path'
  value: ClipPathValue
}

export type ColorBaseThemeToken = { type: 'color'; value: ColorValue }

export type ConditionBaseThemeToken = { type: 'condition'; value: string }

export type CornerShapeBaseThemeToken = {
  type: 'corner_shape'
  value: keyof typeof CORNER_SHAPE_MAP | number | AliasValue
}

export type DimensionBaseThemeToken = {
  type: 'dimension'
  value: DimensionValue
}

export type DropShadowBaseThemeToken = {
  type: 'drop_shadow'
  value: DropShadowValue
}

// A filter function keeps CSS's meaning on every platform: an amount scales
// (1 = 100% = unchanged, as CSS multiplies), a blur radius is the standard
// deviation. Functions apply in order, each to the previous one's output.
export type FilterFunction =
  | { kind: 'blur'; radius: SingleLengthValue }
  | {
      kind: (typeof FILTER_AMOUNT_FUNCTIONS)[number]
      amount: number | `${string}%` | AliasValue
    }
  | { kind: 'hue_rotate'; angle: AngleValue }
  | { kind: 'drop_shadow'; shadow: SingleDropShadowValue }

// an alias in a list pulls in another filter token's functions; a raw CSS
// string, such as url() to an SVG filter, is a web-only escape hatch
type FilterValue =
  | 'none'
  | FilterFunction
  | Array<FilterFunction | AliasValue>
  | AliasValue
  | (string & {})

export type FilterBaseThemeToken = { type: 'filter'; value: FilterValue }

export type FontFamilyBaseThemeToken = {
  type: 'font_family'
  value: Array<AliasValue | (string & {})> | AliasValue | (string & {})
}

export type FontStyleBaseThemeToken = {
  type: 'font_style'
  value: (typeof FONT_STYLES)[number] | AliasValue
}

export type FontVariantBaseThemeToken = { type: 'font_variant'; value: string }

export type FontWeightBaseThemeToken = {
  type: 'font_weight'
  value: keyof typeof FONT_WEIGHT_MAP | number | AliasValue
}

// a stop's easing runs to the next stop; a spring's whole settled curve fits
// between the two, its overshoot held at the stop colors
type GradientStop = {
  color: SingleColorValue
  position: `${number}%` | AliasValue
  easing?: TimingFunctionValue
}

type GradientInterpolation =
  | {
      color_space: RectangularColorSpace
    }
  | {
      color_space: PolarColorSpace
      hue: HueInterpolationMethod
    }

type GradientStopValue = Array<GradientStop> | AliasValue | (string & {})

type StopsGradientValue = {
  stops: GradientStopValue
  interpolation?: GradientInterpolation
}

type LengthPercentageOrPair =
  | SingleLengthPercentageValue
  | [SingleLengthPercentageValue, SingleLengthPercentageValue]

export type LinearGradientValue = {
  kind: 'linear'
  stops: GradientStopValue
  angle?: AngleValue
  repeating?: boolean
  interpolation?: GradientInterpolation
}

export type RadialGradientValue = {
  kind: 'radial'
  stops: GradientStopValue
  center?: LengthPercentageOrPair
  radius?: LengthPercentageOrPair
  repeating?: boolean
  interpolation?: GradientInterpolation
}

export type ConicGradientValue = {
  kind: 'conic'
  stops: GradientStopValue
  center?: LengthPercentageOrPair
  angle?: AngleValue
  repeating?: boolean
  interpolation?: GradientInterpolation
}

export type GradientObjectValue =
  | StopsGradientValue
  | LinearGradientValue
  | RadialGradientValue
  | ConicGradientValue

type SingleGradientValue = GradientObjectValue | AliasValue | (string & {})

type GradientValue = SingleGradientValue | Array<SingleGradientValue>

export type GradientBaseThemeToken = { type: 'gradient'; value: GradientValue }

type Pair<V> = [V, V]

type ParamReference = `{$params.${string}}`

type TransformScaleValue = number | `${string}%` | AliasValue

// A transform keeps CSS's meaning on every platform: y points down, a
// positive angle turns clockwise, a translate percentage is of the element's
// own size. Its parts apply in one fixed order around the element's center:
// translate, rotate, scale, skew (Android imposes the first three in that
// order). A part left out is neutral. At least one part is set.
export type TransformObjectValue = {
  translate?: {
    x?: SingleLengthPercentageValue
    y?: SingleLengthPercentageValue
  }
  rotate?: AngleValue
  // a number scales both axes
  scale?:
    | TransformScaleValue
    | { x?: TransformScaleValue; y?: TransformScaleValue }
  skew?: { x?: AngleValue; y?: AngleValue }
}

// a raw CSS string, for another order, a matrix() or a 3D function, is a
// web-only escape hatch
type TransformValue = 'none' | TransformObjectValue | AliasValue | (string & {})

// a transform keyframe: an object only, no none or raw CSS, which can't tween
// part by part; a part a stop leaves out is neutral there
type TransformTrackValue = TransformObjectValue | AliasValue

// a clip path keyframe: a shape only, no none or raw CSS, which can't tween
type ClipPathTrackValue = ClipPathObjectValue | AliasValue

// a filter keyframe: functions only, no none or raw CSS, which can't tween
type FilterTrackValue =
  | FilterFunction
  | Array<FilterFunction | AliasValue>
  | AliasValue

type MotionPropertyValues = {
  backdrop_blur: SingleLengthValue
  backdrop_filter: FilterTrackValue
  background_color: SingleColorValue
  blur: SingleLengthValue
  border_color: SingleColorValue
  border_radius: SingleLengthPercentageValue
  box_shadow: BoxShadowValue
  clip_path: ClipPathTrackValue
  color: SingleColorValue
  drop_shadow: DropShadowValue
  fill: SingleColorValue
  filter: FilterTrackValue
  height: SingleLengthPercentageValue
  opacity: OpacityValue
  path_trim: Pair<NumberValue>
  rotate: AngleValue
  scale: NumberValue | Pair<NumberValue>
  stroke: SingleColorValue
  stroke_width: SingleLengthValue
  text_shadow: TextShadowValue
  transform: TransformTrackValue
  translate: Pair<SingleLengthPercentageValue>
  visibility: BooleanValue
  width: SingleLengthPercentageValue
}

type KeyframeStop<V> = {
  offset: number // 0 to 1
  value: V | ParamReference
  easing?: TimingFunctionValue | ParamReference
}

type KeyframeTrack<V> = Array<KeyframeStop<V>> | Array<V | ParamReference>

type KeyframeTracks = {
  [P in MotionProperty]?: KeyframeTrack<MotionPropertyValues[P]>
}

type KeyframesValue = KeyframeTracks | AliasValue

type KeyframesParam = {
  type: TokenType
  default?: unknown
  description?: string
}

export type KeyframesBaseThemeToken = {
  type: 'keyframes'
  value: KeyframesValue
  params?: Record<string, KeyframesParam>
}

export type LengthBaseThemeToken = {
  type: 'length'
  value: LengthValue
}

export type LengthPercentageBaseThemeToken = {
  type: 'length_percentage'
  value: LengthPercentageValue
}

export type LineHeightBaseThemeToken = {
  type: 'line_height'
  value: number | SingleLengthPercentageValue | AliasValue | (string & {})
}

export type NumberBaseThemeToken = {
  type: 'number'
  value: NumberValue
}

export type OpacityBaseThemeToken = {
  type: 'opacity'
  value: OpacityValue
}

export type OutlineStyleBaseThemeToken = {
  type: 'outline_style'
  value: (typeof OUTLINE_STYLES)[number] | AliasValue
}

export type PercentageBaseThemeToken = {
  type: 'percentage'
  value: PercentageValue
}

export type RatioBaseThemeToken = {
  type: 'ratio'
  value: number | `${number} / ${number}` | `${number}:${number}` | AliasValue
}

export type StringBaseThemeToken = { type: 'string'; value: string }

export type TextDecorationStyleBaseThemeToken = {
  type: 'text_decoration_style'
  value: (typeof TEXT_DECORATION_STYLES)[number] | AliasValue
}

export type TextShadowBaseThemeToken = {
  type: 'text_shadow'
  value: TextShadowValue
}

export type TextTransformBaseThemeToken = {
  type: 'text_transform'
  value: (typeof TEXT_TRANSFORMS)[number] | AliasValue
}

export type TimeBaseThemeToken = { type: 'time'; value: TimeValue }

export type TimingFunctionBaseThemeToken = {
  type: 'timing_function'
  value: TimingFunctionValue
}

export type TransformBaseThemeToken = {
  type: 'transform'
  value: TransformValue
}

export type TransitionBaseThemeToken = {
  type: 'transition'
  value: TransitionValue
}

export type TransitionPropertyBaseThemeToken = {
  type: 'transition_property'
  value: TransitionPropertyValue
}

export type VariantBaseThemeToken = { type: 'variant'; value: string }
```
