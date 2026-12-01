import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaDateField from 'react-aria-components/DateField'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type DateFieldProps<T extends AriaDateField.DateValue> = OmitStrict<
  AriaDateField.DateFieldProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function DateField<T extends AriaDateField.DateValue>({
  className,
  ...otherProps
}: DateFieldProps<T>) {
  return (
    <AriaDateField.DateField
      className={clsx('vsc-DateField', className)}
      {...otherProps}
    />
  )
}

export type DateInputProps = OmitStrict<
  AriaDateField.DateInputProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function DateInput({ className, ...otherProps }: DateInputProps) {
  return (
    <AriaDateField.DateInput
      className={clsx('vsc-DateInput focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type DateSegmentProps = OmitStrict<
  AriaDateField.DateSegmentProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function DateSegment({ className, ...otherProps }: DateSegmentProps) {
  return (
    <AriaDateField.DateSegment
      className={clsx('vsc-DateSegment focus-indicator', className)}
      {...otherProps}
    />
  )
}
