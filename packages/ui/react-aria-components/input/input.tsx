import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaInput from 'react-aria-components/Input'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type OmitStrict,
  type TextInputType,
  getTextInputDirection,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type InputProps = OmitStrict<
  React.ComponentProps<typeof AriaInput.Input>,
  'children' | 'className' | 'style' | 'type'
> & {
  className?: string
  style?: React.CSSProperties
  inputRef?: React.Ref<HTMLInputElement>
  type?: TextInputType
  contentBefore?: React.ReactNode
  iconBefore?: React.ReactElement<IconProps>
  iconAfter?: React.ReactElement<IconProps>
  contentAfter?: React.ReactNode
}

export function Input(props: InputProps) {
  const {
    className,
    style,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    inputRef,
    inputMode,
    placeholder = ' ', // makes cursor position follow the current language direction when placeholder is empty
    dir,
    type,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Input')

  const inputDir = getTextInputDirection(
    dir,
    type ?? 'text',
    inputMode ?? 'text'
  )

  return (
    <div
      className={clsx('vsc-Input focus-indicator', className)}
      dir={inputDir === 'auto' ? undefined : inputDir}
      style={style}
    >
      {contentBefore && <div data-slot='content-before'>{contentBefore}</div>}

      {iconBefore &&
        React.cloneElement(iconBefore, { 'data-slot': 'icon-before' })}

      <AriaInput.Input
        ref={inputRef}
        dir={inputDir}
        inputMode={inputMode}
        placeholder={placeholder}
        spellCheck={false}
        {...otherProps}
        {...variantDomProps}
      />

      {iconAfter &&
        React.cloneElement(iconAfter, { 'data-slot': 'icon-after' })}

      {contentAfter && <div data-slot='content-after'>{contentAfter}</div>}
    </div>
  )
}

export function InputInlineText({
  children,
  className,
  ...otherProps
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={clsx('vsc-InputInlineText', className)}
      {...otherProps}
    >
      {children}
    </div>
  )
}

export function InputBlockText({
  children,
  className,
  ...otherProps
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={clsx('vsc-InputBlockText', className)}
      {...otherProps}
    >
      {children}
    </div>
  )
}

export function InputInlineActions({
  children,
  className,
  ...otherProps
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={clsx('vsc-InputInlineActions', className)}
      {...otherProps}
    >
      {children}
    </div>
  )
}
