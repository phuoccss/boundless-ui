import { clsx } from 'clsx/lite'
import type { PolymorphicProps } from 'visualsonata:ui/utils/index.ts'

type TextElementType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'

type NumericVariant = 'slashed-zero' | 'tabular-nums'

export type TextProps<T extends TextElementType = 'span'> =
  PolymorphicProps<T> & {
    elementType?: T
    align?: 'start' | 'center' | 'end'
    numeric?: NumericVariant | `${NumericVariant} ${NumericVariant}`
    truncate?: boolean
    wrap?: 'balance' | 'pretty'
  }

export function Text<T extends TextElementType = 'span'>({
  className,
  elementType,
  align,
  numeric,
  truncate,
  wrap,
  ...otherProps
}: TextProps<T>) {
  const Component = elementType ?? 'span'

  return (
    <Component
      className={clsx('vsc-Text', className, truncate && 'vs:truncate')}
      {...otherProps}
      data-align={align || undefined}
      data-slashed-zero={numeric?.includes('slashed-zero') || undefined}
      data-tabular={numeric?.includes('tabular-nums') || undefined}
      data-wrap={wrap || undefined}
    />
  )
}
