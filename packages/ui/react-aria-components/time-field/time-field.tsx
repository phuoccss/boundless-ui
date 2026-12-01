import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTimeField from 'react-aria-components/TimeField'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type TimeFieldProps<T extends AriaTimeField.TimeValue> = OmitStrict<
  AriaTimeField.TimeFieldProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TimeField<T extends AriaTimeField.TimeValue>({
  className,
  ...otherProps
}: TimeFieldProps<T>) {
  return (
    <AriaTimeField.TimeField
      className={clsx('vsc-TimeField', className)}
      {...otherProps}
    />
  )
}
