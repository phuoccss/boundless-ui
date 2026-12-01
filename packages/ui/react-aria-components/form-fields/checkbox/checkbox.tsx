import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCheckbox from 'react-aria-components/Checkbox'
import type { RequiredMark } from 'visualsonata:ui/form/form.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import {
  composeRenderProps,
  getVariantProps,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type CheckboxProps = React.ComponentProps<
  typeof AriaCheckbox.CheckboxButton
> & {
  requiredMark?: RequiredMark
}

export function Checkbox(props: CheckboxProps) {
  const { className, children, requiredMark, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'Checkbox')

  const t = useTranslation()

  return (
    <AriaCheckbox.CheckboxButton
      className={clsx('vsc-Checkbox', className)}
      {...otherProps}
      {...variantDomProps}
    >
      {composeRenderProps(children, (children, { isRequired }) => {
        return (
          <>
            <div className='vsc-CheckboxIcon'>
              <Icon
                className='vsc-IconIndeterminate'
                name='visualsonata:icon/minus'
              />

              <Icon
                className='vsc-IconChecked'
                name='visualsonata:icon/check'
              />
            </div>

            <span>
              {children}

              {/* the below implementation should be consistent with that of FieldLabel  */}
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
                  *
                </span>
              )}
            </span>
          </>
        )
      })}
    </AriaCheckbox.CheckboxButton>
  )
}
