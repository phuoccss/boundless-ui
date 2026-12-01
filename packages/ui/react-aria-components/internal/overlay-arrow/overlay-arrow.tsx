import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaPopover from 'react-aria-components/Popover'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type OverlayArrowProps = OmitStrict<
  React.ComponentProps<typeof AriaPopover.OverlayArrow>,
  'children' | 'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function OverlayArrow({ className, ...otherProps }: OverlayArrowProps) {
  return (
    <AriaPopover.OverlayArrow
      className={clsx('vsc-OverlayArrow', className)}
      {...otherProps}
    />
  )
}
