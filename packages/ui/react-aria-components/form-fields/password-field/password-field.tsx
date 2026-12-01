import { clsx } from 'clsx/lite'
import * as React from 'react'
import {
  TextField,
  type TextFieldProps,
} from 'visualsonata:ui/form-fields/text-field/text-field.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import { InputInlineActions } from 'visualsonata:ui/input/input.tsx'
import { IconToggleButton } from 'visualsonata:ui/toggle-button/toggle-button.tsx'
import { type OmitStrict, useTranslation } from 'visualsonata:ui/utils/index.ts'

export type PasswordFieldProps = OmitStrict<
  TextFieldProps,
  'type' | 'iconAfter' | 'contentAfter'
>

export function PasswordField({
  className,
  ...otherProps
}: PasswordFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false)

  const t = useTranslation()

  return (
    <TextField
      className={clsx('vsc-PasswordField', className)}
      {...otherProps}
      contentAfter={
        <InputInlineActions>
          <IconToggleButton
            // TODO update variant
            aria-label={t(
              isPasswordVisible ? 'hide_password' : 'show_password'
            )}
            isDisabled={otherProps.isDisabled || otherProps.isReadOnly}
            isSelected={isPasswordVisible}
            onChange={setIsPasswordVisible}
          >
            {({ isSelected }) => {
              return (
                <Icon
                  name={
                    isSelected
                      ? 'visualsonata:icon/eye-off'
                      : 'visualsonata:icon/eye'
                  }
                />
              )
            }}
          </IconToggleButton>
        </InputInlineActions>
      }
      type={isPasswordVisible ? 'text' : 'password'}
    />
  )
}
