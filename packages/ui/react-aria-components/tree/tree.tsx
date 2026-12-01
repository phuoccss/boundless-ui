import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTree from 'react-aria-components/Tree'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type TreeProps<T extends object> = OmitStrict<
  AriaTree.TreeProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function Tree<T extends object>({
  className,
  ...otherProps
}: TreeProps<T>) {
  return (
    <AriaTree.Tree
      className={clsx('vsc-Tree focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TreeHeaderProps = OmitStrict<
  AriaTree.TreeHeaderProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TreeHeader({ className, ...otherProps }: TreeHeaderProps) {
  return (
    <AriaTree.TreeHeader
      className={clsx('vsc-TreeHeader', className)}
      {...otherProps}
    />
  )
}

export type TreeSectionProps<T extends object> = OmitStrict<
  AriaTree.TreeSectionProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TreeSection<T extends object>({
  className,
  ...otherProps
}: TreeSectionProps<T>) {
  return (
    <AriaTree.TreeSection
      className={clsx('vsc-TreeSection', className)}
      {...otherProps}
    />
  )
}

export type TreeItemProps<T extends object> = OmitStrict<
  AriaTree.TreeItemProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TreeItem<T extends object>({
  className,
  ...otherProps
}: TreeItemProps<T>) {
  return (
    <AriaTree.TreeItem
      className={clsx('vsc-TreeItem focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TreeLoadMoreItemProps = OmitStrict<
  AriaTree.TreeLoadMoreItemProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TreeLoadMoreItem({
  className,
  ...otherProps
}: TreeLoadMoreItemProps) {
  return (
    <AriaTree.TreeLoadMoreItem
      className={clsx('vsc-TreeLoadMoreItem', className)}
      {...otherProps}
    />
  )
}

export {
  TreeItemContent,
  type TreeItemContentProps,
} from 'react-aria-components/Tree'
