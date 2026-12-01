import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorThumb from 'react-aria-components/ColorThumb'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorThumbProps = OmitStrict<
  AriaColorThumb.ColorThumbProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorThumb({ className, ...otherProps }: ColorThumbProps) {
  return (
    <AriaColorThumb.ColorThumb
      className={clsx('vsc-ColorThumb focus-indicator', className)}
      {...otherProps}
    />
  )
}
