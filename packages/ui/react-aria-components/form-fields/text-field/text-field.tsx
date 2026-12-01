import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTextField from 'react-aria-components/TextField'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLabelWithHint,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Input } from 'visualsonata:ui/input/input.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getTextInputDirection,
} from 'visualsonata:ui/utils/index.ts'

export type TextFieldProps = OmitStrict<
  React.ComponentProps<typeof AriaTextField.TextField>,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'TextField'> & {
    className?: string
    style?: React.CSSProperties
    placeholder?: string
    inputRef?: React.Ref<HTMLInputElement>
    contentBefore?: React.ReactNode
    iconBefore?: React.ReactElement<IconProps>
    iconAfter?: React.ReactElement<IconProps>
    contentAfter?: React.ReactNode
  }

export function TextField(props: TextFieldProps) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    errorMessage,
    isRequired,
    requiredMark,
    placeholder,
    inputRef,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    type,
    inputMode,
    dir,
    ...otherProps
  } = useField(props, 'TextField')

  return (
    <AriaTextField.TextField
      className={clsx('vsc-FormField vsc-TextField', className)}
      inputMode={inputMode}
      isRequired={isRequired}
      type={type}
      {...otherProps}
    >
      <FieldLabelWithHint hint={additionalHint}>
        <FieldLabel
          a11yLabel={a11yLabel!}
          isRequired={isRequired}
          requiredMark={requiredMark}
        >
          {label}
        </FieldLabel>
      </FieldLabelWithHint>

      <Input
        className='vsc-FieldControl'
        contentAfter={contentAfter}
        contentBefore={contentBefore}
        dir={getTextInputDirection(dir, type ?? 'text', inputMode ?? 'text')}
        iconAfter={iconAfter}
        iconBefore={iconBefore}
        inputRef={inputRef}
        placeholder={placeholder}
      />

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>
    </AriaTextField.TextField>
  )
}
