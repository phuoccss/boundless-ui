import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorSwatch from 'react-aria-components/ColorSwatch'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorSwatchProps = OmitStrict<
  React.ComponentProps<typeof AriaColorSwatch.ColorSwatch>,
  'className' | 'style'
> &
  // &   ThemeVariants<'ColorSwatch'>
  {
    className?: string
    style?: React.CSSProperties
  }

export function ColorSwatch(props: ColorSwatchProps) {
  const { className, style, color, ...otherProps } = props

  // const variantDomProps = getVariantProps(
  //   props,
  //   'ColorSwatch'
  // )

  return (
    <AriaColorSwatch.ColorSwatch
      className={clsx('vsc-ColorSwatch', className)}
      style={{
        ...style,
        '--ovr-ColorSwatch-color': `${color}`,
      }}
      {...otherProps}
      // {...variantDomProps}
    />
  )
}
