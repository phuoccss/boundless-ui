# @visualsonata/boundless-ui

Themeless components: components with structure and behavior but no look of their own. A Visual Sonata theme supplies every color, size, font and motion value.

> Early development (0.0.x). Components and their contract can change between versions.

## Use

You don't import components from this package. `vsui` (from `@visualsonata/cli`) copies them into your project together with a theme, and the copies are yours to change:

```bash
pnpm add -D @visualsonata/cli
pnpm exec vsui init
```

The only import is `@visualsonata/boundless-ui/icon`, which lists the icon names the components use.

## What's inside

- `react-aria-components/`: about 60 wrappers around [React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html), from accordion and button to table, tree and virtualizer. Each folder holds the component and its structure-only CSS.
- `common/`: components that use no component library, such as icon, text and badge. `vsui` copies them next to the wrappers, into the same folder.
- `shared/`: icon names, sprite sheet helpers, the component variant types and a mock for appearance modes.

## The contract

Every component follows the same rules, so a theme can style it without knowing its code:

- The root element has the class `vsc-<Name>`, such as `vsc-Button`.
- The CSS reads every visual value from `var(--vs-<Name>-…)` custom properties and writes only structure (display, flex, grid, overflow) literally.
- Appearance choices are variant axes, rendered as `data-v-<axis>="<option>"` attributes.
- The component writes no CSS for interaction states like hover, focus or disabled. The theme styles them.

The [`themeless-component`](../../skills/themeless-component/SKILL.md) skill explains the contract in full and shows how to write a component that follows it, in any framework.

## Development

This package is source only; there is no build step.

## License

MIT
