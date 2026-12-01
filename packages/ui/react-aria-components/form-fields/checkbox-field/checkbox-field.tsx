import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCheckbox from 'react-aria-components/Checkbox'
import { Checkbox } from 'visualsonata:ui/form-fields/checkbox/checkbox.tsx'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import type { OmitStrict, ThemeVariants } from 'visualsonata:ui/utils/index.ts'

export type CheckboxFieldProps = OmitStrict<
  React.ComponentProps<typeof AriaCheckbox.CheckboxField>,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'CheckboxField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal' | 'inline'
    labelAlign?: 'start' | 'end'
  }

export function CheckboxField(props: CheckboxFieldProps) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    errorMessage,
    isRequired,
    requiredMark,
    ...otherProps
  } = useField(props, 'CheckboxField')

  return (
    <AriaCheckbox.CheckboxField
      className={clsx('vsc-FormField vsc-CheckboxField', className)}
      isRequired={isRequired}
      {...otherProps}
    >
      <FieldLabel
        a11yLabel={a11yLabel!}
        aria-hidden
        elementType='span'
        isRequired={isRequired}
        requiredMark={requiredMark}
      >
        {label}
      </FieldLabel>

      <Checkbox className='vsc-FieldControl'>
        <span className='vs:visually-hidden'>{label}</span>
      </Checkbox>

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>
    </AriaCheckbox.CheckboxField>
  )
}
