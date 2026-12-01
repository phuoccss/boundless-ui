import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaKeyboard from 'react-aria-components/Keyboard'

export type KeyboardProps = React.ComponentProps<'kbd'>

export function Keyboard({ className, ...otherProps }: KeyboardProps) {
  return (
    <AriaKeyboard.Keyboard
      className={clsx('vsc-Keyboard', className)}
      {...otherProps}
    />
  )
}
