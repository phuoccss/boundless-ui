import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaToggleButton from 'react-aria-components/ToggleButton'
import * as AriaToggleButtonGroup from 'react-aria-components/ToggleButtonGroup'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type SelectionMode,
  type ThemeVariants,
  type WithAriaLabelling,
  type WithNormalizedSelection,
  composeRenderProps,
  createContextWithHook,
  getSelectionProps,
  getStatusProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

const [ToggleButtonGroupContext, useToggleButtonGroupContext] =
  createContextWithHook<
    {
      isSoftDisabled?: boolean
    } & { domProps: GenericVariantDomProps }
  >({ domProps: {} })

type AriaToggleButtonChildren = AriaToggleButton.ToggleButtonProps['children']

export type ToggleButtonProps = OmitStrict<
  React.ComponentProps<typeof AriaToggleButton.ToggleButton>,
  'className' | 'style'
> &
  ThemeVariants<'ToggleButton'> & {
    className?: string
    style?: React.CSSProperties
    isSoftDisabled?: boolean
    contentBefore?: AriaToggleButtonChildren
    iconBefore?: AriaToggleButtonChildren
    iconAfter?: AriaToggleButtonChildren
    contentAfter?: AriaToggleButtonChildren
  }

export function ToggleButton(props: ToggleButtonProps) {
  const {
    children,
    className,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'ToggleButton')

  const toggleButtonGroupStateContext = React.use(
    AriaToggleButtonGroup.ToggleGroupStateContext
  )

  const groupContext = useToggleButtonGroupContext()

  const statusProps = getStatusProps({
    isDisabled: toggleButtonGroupStateContext?.isDisabled ?? props.isDisabled,
    isSoftDisabled: groupContext.isSoftDisabled ?? props.isSoftDisabled,
  })

  return (
    <AriaToggleButton.ToggleButton
      className={clsx('vsc-ToggleButton focus-indicator', className)}
      {...otherProps}
      {...statusProps}
      {...variantDomProps}
      {...groupContext.domProps}
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <span className='vsc-ToggleButtonContent'>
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
              <span className='vsc-ToggleButtonLabel'>{children}</span>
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
        )
      })}
    </AriaToggleButton.ToggleButton>
  )
}

export type IconToggleButtonProps = OmitStrict<
  ToggleButtonProps,
  'iconBefore' | 'contentBefore' | 'iconAfter' | 'contentAfter'
> &
  WithAriaLabelling & {
    children: ToggleButtonProps['iconBefore']
  }

export function IconToggleButton({
  children,
  className,
  ...otherProps
}: IconToggleButtonProps) {
  return (
    <ToggleButton
      className={clsx('vsc-IconToggleButton', className)}
      {...otherProps}
      iconBefore={children}
    />
  )
}

export type ToggleButtonGroupProps<Mode extends SelectionMode = 'single'> =
  WithNormalizedSelection<
    OmitStrict<
      React.ComponentProps<typeof AriaToggleButtonGroup.ToggleButtonGroup>,
      'className' | 'style'
    >,
    Mode
  > &
    ThemeVariants<'ToggleButtonGroup'> & {
      children: React.ReactNode
      className?: string
      style?: React.CSSProperties
      isSoftDisabled?: boolean
    }

export function ToggleButtonGroup<Mode extends SelectionMode = 'single'>(
  props: ToggleButtonGroupProps<Mode>
) {
  const { className, isSoftDisabled = false, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'ToggleButtonGroup')

  const selectionProps = getSelectionProps(props)

  return (
    <ToggleButtonGroupContext
      value={{ isSoftDisabled, domProps: variantDomProps }}
    >
      <AriaToggleButtonGroup.ToggleButtonGroup
        className={clsx('vsc-ToggleButtonGroup', className)}
        {...otherProps}
        {...selectionProps}
        {...variantDomProps}
      />
    </ToggleButtonGroupContext>
  )
}
