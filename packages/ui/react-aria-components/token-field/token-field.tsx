import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTokenField from 'react-aria-components/TokenField'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type TokenFieldProps<
  T extends AriaTokenField.TokenFieldValue = AriaTokenField.TokenFieldValue,
> = OmitStrict<AriaTokenField.TokenFieldProps<T>, 'className' | 'style'> & {
  className?: string
  style?: React.CSSProperties
}

export function TokenField<
  T extends AriaTokenField.TokenFieldValue = AriaTokenField.TokenFieldValue,
>({ className, ...otherProps }: TokenFieldProps<T>) {
  return (
    <AriaTokenField.TokenField
      className={clsx('vsc-TokenField', className)}
      {...otherProps}
    />
  )
}

export type TokenInputProps<
  T extends AriaTokenField.TokenFieldValue = AriaTokenField.TokenFieldValue,
> = OmitStrict<AriaTokenField.TokenInputProps<T>, 'className' | 'style'> & {
  className?: string
  style?: React.CSSProperties
}

export function TokenInput<
  T extends AriaTokenField.TokenFieldValue = AriaTokenField.TokenFieldValue,
>({ className, ...otherProps }: TokenInputProps<T>) {
  return (
    <AriaTokenField.TokenInput
      className={clsx('vsc-TokenInput focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TokenProps = OmitStrict<
  AriaTokenField.TokenProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function Token({ className, ...otherProps }: TokenProps) {
  return (
    <AriaTokenField.Token
      className={clsx('vsc-Token focus-indicator', className)}
      {...otherProps}
    />
  )
}

export {
  TokenFieldValue,
  tokenFieldPositionToDOMRange,
} from 'react-aria-components/TokenField'
