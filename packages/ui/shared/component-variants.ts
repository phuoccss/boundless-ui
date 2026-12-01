// Stand-in for a theme's generated `assets-generated/component-variants.ts`, so
// the themeless components type-check without a theme. A theme with no
// variants produces the same exports, so this file never needs regenerating.
export interface ComponentVariants {}

export const ComponentVariantEntries = {} as const
