import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSelectionIndicator from 'react-aria-components/SelectionIndicator'
import * as AriaToggleButton from 'react-aria-components/ToggleButton'
import * as AriaToggleButtonGroup from 'react-aria-components/ToggleButtonGroup'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  type WithNormalizedSelection,
  composeRenderProps,
  createContextWithHook,
  getSelectionProps,
  getStatusProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

const [SegmentedButtonGroupContext, useSegmentedButtonGroupContext] =
  createContextWithHook<
    {
      isSoftDisabled?: boolean
    } & { domProps: GenericVariantDomProps }
  >({ domProps: {} })

type AriaToggleButtonChildren = AriaToggleButton.ToggleButtonProps['children']

export type SegmentedButtonProps = OmitStrict<
  React.ComponentProps<typeof AriaToggleButton.ToggleButton>,
  'className' | 'style'
> &
  ThemeVariants<'SegmentedButton'> & {
    className?: string
    style?: React.CSSProperties
    isSoftDisabled?: boolean
    contentBefore?: AriaToggleButtonChildren
    iconBefore?: AriaToggleButtonChildren
    iconAfter?: AriaToggleButtonChildren
    contentAfter?: AriaToggleButtonChildren
  }

export function SegmentedButton(props: SegmentedButtonProps) {
  const {
    children,
    className,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'SegmentedButton')

  const segmentedButtonGroupStateContext = React.use(
    AriaToggleButtonGroup.ToggleGroupStateContext
  )

  const groupContext = useSegmentedButtonGroupContext()

  const statusProps = getStatusProps({
    isDisabled:
      segmentedButtonGroupStateContext?.isDisabled ?? props.isDisabled,
    isSoftDisabled: groupContext.isSoftDisabled ?? props.isSoftDisabled,
  })

  return (
    <AriaToggleButton.ToggleButton
      className={clsx('vsc-SegmentedButton focus-indicator', className)}
      {...otherProps}
      {...statusProps}
      {...variantDomProps}
      {...groupContext.domProps}
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <>
            <span className='vsc-SegmentedButtonContent'>
              {contentBefore && (
                <div data-slot='content-before'>
                  {typeof contentBefore === 'function'
                    ? contentBefore(renderProps)
                    : contentBefore}
                </div>
              )}

              {iconBefore &&
                React.cloneElement(
                  (typeof iconBefore === 'function'
                    ? iconBefore(renderProps)
                    : iconBefore) as React.ReactElement<IconProps>,
                  { 'data-slot': 'icon-before' }
                )}

              {children && (
                <span className='vsc-SegmentedButtonLabel'>{children}</span>
              )}

              {iconAfter &&
                React.cloneElement(
                  (typeof iconAfter === 'function'
                    ? iconAfter(renderProps)
                    : iconAfter) as React.ReactElement<IconProps>,
                  { 'data-slot': 'icon-after' }
                )}

              {contentAfter && (
                <div data-slot='content-after'>
                  {typeof contentAfter === 'function'
                    ? contentAfter(renderProps)
                    : contentAfter}
                </div>
              )}
            </span>

            <AriaSelectionIndicator.SelectionIndicator className='vsc-SelectionIndicator' />
          </>
        )
      })}
    </AriaToggleButton.ToggleButton>
  )
}

export type IconSegmentedButtonProps = OmitStrict<
  SegmentedButtonProps,
  'iconBefore' | 'contentBefore' | 'iconAfter' | 'contentAfter'
> &
  WithAriaLabelling & {
    children: SegmentedButtonProps['iconBefore']
  }

export function IconSegmentedButton({
  children,
  className,
  ...otherProps
}: IconSegmentedButtonProps) {
  return (
    <SegmentedButton
      className={clsx('vsc-IconSegmentedButton', className)}
      {...otherProps}
      iconBefore={children}
    />
  )
}

export type SegmentedButtonGroupProps = WithNormalizedSelection<
  OmitStrict<
    React.ComponentProps<typeof AriaToggleButtonGroup.ToggleButtonGroup>,
    'className' | 'style'
  >,
  'single'
> &
  ThemeVariants<'SegmentedButtonGroup'> & {
    className?: string
    style?: React.CSSProperties
    isSoftDisabled?: boolean
  }

export function SegmentedButtonGroup(props: SegmentedButtonGroupProps) {
  const { className, isSoftDisabled = false, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'SegmentedButtonGroup')

  const selectionProps = getSelectionProps(props, 'single')

  return (
    <SegmentedButtonGroupContext
      value={{ isSoftDisabled, domProps: variantDomProps }}
    >
      <AriaToggleButtonGroup.ToggleButtonGroup
        className={clsx('vsc-SegmentedButtonGroup', className)}
        {...otherProps}
        {...selectionProps}
        {...variantDomProps}
        disallowEmptySelection
        selectionMode='single'
      />
    </SegmentedButtonGroupContext>
  )
}
