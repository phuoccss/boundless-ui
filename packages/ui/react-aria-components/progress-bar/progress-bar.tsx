import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaLabel from 'react-aria-components/Label'
import * as AriaProgressBar from 'react-aria-components/ProgressBar'
import {
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  composeRenderProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type ProgressBarProps = OmitStrict<
  React.ComponentProps<typeof AriaProgressBar.ProgressBar>,
  'className' | 'style'
> &
  ThemeVariants<'ProgressBar'> & {
    className?: string
    style?: React.CSSProperties
    variant?: 'stripe' | 'stripe-animated'
  } & (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  )

export function ProgressBar(props: ProgressBarProps) {
  const { children, className, label, variant, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'ProgressBar')

  return (
    <AriaProgressBar.ProgressBar
      className={clsx('vsc-ProgressBar', className)}
      {...otherProps}
      {...variantDomProps}
      data-variant={variant}
    >
      {composeRenderProps(children, (children, { percentage }) => {
        return (
          <>
            {label && (
              <AriaLabel.Label
                className='vsc-ProgressBarLabel'
                elementType='div'
              >
                {label}
              </AriaLabel.Label>
            )}

            <div
              className='vsc-ProgressBarTrack'
              style={{ '--ovr-ProgressBar-fill-percentage': percentage }}
            >
              <div className='vsc-ProgressBarFill' />
            </div>

            {children && <div className='vsc-ProgressBarValue'>{children}</div>}
          </>
        )
      })}
    </AriaProgressBar.ProgressBar>
  )
}
