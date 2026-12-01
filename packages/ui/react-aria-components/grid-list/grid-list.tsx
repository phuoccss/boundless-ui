import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaGridList from 'react-aria-components/GridList'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type GridListProps<T extends object> = OmitStrict<
  AriaGridList.GridListProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function GridList<T extends object>({
  className,
  ...otherProps
}: GridListProps<T>) {
  return (
    <AriaGridList.GridList
      className={clsx('vsc-GridList focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type GridListHeaderProps = OmitStrict<
  AriaGridList.GridListHeaderProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function GridListHeader({
  className,
  ...otherProps
}: GridListHeaderProps) {
  return (
    <AriaGridList.GridListHeader
      className={clsx('vsc-GridListHeader', className)}
      {...otherProps}
    />
  )
}

export type GridListSectionProps<T extends object> = OmitStrict<
  AriaGridList.GridListSectionProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function GridListSection<T extends object>({
  className,
  ...otherProps
}: GridListSectionProps<T>) {
  return (
    <AriaGridList.GridListSection
      className={clsx('vsc-GridListSection', className)}
      {...otherProps}
    />
  )
}

export type GridListItemProps<T extends object> = OmitStrict<
  AriaGridList.GridListItemProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function GridListItem<T extends object>({
  className,
  ...otherProps
}: GridListItemProps<T>) {
  return (
    <AriaGridList.GridListItem
      className={clsx('vsc-GridListItem focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type GridListLoadMoreItemProps = OmitStrict<
  AriaGridList.GridListLoadMoreItemProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function GridListLoadMoreItem({
  className,
  ...otherProps
}: GridListLoadMoreItemProps) {
  return (
    <AriaGridList.GridListLoadMoreItem
      className={clsx('vsc-GridListLoadMoreItem', className)}
      {...otherProps}
    />
  )
}
