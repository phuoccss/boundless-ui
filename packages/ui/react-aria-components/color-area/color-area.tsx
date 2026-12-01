import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorArea from 'react-aria-components/ColorArea'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorAreaProps = OmitStrict<
  AriaColorArea.ColorAreaProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorArea({ className, ...otherProps }: ColorAreaProps) {
  return (
    <AriaColorArea.ColorArea
      className={clsx('vsc-ColorArea', className)}
      {...otherProps}
    />
  )
}
