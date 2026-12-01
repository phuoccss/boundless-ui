import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaRangeCalendar from 'react-aria-components/RangeCalendar'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type RangeCalendarProps<T extends AriaRangeCalendar.DateValue> =
  OmitStrict<AriaRangeCalendar.RangeCalendarProps<T>, 'className' | 'style'> & {
    className?: string
    style?: React.CSSProperties
  }

export function RangeCalendar<T extends AriaRangeCalendar.DateValue>({
  className,
  ...otherProps
}: RangeCalendarProps<T>) {
  return (
    <AriaRangeCalendar.RangeCalendar
      className={clsx('vsc-RangeCalendar', className)}
      {...otherProps}
    />
  )
}
