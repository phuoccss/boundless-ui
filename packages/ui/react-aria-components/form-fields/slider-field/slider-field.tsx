import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSlider from 'react-aria-components/Slider'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useId,
} from 'visualsonata:ui/utils/index.ts'

export type SliderFieldProps<T = number | [number, number]> = OmitStrict<
  React.ComponentProps<typeof AriaSlider.Slider<T>>,
  'children' | 'className' | 'style'
> &
  OmitStrict<CommonFieldProps, 'errorMessage'> &
  ThemeVariants<'SliderField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    name?: T extends Array<number> ? never : string
    names?: T extends Array<number> ? [string, string] : never
    inputRef?: T extends Array<number> ? never : React.Ref<HTMLInputElement>
    inputRefs?: T extends Array<number>
      ? [React.Ref<HTMLInputElement>, React.Ref<HTMLInputElement>]
      : never
    thumbLabels?: T extends Array<number> ? [string, string] : never
  }

export function SliderField<T extends number | [number, number]>(
  props: SliderFieldProps<T>
) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    isRequired,
    requiredMark,
    name,
    names,
    inputRef,
    inputRefs,
    thumbLabels,
    ...otherProps
  } = useField(props, 'SliderField')

  const descriptionId = useId()

  const thumnNames = typeof name === 'string' ? [name] : names

  const labelIds = [useId(), useId()]

  const thumbRefs = typeof inputRef === 'object' ? [inputRef] : inputRefs

  return (
    <AriaSlider.Slider
      className={clsx('vsc-FormField vsc-SliderField', className)}
      {...otherProps}
      aria-describedby={description ? descriptionId : undefined}
    >
      <FieldLabel
        a11yLabel={a11yLabel!}
        isRequired={isRequired}
        requiredMark={requiredMark}
      >
        {label}
      </FieldLabel>

      <div className='vsc-Slider vsc-FieldControl'>
        <AriaSlider.SliderOutput className='vsc-SliderOutput'>
          {({ state }) => {
            return state.values
              .map((_, i) => {
                return state.getThumbValueLabel(i)
              })
              .join(' – ')
          }}
        </AriaSlider.SliderOutput>

        <AriaSlider.SliderTrack className='vsc-SliderTrack'>
          {({ state }) => {
            return state.values.map((_, i) => {
              return (
                <>
                  <AriaSlider.SliderThumb
                    key={i}
                    ref={thumbRefs?.[i] || undefined}
                    aria-labelledby={thumbLabels && labelIds[i]}
                    className='vsc-SliderThumb'
                    index={i}
                    name={thumnNames?.[i] || undefined}
                  />

                  {thumbLabels && (
                    <span
                      className='vs:visually-hidden'
                      id={labelIds[i]}
                    >
                      {thumbLabels[i]}
                    </span>
                  )}
                </>
              )
            })
          }}
        </AriaSlider.SliderTrack>
      </div>

      {description && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </AriaSlider.Slider>
  )
}
