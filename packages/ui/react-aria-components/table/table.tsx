import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTable from 'react-aria-components/Table'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ResizableTableContainerProps = OmitStrict<
  AriaTable.ResizableTableContainerProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ResizableTableContainer({
  className,
  ...otherProps
}: ResizableTableContainerProps) {
  return (
    <AriaTable.ResizableTableContainer
      className={clsx('vsc-ResizableTableContainer', className)}
      {...otherProps}
    />
  )
}

export type TableProps = OmitStrict<
  AriaTable.TableProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function Table({ className, ...otherProps }: TableProps) {
  return (
    <AriaTable.Table
      className={clsx('vsc-Table focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TableHeaderProps<T extends object> = OmitStrict<
  AriaTable.TableHeaderProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableHeader<T extends object>({
  className,
  ...otherProps
}: TableHeaderProps<T>) {
  return (
    <AriaTable.TableHeader
      className={clsx('vsc-TableHeader', className)}
      {...otherProps}
    />
  )
}

export type TableColumnProps = OmitStrict<
  AriaTable.ColumnProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableColumn({ className, ...otherProps }: TableColumnProps) {
  return (
    <AriaTable.Column
      className={clsx('vsc-TableColumn focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TableColumnResizerProps = OmitStrict<
  AriaTable.ColumnResizerProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableColumnResizer({
  className,
  ...otherProps
}: TableColumnResizerProps) {
  return (
    <AriaTable.ColumnResizer
      className={clsx('vsc-TableColumnResizer focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TableBodyProps<T extends object> = OmitStrict<
  AriaTable.TableBodyProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableBody<T extends object>({
  className,
  ...otherProps
}: TableBodyProps<T>) {
  return (
    <AriaTable.TableBody
      className={clsx('vsc-TableBody', className)}
      {...otherProps}
    />
  )
}

export type TableFooterProps<T extends object> = OmitStrict<
  AriaTable.TableFooterProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableFooter<T extends object>({
  className,
  ...otherProps
}: TableFooterProps<T>) {
  return (
    <AriaTable.TableFooter
      className={clsx('vsc-TableFooter', className)}
      {...otherProps}
    />
  )
}

export type TableRowProps<T extends object> = OmitStrict<
  AriaTable.RowProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableRow<T extends object>({
  className,
  ...otherProps
}: TableRowProps<T>) {
  return (
    <AriaTable.Row
      className={clsx('vsc-TableRow focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TableCellProps = OmitStrict<
  AriaTable.CellProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableCell({ className, ...otherProps }: TableCellProps) {
  return (
    <AriaTable.Cell
      className={clsx('vsc-TableCell focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TableLoadMoreItemProps = OmitStrict<
  AriaTable.TableLoadMoreItemProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TableLoadMoreItem({
  className,
  ...otherProps
}: TableLoadMoreItemProps) {
  return (
    <AriaTable.TableLoadMoreItem
      className={clsx('vsc-TableLoadMoreItem', className)}
      {...otherProps}
    />
  )
}
