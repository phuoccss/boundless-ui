import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSwitch from 'react-aria-components/Switch'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useId,
} from 'visualsonata:ui/utils/index.ts'

export type SwitchFieldProps = OmitStrict<
  React.ComponentProps<typeof AriaSwitch.Switch>,
  'children' | 'className' | 'style'
> &
  OmitStrict<CommonFieldProps, 'errorMessage'> &
  ThemeVariants<'SwitchField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal' | 'inline'
    labelAlign?: 'start' | 'end'
  }

export function SwitchField(props: SwitchFieldProps) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    isRequired,
    requiredMark,
    ...otherProps
  } = useField(props, 'SwitchField')

  const descriptionId = useId()

  return (
    <>
      <AriaSwitch.Switch
        className={clsx('vsc-FormField vsc-SwitchField', className)}
        {...otherProps}
        aria-describedby={description ? descriptionId : undefined}
      >
        <FieldLabel
          a11yLabel={a11yLabel!}
          elementType='span'
          isRequired={isRequired}
          requiredMark={requiredMark}
        >
          {label}
        </FieldLabel>

        <div className='vsc-SwitchFieldIndicatorTrack vsc-FieldControl'>
          <div className='vsc-SwitchFieldIndicatorThumb' />
        </div>

        {description && (
          <FieldDescription aria-hidden>{description}</FieldDescription>
        )}
      </AriaSwitch.Switch>

      {description && (
        <FieldDescription
          className='vs:visually-hidden'
          id={descriptionId}
        >
          {description}
        </FieldDescription>
      )}
    </>
  )
}
