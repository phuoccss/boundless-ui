import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTooltip from 'react-aria-components/Tooltip'
import { OverlayArrow } from 'visualsonata:ui/internal/overlay-arrow/overlay-arrow.tsx'
import {
  type OmitStrict,
  composeRenderProps,
} from 'visualsonata:ui/utils/index.ts'

export type TooltipTriggerProps = AriaTooltip.TooltipTriggerComponentProps

export function TooltipTrigger(props: TooltipTriggerProps) {
  return (
    <AriaTooltip.TooltipTrigger
      delay={500}
      {...props}
    />
  )
}

export type TooltipContentProps = OmitStrict<
  React.ComponentProps<typeof AriaTooltip.Tooltip>,
  'className' | 'style' | 'offset' | 'crossOffset' | 'arrowBoundaryOffset'
> & {
  className?: string
  style?: React.CSSProperties
  withArrow?: boolean
}

export function TooltipContent({
  children,
  className,
  withArrow = false,
  containerPadding = 16,
  ...otherProps
}: TooltipContentProps) {
  return (
    <AriaTooltip.Tooltip
      className='vsc-Tooltip'
      containerPadding={containerPadding}
      {...otherProps}
      data-with-arrow={withArrow || undefined}
      offset={0}
    >
      {composeRenderProps(children, (children) => {
        return (
          <>
            {withArrow && <OverlayArrow />}

            <div className={clsx('vsc-TooltipContent', className)}>
              {children}
            </div>
          </>
        )
      })}
    </AriaTooltip.Tooltip>
  )
}
