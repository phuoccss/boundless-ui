import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorSwatchPicker from 'react-aria-components/ColorSwatchPicker'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorSwatchPickerProps = OmitStrict<
  AriaColorSwatchPicker.ColorSwatchPickerProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorSwatchPicker({
  className,
  ...otherProps
}: ColorSwatchPickerProps) {
  return (
    <AriaColorSwatchPicker.ColorSwatchPicker
      className={clsx('vsc-ColorSwatchPicker focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type ColorSwatchPickerItemProps = OmitStrict<
  AriaColorSwatchPicker.ColorSwatchPickerItemProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorSwatchPickerItem({
  className,
  ...otherProps
}: ColorSwatchPickerItemProps) {
  return (
    <AriaColorSwatchPicker.ColorSwatchPickerItem
      className={clsx('vsc-ColorSwatchPickerItem focus-indicator', className)}
      {...otherProps}
    />
  )
}
