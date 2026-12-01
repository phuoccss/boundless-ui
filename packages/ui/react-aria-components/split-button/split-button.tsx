import { clsx } from 'clsx/lite'
import * as React from 'react'
import { ButtonGroupContext } from 'visualsonata:ui/button/button.tsx'
import {
  type ThemeVariants,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type SplitButtonProps = ThemeVariants<'SplitButton'> &
  React.ComponentProps<'div'> & {
    isDisabled?: boolean
    isSoftDisabled?: boolean
    isPending?: boolean
  }

export function SplitButton(props: SplitButtonProps) {
  const {
    children,
    className,
    isDisabled = false,
    isSoftDisabled = false,
    isPending = false,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'SplitButton')

  return (
    <ButtonGroupContext
      value={{
        isDisabled,
        isSoftDisabled,
        isPending,
        domProps: variantDomProps,
      }}
    >
      <div
        className={clsx('vsc-SplitButton', className)}
        {...otherProps}
        aria-disabled={isDisabled || isSoftDisabled || isPending}
        role='group'
      >
        {children}
      </div>
    </ButtonGroupContext>
  )
}
