import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaPopover from 'react-aria-components/Popover'
import { OverlayArrow } from 'visualsonata:ui/internal/overlay-arrow/overlay-arrow.tsx'
import {
  type OmitStrict,
  composeRenderProps,
} from 'visualsonata:ui/utils/index.ts'

export {
  DialogTrigger as PopoverTrigger,
  type DialogTriggerProps as PopoverTriggerProps,
} from 'react-aria-components/Dialog'

export {
  PreviewTrigger as PreviewPopoverTrigger,
  type PreviewTriggerProps as PreviewPopoverTriggerProps,
} from 'react-aria-components/PreviewTrigger'

export type PopoverContentProps = OmitStrict<
  React.ComponentProps<typeof AriaPopover.Popover>,
  'className' | 'style' | 'arrowBoundaryOffset'
> & {
  className?: string
  style?: React.CSSProperties
  withArrow?: boolean
}

export function PopoverContent({
  children,
  className,
  withArrow = false,
  containerPadding = 16,
  offset = 0,
  ...otherProps
}: PopoverContentProps) {
  return (
    <AriaPopover.Popover
      className='vsc-Popover'
      containerPadding={containerPadding}
      {...otherProps}
      data-with-arrow={withArrow || undefined}
      offset={offset}
    >
      {composeRenderProps(children, (children) => {
        return (
          <>
            {withArrow && <OverlayArrow />}

            <div className={clsx('vsc-PopoverContent', className)}>
              {children}
            </div>
          </>
        )
      })}
    </AriaPopover.Popover>
  )
}
