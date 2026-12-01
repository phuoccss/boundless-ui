import { clsx } from 'clsx/lite'
import * as React from 'react'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Text } from 'visualsonata:ui/text/text.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type BadgeProps = ThemeVariants<'Badge'> &
  React.ComponentProps<'span'> & {
    children?: React.ReactNode
    className?: string
    isVisible?: boolean
    numeric?: boolean
    iconBefore?: React.ReactElement<IconProps>
    iconAfter?: React.ReactElement<IconProps>
  } & (
    | ({
        role: 'status'
      } & WithAriaLabelling)
    | {
        role?: never
      }
  )

export function Badge(props: BadgeProps) {
  const {
    children,
    className,
    isVisible = true,
    numeric,
    iconBefore,
    iconAfter,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Badge')

  return (
    <span
      className={clsx('vsc-Badge', className)}
      {...otherProps}
      {...variantDomProps}
      aria-hidden={!isVisible || undefined}
    >
      {iconBefore &&
        React.cloneElement(iconBefore, { 'data-slot': 'icon-before' })}

      {children && (
        <Text
          className='vsc-BadgeLabel'
          numeric={numeric ? 'tabular-nums' : undefined}
        >
          {children}
        </Text>
      )}

      {iconAfter &&
        React.cloneElement(iconAfter, { 'data-slot': 'icon-after' })}
    </span>
  )
}

export type DotBadgeProps = OmitStrict<
  BadgeProps,
  'children' | 'numeric' | 'iconBefore' | 'iconAfter'
> & {
  pinging?: boolean
  withRim?: boolean | React.CSSProperties['color']
}

export function DotBadge(props: DotBadgeProps) {
  const { className, style, pinging, withRim, ...otherProps } = props

  return (
    <Badge
      className={clsx('vsc-DotBadge', className)}
      {...otherProps}
      data-pinging={pinging || undefined}
      data-with-rim={!!withRim || undefined}
      style={{
        ...style,
        '--ovr-DotBadge-rim-color':
          typeof withRim === 'string' ? withRim : undefined,
      }}
    />
  )
}

export type BadgeBoxProps = React.ComponentProps<'div'> & {
  placement?: 'top' | 'bottom'
  offset?: number
}

export function BadgeBox({
  className,
  style,
  placement = 'top',
  offset = 0,
  ...otherProps
}: BadgeBoxProps) {
  return (
    <div
      className={clsx('vsc-BadgeBox', className)}
      style={{ ...style, '--ovr-BadgeBox-offset': offset }}
      {...otherProps}
      data-placement={placement || undefined}
    />
  )
}
