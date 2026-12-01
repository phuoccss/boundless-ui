import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaMeter from 'react-aria-components/Meter'
import { Ring } from 'visualsonata:ui/internal/ring/ring.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  composeRenderProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type MeterCircleProps = OmitStrict<
  React.ComponentProps<typeof AriaMeter.Meter>,
  'className' | 'style' | 'value'
> &
  ThemeVariants<'MeterCircle'> &
  WithAriaLabelling & {
    className?: string
    style?: React.CSSProperties
    shape?: 'circle' | 'arc'
  } & (
    | {
        value?: number
        segments?: never
      }
    | {
        value?: never
        segments?: Array<{
          name: string
          value: number
          color: React.CSSProperties['backgroundColor']
        }>
      }
  )

export function MeterCircle(props: MeterCircleProps) {
  const {
    children,
    className,
    shape = 'circle',
    minValue = 0,
    maxValue = 100,
    value,
    segments,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'MeterCircle')

  const hasSegments = segments && segments.length > 0

  let currentStop = 0

  const segmentData = segments?.map((segment) => {
    const percentage =
      ((segment.value - minValue) / (maxValue - minValue)) * 100

    const previousStop = currentStop

    currentStop += percentage

    return {
      name: segment.name,
      value: segment.value,
      color: segment.color,
      start: previousStop,
      percentage,
    }
  })

  return (
    <AriaMeter.Meter
      className={clsx('vsc-MeterCircle', className)}
      maxValue={maxValue}
      minValue={minValue}
      value={
        hasSegments
          ? segmentData!.reduce((acc, segment) => {
              return acc + segment.value
            }, 0)
          : value
      }
      {...otherProps}
      {...variantDomProps}
    >
      {composeRenderProps(children, (children, { percentage }) => {
        return (
          <>
            {hasSegments ? (
              <Ring shape={shape}>
                {segmentData!.map((segment) => {
                  return (
                    <Ring.Fill
                      key={segment.name}
                      color={segment.color}
                      percentage={segment.percentage}
                      start={segment.start}
                    />
                  )
                })}
              </Ring>
            ) : (
              <Ring
                fillPercentage={percentage}
                shape={shape}
              />
            )}

            {children && <div className='vsc-MeterCircleValue'>{children}</div>}
          </>
        )
      })}
    </AriaMeter.Meter>
  )
}
