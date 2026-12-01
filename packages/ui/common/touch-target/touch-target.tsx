import { clsx } from 'clsx/lite'
import * as React from 'react'
import {
  type OmitStrict,
  type ThemeVariants,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type TouchTargetProps = ThemeVariants<'TouchTarget'> &
  OmitStrict<React.ComponentPropsWithoutRef<'span'>, 'children'> & {
    size?: 'sm' | 'md' | 'lg'
  }

export function TouchTarget(props: TouchTargetProps) {
  const { size = 'md', className, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'TouchTarget')

  return (
    <span
      aria-hidden
      className={clsx('vsc-TouchTarget', className)}
      data-size={size}
      {...otherProps}
      {...variantDomProps}
    />
  )
}
