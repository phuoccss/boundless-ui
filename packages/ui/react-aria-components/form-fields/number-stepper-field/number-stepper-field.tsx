import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaGroup from 'react-aria-components/Group'
import * as AriaNumberField from 'react-aria-components/NumberField'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLabelWithHint,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import { Input } from 'visualsonata:ui/input/input.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type NumberStepperFieldProps = OmitStrict<
  AriaNumberField.NumberFieldProps,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'NumberStepperField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    inputRef?: React.Ref<HTMLInputElement>
    placeholder?: number
    characterCount?: number
  }

export function NumberStepperField(props: NumberStepperFieldProps) {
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
    characterCount = 3,
    inputRef,
    dir = 'ltr',
    ...otherProps
  } = useField(props, 'NumberStepperField')

  const t = useTranslation()

  return (
    <AriaNumberField.NumberField
      className={clsx('vsc-FormField vsc-NumberStepperField', className)}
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

      <AriaGroup.Group
        className='vsc-FieldControl'
        dir={dir}
      >
        <IconButton
          // TODO update variant
          aria-label={t('decrement')}
          slot='decrement'
        >
          <Icon name='visualsonata:icon/minus' />
        </IconButton>

        <Input
          dir={dir}
          inputRef={inputRef}
          placeholder={placeholder?.toString()}
          style={{
            '--ovr-NumberStepperField-input-character-count': characterCount,
          }}
        />

        <IconButton
          // TODO update variant
          aria-label={t('increment')}
          slot='increment'
        >
          <Icon name='visualsonata:icon/plus' />
        </IconButton>
      </AriaGroup.Group>

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>
    </AriaNumberField.NumberField>
  )
}
