import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaProgressBar from 'react-aria-components/ProgressBar'
import { Ring } from 'visualsonata:ui/internal/ring/ring.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  composeRenderProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type ProgressCircleProps = OmitStrict<
  React.ComponentProps<typeof AriaProgressBar.ProgressBar>,
  'className' | 'style'
> &
  ThemeVariants<'ProgressCircle'> &
  WithAriaLabelling & {
    className?: string
    style?: React.CSSProperties
    shape?: 'circle' | 'arc'
  }

export function ProgressCircle(props: ProgressCircleProps) {
  const { children, className, shape = 'circle', ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'ProgressCircle')

  return (
    <AriaProgressBar.ProgressBar
      className={clsx('vsc-ProgressCircle', className)}
      {...otherProps}
      {...variantDomProps}
    >
      {composeRenderProps(
        children,
        (children, { percentage, isIndeterminate }) => {
          return (
            <>
              <Ring
                fillPercentage={percentage}
                shape={isIndeterminate ? 'circle' : shape}
              />

              {children && (
                <div className='vsc-ProgressCircleValue'>{children}</div>
              )}
            </>
          )
        }
      )}
    </AriaProgressBar.ProgressBar>
  )
}
