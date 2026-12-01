import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaDatePicker from 'react-aria-components/DatePicker'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type DatePickerProps<T extends AriaDatePicker.DateValue> = OmitStrict<
  AriaDatePicker.DatePickerProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function DatePicker<T extends AriaDatePicker.DateValue>({
  className,
  ...otherProps
}: DatePickerProps<T>) {
  return (
    <AriaDatePicker.DatePicker
      className={clsx('vsc-DatePicker focus-indicator', className)}
      {...otherProps}
    />
  )
}
