import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCheckbox from 'react-aria-components/Checkbox'
import * as AriaCheckboxGroup from 'react-aria-components/CheckboxGroup'
import { Checkbox } from 'visualsonata:ui/form-fields/checkbox/checkbox.tsx'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  type RequiredMark,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  composeRenderProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type CheckboxGroupFieldProps = OmitStrict<
  React.ComponentProps<typeof AriaCheckboxGroup.CheckboxGroup>,
  'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'CheckboxGroupField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    orientation?: 'vertical' | 'horizontal'
  }

export type CheckboxGroupItemProps = React.ComponentProps<
  typeof AriaCheckbox.CheckboxField
> & {
  hint?: React.ReactNode
  requiredMark?: RequiredMark
}

export function CheckboxGroupItem(props: CheckboxGroupItemProps) {
  const { hint, className, children, requiredMark, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'CheckboxGroupItem')

  return (
    <AriaCheckbox.CheckboxField
      className={clsx('vsc-CheckboxGroupItem', className)}
      {...otherProps}
      {...variantDomProps}
    >
      <Checkbox requiredMark={requiredMark}>{children}</Checkbox>

      {/* {hint && (
        <AriaText.Text
          className='vsc-CheckboxHint'
          slot='description'
        >
          {hint}
        </AriaText.Text>
      )} */}
    </AriaCheckbox.CheckboxField>
  )
}

export function CheckboxGroupField(props: CheckboxGroupFieldProps) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    errorMessage,
    orientation = 'vertical',
    isRequired,
    requiredMark,
    children,
    ...otherProps
  } = useField(props, 'CheckboxGroupField')

  return (
    <AriaCheckboxGroup.CheckboxGroup
      className={clsx('vsc-FormField vsc-CheckboxGroupField', className)}
      isRequired={isRequired}
      {...otherProps}

      data-orientation={orientation}
    >
      {composeRenderProps(children, (children) => {
        return (
          <>
            <FieldLabel
              a11yLabel={a11yLabel!}
              isRequired={isRequired}
              requiredMark={requiredMark}
            >
              {label}
            </FieldLabel>

            <div className='vsc-CheckboxItemList vsc-FieldControl'>
              {children}
            </div>

            {description && <FieldDescription>{description}</FieldDescription>}

            <FieldError>{errorMessage}</FieldError>
          </>
        )
      })}
    </AriaCheckboxGroup.CheckboxGroup>
  )
}
