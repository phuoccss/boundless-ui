import { clsx } from 'clsx/lite'
import * as React from 'react'

export type RingProps = React.ComponentProps<'svg'> & {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  shape?: 'circle' | 'arc'
  fillPercentage?: number
}

export function Ring({
  children,
  className,
  shape = 'circle',
  fillPercentage,
  ...otherProps
}: RingProps) {
  return (
    <svg
      className={clsx('vsc-Ring', className)}
      {...otherProps}
      aria-hidden
      data-shape={shape}
      focusable='false'
    >
      <circle
        className='vsc-RingTrack'
        pathLength='100'
      />

      <circle className='vsc-RingTrackBorderInner' />

      <circle className='vsc-RingTrackBorderOuter' />

      <g className='vsc-RingFillRotation'>
        {children ?? <Fill percentage={fillPercentage} />}
      </g>
    </svg>
  )
}

export type FillProps = {
  percentage?: number
  start?: number
  color?: React.CSSProperties['stroke']
}

function Fill({ start, percentage, color }: FillProps) {
  return (
    <circle
      className='vsc-RingFill'
      pathLength='100'
      style={{
        '--ovr-RingFill-percentage': percentage,
        '--ovr-RingFill-start': start,
        '--ovr-RingFill-color': color,
      }}
    />
  )
}

Ring.Fill = Fill
