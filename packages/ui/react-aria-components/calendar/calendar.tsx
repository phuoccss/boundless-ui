import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCalendar from 'react-aria-components/Calendar'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type CalendarProps<
  T extends AriaCalendar.DateValue,
  M extends AriaCalendar.CalendarSelectionMode = 'single',
> = OmitStrict<AriaCalendar.CalendarProps<T, M>, 'className' | 'style'> & {
  className?: string
  style?: React.CSSProperties
}

export function Calendar<
  T extends AriaCalendar.DateValue,
  M extends AriaCalendar.CalendarSelectionMode = 'single',
>({ className, ...otherProps }: CalendarProps<T, M>) {
  return (
    <AriaCalendar.Calendar
      className={clsx('vsc-Calendar', className)}
      {...otherProps}
    />
  )
}

export type CalendarHeadingProps = OmitStrict<
  AriaCalendar.CalendarHeadingProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarHeading({
  className,
  ...otherProps
}: CalendarHeadingProps) {
  return (
    <AriaCalendar.CalendarHeading
      className={clsx('vsc-CalendarHeading', className)}
      {...otherProps}
    />
  )
}

export type CalendarGridProps = OmitStrict<
  AriaCalendar.CalendarGridProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarGrid({ className, ...otherProps }: CalendarGridProps) {
  return (
    <AriaCalendar.CalendarGrid
      className={clsx('vsc-CalendarGrid', className)}
      {...otherProps}
    />
  )
}

export type CalendarGridHeaderProps = OmitStrict<
  AriaCalendar.CalendarGridHeaderProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarGridHeader({
  className,
  ...otherProps
}: CalendarGridHeaderProps) {
  return (
    <AriaCalendar.CalendarGridHeader
      className={clsx('vsc-CalendarGridHeader', className)}
      {...otherProps}
    />
  )
}

export type CalendarHeaderCellProps = OmitStrict<
  AriaCalendar.CalendarHeaderCellProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarHeaderCell({
  className,
  ...otherProps
}: CalendarHeaderCellProps) {
  return (
    <AriaCalendar.CalendarHeaderCell
      className={clsx('vsc-CalendarHeaderCell', className)}
      {...otherProps}
    />
  )
}

export type CalendarGridBodyProps = OmitStrict<
  AriaCalendar.CalendarGridBodyProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarGridBody({
  className,
  ...otherProps
}: CalendarGridBodyProps) {
  return (
    <AriaCalendar.CalendarGridBody
      className={clsx('vsc-CalendarGridBody', className)}
      {...otherProps}
    />
  )
}

export type CalendarCellProps = OmitStrict<
  AriaCalendar.CalendarCellProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function CalendarCell({ className, ...otherProps }: CalendarCellProps) {
  return (
    <AriaCalendar.CalendarCell
      className={clsx('vsc-CalendarCell focus-indicator', className)}
      {...otherProps}
    />
  )
}

export {
  CalendarMonthPicker,
  CalendarYearPicker,
  type CalendarMonthPickerProps,
  type CalendarYearPickerProps,
} from 'react-aria-components/Calendar'
