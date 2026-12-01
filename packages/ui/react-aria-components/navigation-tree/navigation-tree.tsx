import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaNavigationTree from 'react-aria-components/NavigationTree'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type NavigationTreeProps<T extends object> = OmitStrict<
  AriaNavigationTree.NavigationTreeProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function NavigationTree<T extends object>({
  className,
  ...otherProps
}: NavigationTreeProps<T>) {
  return (
    <AriaNavigationTree.NavigationTree
      className={clsx('vsc-NavigationTree focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type NavigationTreeHeaderProps = OmitStrict<
  AriaNavigationTree.NavigationTreeHeaderProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function NavigationTreeHeader({
  className,
  ...otherProps
}: NavigationTreeHeaderProps) {
  return (
    <AriaNavigationTree.NavigationTreeHeader
      className={clsx('vsc-NavigationTreeHeader', className)}
      {...otherProps}
    />
  )
}

export type NavigationTreeSectionProps<T extends object> = OmitStrict<
  AriaNavigationTree.NavigationTreeSectionProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function NavigationTreeSection<T extends object>({
  className,
  ...otherProps
}: NavigationTreeSectionProps<T>) {
  return (
    <AriaNavigationTree.NavigationTreeSection
      className={clsx('vsc-NavigationTreeSection', className)}
      {...otherProps}
    />
  )
}

export type NavigationTreeItemProps<T extends object> = OmitStrict<
  AriaNavigationTree.NavigationTreeItemProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function NavigationTreeItem<T extends object>({
  className,
  ...otherProps
}: NavigationTreeItemProps<T>) {
  return (
    <AriaNavigationTree.NavigationTreeItem
      className={clsx('vsc-NavigationTreeItem focus-indicator', className)}
      {...otherProps}
    />
  )
}

export {
  NavigationTreeItemContent,
  type NavigationTreeItemContentProps,
} from 'react-aria-components/NavigationTree'
