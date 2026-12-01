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
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Input } from 'visualsonata:ui/input/input.tsx'
import { Separator } from 'visualsonata:ui/separator/separator.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type NumberFieldProps = OmitStrict<
  AriaNumberField.NumberFieldProps,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'NumberField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    placeholder?: number
    inputRef?: React.Ref<HTMLInputElement>
    withSteppers?: boolean
    contentBefore?: React.ReactNode
    iconBefore?: React.ReactElement<IconProps>
  }

export function NumberField(props: NumberFieldProps) {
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
    dir = 'ltr',
    contentBefore,
    iconBefore,
    withSteppers = true,
    ...otherProps
  } = useField(props, 'NumberField')

  const t = useTranslation()

  return (
    <AriaNumberField.NumberField
      className={clsx('vsc-FormField vsc-NumberField', className)}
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
        <Input
          contentAfter={
            withSteppers && (
              <div className='vsc-NumberFieldSteppers'>
                <IconButton
                  // TODO update variant
                  aria-label={t('increment')}
                  slot='increment'
                >
                  <Icon name='visualsonata:icon/chevron-up' />
                </IconButton>

                <Separator decorative />

                <IconButton
                  // TODO update variant
                  aria-label={t('decrement')}
                  slot='decrement'
                >
                  <Icon name='visualsonata:icon/chevron-down' />
                </IconButton>
              </div>
            )
          }
          contentBefore={contentBefore}
          dir={dir}
          iconBefore={iconBefore}
          inputRef={inputRef}
          placeholder={placeholder?.toString()}
        />
      </AriaGroup.Group>

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>
    </AriaNumberField.NumberField>
  )
}
