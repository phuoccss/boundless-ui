import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaLabel from 'react-aria-components/Label'
import * as AriaMeter from 'react-aria-components/Meter'
import { ColorSwatch } from 'visualsonata:ui/color-swatch/color-swatch.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  composeRenderProps,
  getVariantProps,
  useId,
  useNumberFormatter,
} from 'visualsonata:ui/utils/index.ts'

export type MeterBarProps = OmitStrict<
  React.ComponentProps<typeof AriaMeter.Meter>,
  'className' | 'style' | 'value'
> &
  ThemeVariants<'MeterBar'> & {
    className?: string
    style?: React.CSSProperties
  } & (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  ) &
  (
    | {
        value?: number
        segments?: never
        renderSegmentLabel?: never
      }
    | {
        value?: never
        segments?: Array<{
          name: string
          value: number
          color: React.CSSProperties['backgroundColor']
        }>
        renderSegmentLabel?: (segment: {
          label: string
          percentage: number
          valueText: string
        }) => React.ReactNode
      }
  )

export function MeterBar(props: MeterBarProps) {
  const {
    children,
    className,
    label,
    minValue = 0,
    maxValue = 100,
    value,
    segments,
    formatOptions,
    renderSegmentLabel,
    'aria-describedby': ariaDescribedby,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'MeterBar')

  const hasSegments = segments && segments.length > 0

  const numberFormatOptions = hasSegments
    ? ({ style: 'percent' } as const)
    : formatOptions

  const numberFormatter = useNumberFormatter(numberFormatOptions)

  const segmentData = segments?.map((segment) => {
    const percentage =
      ((segment.value - minValue) / (maxValue - minValue)) * 100

    const value =
      numberFormatOptions!.style === 'percent' ? percentage : segment.value

    const valueText = numberFormatter.format(value)

    const label = renderSegmentLabel?.({
      label: segment.name,
      percentage,
      valueText,
    })

    return {
      name: segment.name,
      value: segment.value,
      color: segment.color,
      label,
      percentage,
      valueText,
    }
  })

  const legendId = useId()

  return (
    <AriaMeter.Meter
      aria-describedby={clsx(ariaDescribedby, hasSegments && legendId)}
      className={clsx('vsc-MeterBar', className)}
      formatOptions={formatOptions}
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
            {label && (
              <AriaLabel.Label
                className='vsc-MeterBarLabel'
                elementType='div'
              >
                {label}
              </AriaLabel.Label>
            )}

            <div
              className='vsc-MeterBarTrack'
              style={{ '--ovr-MeterBar-fill-percentage': percentage }}
            >
              {hasSegments ? (
                segmentData!.map((segment) => {
                  return (
                    <div
                      key={segment.name}
                      className='vsc-MeterBarFill'
                      style={{
                        '--ovr-MeterBarFill-color': segment.color,
                        '--ovr-MeterBarFill-percentage': segment.percentage,
                      }}
                    />
                  )
                })
              ) : (
                <div className='vsc-MeterBarFill' />
              )}
            </div>

            {children && <div className='vsc-MeterBarValue'>{children}</div>}

            {hasSegments && (
              <div
                className='vsc-MeterBarLegend'
                id={legendId}
              >
                {segmentData!.map(({ name, color, label, percentage }) => {
                  return (
                    <div
                      key={name}
                      className='vsc-MeterBarLegendItem'
                    >
                      {label ?? (
                        <>
                          <ColorSwatch color={color} />

                          <span>
                            <span className='vsc-MeterBarLegendItemName'>
                              {name}
                            </span>

                            <span className='vsc-MeterBarLegendItemValue'>
                              ({percentage}%)
                            </span>
                          </span>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )
      })}
    </AriaMeter.Meter>
  )
}
