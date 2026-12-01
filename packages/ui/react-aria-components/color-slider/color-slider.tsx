import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaColorSlider from 'react-aria-components/ColorSlider'
import * as AriaSlider from 'react-aria-components/Slider'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ColorSliderProps = OmitStrict<
  AriaColorSlider.ColorSliderProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorSlider({ className, ...otherProps }: ColorSliderProps) {
  return (
    <AriaColorSlider.ColorSlider
      className={clsx('vsc-ColorSlider', className)}
      {...otherProps}
    />
  )
}

export type ColorSliderOutputProps = OmitStrict<
  AriaSlider.SliderOutputProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorSliderOutput({
  className,
  ...otherProps
}: ColorSliderOutputProps) {
  return (
    <AriaSlider.SliderOutput
      className={clsx('vsc-ColorSliderOutput', className)}
      {...otherProps}
    />
  )
}

export type ColorSliderTrackProps = OmitStrict<
  AriaSlider.SliderTrackProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ColorSliderTrack({
  className,
  ...otherProps
}: ColorSliderTrackProps) {
  return (
    <AriaSlider.SliderTrack
      className={clsx('vsc-ColorSliderTrack', className)}
      {...otherProps}
    />
  )
}
