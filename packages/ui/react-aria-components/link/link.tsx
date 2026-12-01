import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaLink from 'react-aria-components/Link'
import {
  type OmitStrict,
  type ThemeVariants,
  getStatusProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type UnstyledLinkProps = OmitStrict<
  React.ComponentProps<typeof AriaLink.Link>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function UnstyledLink(props: UnstyledLinkProps) {
  const { className, ...otherProps } = props

  const statusProps = getStatusProps(props)

  return (
    <AriaLink.Link
      className={clsx('vsc-UnstyledLink focus-indicator', className)}
      {...otherProps}
      {...statusProps}
    />
  )
}

export type LinkProps = OmitStrict<
  React.ComponentProps<typeof AriaLink.Link>,
  'className' | 'style'
> &
  ThemeVariants<'Link'> & {
    className?: string
    style?: React.CSSProperties
    variant?: 'current' | 'accent'
    withAnchor?: boolean
  }

export function Link(props: LinkProps) {
  const { className, variant, withAnchor, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'Link')

  return (
    <AriaLink.Link
      className={clsx('vsc-Link focus-indicator', className)}
      {...otherProps}
      {...variantDomProps}
      data-variant={variant}
      data-with-anchor={withAnchor || undefined}
    />
  )
}
