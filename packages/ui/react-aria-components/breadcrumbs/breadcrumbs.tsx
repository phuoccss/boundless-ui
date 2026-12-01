import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaBreadcrumbs from 'react-aria-components/Breadcrumbs'
import * as AriaLink from 'react-aria-components/Link'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  Menu,
  MenuItem,
  type MenuItemProps,
  MenuPopoverContent,
  MenuTrigger,
} from 'visualsonata:ui/menu/menu.tsx'
import {
  type OmitStrict,
  type WithAriaLabelling,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type BreadcrumbsProps = OmitStrict<
  React.ComponentProps<typeof AriaBreadcrumbs.Breadcrumbs<never>>,
  'className' | 'style' | 'items'
> & {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  separator?: string | React.ReactElement<IconProps>
}

export function Breadcrumbs(props: BreadcrumbsProps) {
  const { children, className, separator = '/', ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'Breadcrumbs')

  const childrenCount = React.Children.count(children)

  return (
    <AriaBreadcrumbs.Breadcrumbs
      className={clsx('vsc-Breadcrumbs', className)}
      {...otherProps}
      {...variantDomProps}
    >
      {React.Children.map(children, (child, i) => {
        return (
          <AriaBreadcrumbs.Breadcrumb>
            {child}

            {i < childrenCount - 1 && <span aria-hidden>{separator}</span>}
          </AriaBreadcrumbs.Breadcrumb>
        )
      })}
    </AriaBreadcrumbs.Breadcrumbs>
  )
}

export type BreadcrumbProps = React.ComponentProps<'div'> & {
  icon?: React.ReactElement<IconProps>
} & (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  )

export function Breadcrumb({
  className,
  style,
  label,
  icon,
  ...otherProps
}: BreadcrumbProps) {
  return (
    <div
      className={clsx('vsc-Breadcrumb', className)}
      style={style}
      {...otherProps}
    >
      {icon}

      {label}
    </div>
  )
}

export type BreadcrumbLinkProps = OmitStrict<
  React.ComponentProps<typeof AriaLink.Link>,
  'children' | 'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
  icon?: React.ReactElement<IconProps>
} & (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  )

export function BreadcrumbLink({
  className,
  label,
  icon,
  ...otherProps
}: BreadcrumbLinkProps) {
  return (
    <AriaLink.Link
      className={clsx(
        'vsc-Breadcrumb vsc-BreadcrumbLink focus-indicator',
        className
      )}
      {...otherProps}
    >
      {icon}

      {label}
    </AriaLink.Link>
  )
}

export type BreadcrumbMenuProps = {
  children: React.ReactNode
  icon?: React.ReactElement<IconProps>
} & (
  | {
      label: string
    }
  | ({
      label?: never
    } & WithAriaLabelling)
)

export function BreadcrumbMenu({
  children,
  label,
  icon,
  ...otherProps
}: BreadcrumbMenuProps) {
  return (
    <MenuTrigger>
      <BreadcrumbLink
        icon={icon}
        label={label!}
        {...otherProps}
      />

      <MenuPopoverContent placement='bottom'>
        <Menu>{children}</Menu>
      </MenuPopoverContent>
    </MenuTrigger>
  )
}

export type BreadcrumbMenuItemProps = OmitStrict<
  MenuItemProps,
  | 'children'
  | 'isSoftDisabled'
  | 'description'
  | 'contentBefore'
  | 'iconBefore'
  | 'contentAfter'
  | 'keyboardShortcut'
> & {
  label: string
  icon?: React.ReactElement<IconProps>
}

export function BreadcrumbMenuItem({
  label,
  icon,
  ...otherProps
}: BreadcrumbMenuItemProps) {
  return (
    <MenuItem
      iconBefore={icon}
      {...otherProps}
    >
      {label}
    </MenuItem>
  )
}
