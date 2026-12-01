import { clsx } from 'clsx/lite'
import * as React from 'react'
import type { PolymorphicProps } from 'visualsonata:ui/utils/index.ts'

export type ProseProps<T extends React.ElementType = 'div'> =
  PolymorphicProps<T> & {
    scrollMarginTop?: React.CSSProperties['scrollMarginBlockStart']
  }

export function Prose<T extends React.ElementType = 'div'>({
  className,
  style,
  elementType,
  scrollMarginTop,
  ...otherProps
}: ProseProps<T>) {
  const Component = elementType ?? 'div'

  return (
    <Component
      className={clsx('vsc-Prose', className)}
      style={{
        ...style,
        '--ovr-Prose-scroll-margin-top': scrollMarginTop,
      }}
      {...otherProps}
    />
  )
}
