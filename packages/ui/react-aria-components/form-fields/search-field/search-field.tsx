import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSearchField from 'react-aria-components/SearchField'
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
import { Input, InputInlineActions } from 'visualsonata:ui/input/input.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getTextInputDirection,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type SearchFieldProps = OmitStrict<
  AriaSearchField.SearchFieldProps,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'SearchField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    placeholder?: string
    inputRef?: React.Ref<HTMLInputElement>
    iconBefore?: React.ReactElement<IconProps>
  }

export function SearchField(props: SearchFieldProps) {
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
    iconBefore,
    type,
    inputMode,
    dir,
    ...otherProps
  } = useField(props, 'SearchField')

  const t = useTranslation()

  return (
    <AriaSearchField.SearchField
      className={clsx('vsc-FormField vsc-SearchField', className)}
      isRequired={isRequired}
      {...otherProps}
      inputMode={inputMode}
      type={type}
    >
      {({ isDisabled, isReadOnly, state }) => {
        return (
          <>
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
              contentAfter={
                <InputInlineActions>
                  <IconButton
                    // TODO update variant
                    aria-label={t('clear')}
                    className='vsc-SearchFieldClearButton'
                    isDisabled={isDisabled || isReadOnly || state.value === ''}
                  >
                    <Icon name='visualsonata:icon/times' />
                  </IconButton>
                </InputInlineActions>
              }
              dir={getTextInputDirection(
                dir,
                type ?? 'search',
                inputMode ?? 'text'
              )}
              iconBefore={
                iconBefore ?? <Icon name='visualsonata:icon/search' />
              }
              inputRef={inputRef}
              placeholder={placeholder}
            />

            {description && <FieldDescription>{description}</FieldDescription>}

            <FieldError>{errorMessage}</FieldError>
          </>
        )
      }}
    </AriaSearchField.SearchField>
  )
}
