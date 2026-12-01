import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorWheel from 'react-aria-components/ColorWheel'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorWheelProps = OmitStrict<
  AriaColorWheel.ColorWheelProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorWheel({ className, ...otherProps }: ColorWheelProps) {
  return (
    <AriaColorWheel.ColorWheel
      className={clsx('vsc-ColorWheel', className)}
      {...otherProps}
    />
  )
}

export type ColorWheelTrackProps = OmitStrict<
  AriaColorWheel.ColorWheelTrackProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorWheelTrack({
  className,
  ...otherProps
}: ColorWheelTrackProps) {
  return (
    <AriaColorWheel.ColorWheelTrack
      className={clsx('vsc-ColorWheelTrack', className)}
      {...otherProps}
    />
  )
}
