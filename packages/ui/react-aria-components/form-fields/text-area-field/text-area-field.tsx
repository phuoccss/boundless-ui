import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTextField from 'react-aria-components/TextField'
import type { TextFieldProps } from 'visualsonata:ui/form-fields/text-field/text-field.tsx'
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLabelWithHint,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import { TextArea } from 'visualsonata:ui/text-area/text-area.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getTextInputDirection,
} from 'visualsonata:ui/utils/index.ts'

export type TextAreaFieldProps = OmitStrict<
  TextFieldProps,
  'inputRef' | 'type'
> &
  ThemeVariants<'TextAreaField'> & {
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    placeholder?: string
    textAreaRef?: React.Ref<HTMLTextAreaElement>
    resize?: React.CSSProperties['resize']
    rows?: number
  }

export function TextAreaField(props: TextAreaFieldProps) {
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
    textAreaRef,
    resize,
    rows,
    inputMode,
    dir,
    ...otherProps
  } = useField(props, 'TextAreaField')

  return (
    <AriaTextField.TextField
      className={clsx('vsc-FormField vsc-TextAreaField', className)}
      inputMode={inputMode}
      isRequired={isRequired}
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

      <TextArea
        ref={textAreaRef}
        dir={getTextInputDirection(dir, 'text', inputMode ?? 'text')}
        placeholder={placeholder}
        resize={resize}
        rows={rows}
      />

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>
    </AriaTextField.TextField>
  )
}
