import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaDateRangePicker from 'react-aria-components/DateRangePicker'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type DateRangePickerProps<T extends AriaDateRangePicker.DateValue> =
  OmitStrict<
    AriaDateRangePicker.DateRangePickerProps<T>,
    'className' | 'style'
  > & {
    className?: string
    style?: React.CSSProperties
  }

export function DateRangePicker<T extends AriaDateRangePicker.DateValue>({
  className,
  ...otherProps
}: DateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker.DateRangePicker
      className={clsx('vsc-DateRangePicker focus-indicator', className)}
      {...otherProps}
    />
  )
}
