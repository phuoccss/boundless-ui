import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaDropZone from 'react-aria-components/DropZone'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type DropZoneProps = OmitStrict<
  AriaDropZone.DropZoneProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function DropZone({ className, ...otherProps }: DropZoneProps) {
  return (
    <AriaDropZone.DropZone
      className={clsx('vsc-DropZone focus-indicator', className)}
      {...otherProps}
    />
  )
}
