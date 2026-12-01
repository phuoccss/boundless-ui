import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorField from 'react-aria-components/ColorField'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorFieldProps = OmitStrict<
  AriaColorField.ColorFieldProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorField({ className, ...otherProps }: ColorFieldProps) {
  return (
    <AriaColorField.ColorField
      className={clsx('vsc-ColorField', className)}
      {...otherProps}
    />
  )
}
