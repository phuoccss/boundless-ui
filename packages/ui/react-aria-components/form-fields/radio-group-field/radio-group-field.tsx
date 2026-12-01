import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaRadioGroup from 'react-aria-components/RadioGroup'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  composeRenderProps,
  useId,
} from 'visualsonata:ui/utils/index.ts'

export type RadioItemProps = React.ComponentProps<
  typeof AriaRadioGroup.Radio
> & {
  hint?: React.ReactNode
}

export function RadioItem({
  hint,
  children,
  className,
  ...props
}: RadioItemProps) {
  const hintId = useId()

  return (
    <div className={clsx('vsc-RadioItem', className)}>
      <AriaRadioGroup.Radio
        className='vsc-Radio'
        {...props}
        aria-describedby={hint ? hintId : undefined}
      >
        {composeRenderProps(children, (children) => {
          return (
            <>
              <div className='vsc-RadioIcon'>
                <svg
                  aria-hidden
                  focusable='false'
                  viewBox='0 0 2 2'
                >
                  <circle
                    cx='1'
                    cy='1'
                    r='1'
                  />
                </svg>
              </div>

              {children}
            </>
          )
        })}
      </AriaRadioGroup.Radio>

      {hint && (
        <span
          className='vsc-RadioItemHint'
          id={hintId}
        >
          {hint}
        </span>
      )}
    </div>
  )
}

export type RadioGroupField = OmitStrict<
  React.ComponentProps<typeof AriaRadioGroup.RadioGroup>,
  'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'RadioGroupField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
  }

export function RadioGroupField(props: RadioGroupField) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    errorMessage,
    isRequired,
    requiredMark,
    children,
    ...otherProps
  } = useField(props, 'RadioGroupField')

  return (
    <AriaRadioGroup.RadioGroup
      className={clsx('vsc-FormField vsc-RadioGroupField', className)}
      isRequired={isRequired}
      {...otherProps}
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

            <div className='vsc-RadioItemList vsc-FieldControl'>{children}</div>

            {description && <FieldDescription>{description}</FieldDescription>}

            <FieldError>{errorMessage}</FieldError>
          </>
        )
      })}
    </AriaRadioGroup.RadioGroup>
  )
}
