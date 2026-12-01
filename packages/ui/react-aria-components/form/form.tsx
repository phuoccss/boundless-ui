import type { ValidationResult } from '@react-types/shared'
import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaFieldError from 'react-aria-components/FieldError'
import * as AriaForm from 'react-aria-components/Form'
import * as AriaLabel from 'react-aria-components/Label'
import * as AriaText from 'react-aria-components/Text'
import { flushSync } from 'react-dom'
import { FormValidationContext } from 'react-stately/private/form/useFormValidationState'
import {
  AlertBanner,
  type AlertBannerProps,
} from 'visualsonata:ui/alert-banner/alert-banner.tsx'
import { HelpButton } from 'visualsonata:ui/help-button/help-button.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import { Text, type TextProps } from 'visualsonata:ui/text/text.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  composeRenderProps,
  createContextWithHook,
  getVariantProps,
  useId,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type RequiredMark = 'icon' | 'label-required' | 'label-optional'

export type FormAppearance = {
  layout?: 'vertical' | 'horizontal'
  labelAlign?: 'start' | 'end'
  requiredMark?: RequiredMark
}

export type CommonFieldProps = {
  description?: React.ReactNode
  additionalHint?: React.ReactNode
  errorMessage?:
    | React.ReactNode
    | ((validation: ValidationResult) => React.ReactNode)
} & (
  | {
      label: string
      a11yLabel?: string
    }
  | {
      label?: string
      a11yLabel: string
    }
) &
  FormAppearance

const [FormContext, useFormContext] = createContextWithHook<{
  isDisabled: boolean
  isReadOnly: boolean
  requiredMark: RequiredMark
  domProps: GenericVariantDomProps
}>({
  isDisabled: false,
  isReadOnly: false,
  requiredMark: 'icon',
  domProps: {},
})

export type FormProps = React.ComponentProps<typeof AriaForm.Form> &
  FormAppearance &
  ThemeVariants<'Form'>

export function Form(props: FormProps) {
  const {
    className,
    layout,
    labelAlign = 'start',
    requiredMark = 'icon',
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Form')

  const domProps = {
    'data-layout': layout,
    'data-label-align': labelAlign,
    ...variantDomProps,
  }

  return (
    <FormContext
      value={{
        isDisabled: false,
        isReadOnly: false,
        requiredMark,
        domProps,
      }}
    >
      <AriaForm.Form
        className={clsx('vsc-Form', className)}
        {...otherProps}
        {...domProps}
      />
    </FormContext>
  )
}

export type FormErrorProps = OmitStrict<
  AlertBannerProps,
  'children' | 'isOpen' | 'onOpenChange'
> & {
  children?: React.ReactNode
  errorKey?: string
}

export function FormError({
  children,
  errorKey,
  ...otherProps
}: FormErrorProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const validationErrors = React.use(FormValidationContext)

  let childrenToRender: React.ReactNode = children

  if (childrenToRender == null && errorKey != null) {
    const formErrors = validationErrors[errorKey]

    if (formErrors) {
      const errorMessages =
        typeof formErrors === 'string' ? [formErrors] : formErrors

      childrenToRender = (
        <ul>
          {errorMessages.map((message, i) => {
            return <li key={i}>{message}</li>
          })}
        </ul>
      )
    }
  }

  React.useEffect(() => {
    // ? reset error banner open state so that it gets re-announced on form submission even when the error messages remain the same
    queueMicrotask(() => {
      flushSync(() => {
        setIsOpen(false)
      })

      setIsOpen(Object.hasOwn(validationErrors, errorKey!))
    })
  }, [errorKey, validationErrors])

  return (
    <AlertBanner
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      {...otherProps}
    >
      {childrenToRender}
    </AlertBanner>
  )
}

const [FieldsetContext, useFieldsetContext] = createContextWithHook<{
  isDisabled: boolean
  isReadOnly: boolean
  name?: string
}>({ isDisabled: false, isReadOnly: false })

export type FieldsetProps = React.ComponentProps<'div'> & {
  isDisabled?: boolean
  isReadOnly?: boolean
  name?: string
}

export function Fieldset({
  isDisabled = false,
  isReadOnly = false,
  name,
  children,
  className,
  ...otherProps
}: FieldsetProps) {
  const labelId = useId()

  return (
    <div
      className={clsx('vsc-Fieldset', className)}
      {...otherProps}
      aria-disabled={isDisabled || undefined}
      aria-labelledby={labelId}
      role='group'
    >
      <AriaText.TextContext value={{ id: labelId }}>
        <FieldsetContext value={{ isDisabled, isReadOnly, name }}>
          {children}
        </FieldsetContext>
      </AriaText.TextContext>
    </div>
  )
}

export type FieldsetErrorProps = OmitStrict<
  AlertBannerProps,
  'children' | 'isOpen' | 'onOpenChange'
> & {
  children?: React.ReactNode
}

export function FieldsetError({ children, ...otherProps }: FieldsetErrorProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const validationErrors = React.use(FormValidationContext)

  const { name } = useFieldsetContext()

  let childrenToRender: React.ReactNode = children

  if (childrenToRender == null && name != null) {
    const fieldSetErrors = validationErrors[name]

    if (fieldSetErrors) {
      const errorMessages =
        typeof fieldSetErrors === 'string' ? [fieldSetErrors] : fieldSetErrors

      childrenToRender = (
        <ul>
          {errorMessages.map((message, i) => {
            return <li key={i}>{message}</li>
          })}
        </ul>
      )
    }
  }

  React.useEffect(() => {
    // ? reset error banner open state so that it gets re-announced on form submission even when the error messages remain the same
    queueMicrotask(() => {
      flushSync(() => {
        setIsOpen(false)
      })

      setIsOpen(Object.hasOwn(validationErrors, name!))
    })
  }, [name, validationErrors])

  return (
    <AlertBanner
      // TODO update variant
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      {...otherProps}
    >
      {childrenToRender}
    </AlertBanner>
  )
}

export type LegendProps = TextProps

export function Legend({ className, ...otherProps }: LegendProps) {
  return (
    <Text
      className={clsx('vsc-Legend', className)}
      {...otherProps}
    />
  )
}

export function useField<
  T extends {
    isRequired?: boolean
    isDisabled?: boolean
    isReadOnly?: boolean
    layout?: string
    labelAlign?: string
  } & ThemeVariants<C>,
  C extends string,
>(props: T, component: C) {
  const formContext = useFormContext()

  const fieldsetContext = useFieldsetContext()

  const variantDomProps = getVariantProps(props, component)

  return {
    requiredMark: formContext.requiredMark,
    // isRequired: false, // TODO need this?
    ...props,
    ...formContext.domProps,
    ...variantDomProps,
    isDisabled:
      formContext.isDisabled ||
      fieldsetContext.isDisabled ||
      props.isDisabled ||
      false,
    isReadOnly:
      formContext.isReadOnly ||
      fieldsetContext.isReadOnly ||
      props.isReadOnly ||
      false,
    ...(props.layout && { 'data-layout': props.layout }),
    ...(props.labelAlign && { 'data-label-align': props.labelAlign }),
    layout: undefined,
    labelAlign: undefined,
  }
}

export type FieldLabelWithHintProps = React.ComponentProps<'div'> & {
  hint?: React.ReactNode
}

export function FieldLabelWithHint({
  children,
  className,
  hint,
  ...otherProps
}: FieldLabelWithHintProps) {
  return (
    <div
      className={clsx('vsc-FieldLabelWithHint', className)}
      {...otherProps}
    >
      {children}

      {hint && <HelpButton>{hint}</HelpButton>}
    </div>
  )
}

export type FieldLabelProps = React.ComponentProps<typeof AriaLabel.Label> & {
  isRequired?: boolean
  requiredMark: RequiredMark
} & (
    | {
        children: string
        a11yLabel?: string
      }
    | {
        children?: string
        a11yLabel: string
      }
  )

export function FieldLabel({
  children,
  className,
  requiredMark,
  isRequired = false,
  a11yLabel,
  ...otherProps
}: FieldLabelProps) {
  const t = useTranslation()

  return (
    <AriaLabel.Label
      className={clsx(
        'vsc-FieldLabel',
        className,
        !children && 'vs:visually-hidden'
      )}
      {...otherProps}
    >
      {isRequired && requiredMark === 'icon' && (
        <span
          aria-hidden
          className='vsc-FieldRequiredIcon'
        >
          *
        </span>
      )}

      {a11yLabel && <span className='vs:visually-hidden'>{a11yLabel}</span>}

      {children && (
        <span aria-hidden={a11yLabel ? true : undefined}>{children}</span>
      )}

      {/* required label is hidden to screen readers since it's already communicated via required/aria-required attribute set on the input field  */}
      {isRequired && requiredMark === 'label-required' && (
        <span
          aria-hidden
          className='vsc-FieldRequiredLabel'
        >
          &nbsp;({t('required')})
        </span>
      )}

      {!isRequired && requiredMark === 'label-optional' && (
        <span
          aria-hidden
          className='vsc-FieldRequiredLabel'
        >
          &nbsp;({t('optional')})
        </span>
      )}

      {isRequired && requiredMark === 'icon' && (
        <span
          aria-hidden
          className='vsc-FieldRequiredIcon'
        >
          &nbsp;*
        </span>
      )}
    </AriaLabel.Label>
  )
}

export type FieldDescriptionProps = TextProps

export function FieldDescription({
  className,
  ...otherProps
}: FieldDescriptionProps) {
  return (
    <AriaText.Text
      className={clsx('vsc-FieldDescription', className)}
      {...otherProps}
      slot='description'
    />
  )
}

export type FieldErrorProps = OmitStrict<
  React.ComponentProps<typeof AriaFieldError.FieldError>,
  'className' | 'style' | 'elementType'
> & {
  className?: string
  style?: React.CSSProperties
}

export function FieldError({
  children,
  className,
  ...otherProps
}: FieldErrorProps) {
  return (
    <AriaFieldError.FieldError
      className={clsx('vsc-FieldError', className)}
      {...otherProps}
      elementType='div'
    >
      {composeRenderProps(children, (children, { defaultChildren }) => {
        return (
          <>
            <Icon
              className='vsc-FieldValidationIcon'
              name='visualsonata:icon/circle-alert'
            />

            <div className='vsc-FieldErrorMessage'>
              {children ?? defaultChildren}
            </div>
          </>
        )
      })}
    </AriaFieldError.FieldError>
  )
}
