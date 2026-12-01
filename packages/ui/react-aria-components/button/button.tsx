import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaButton from 'react-aria-components/Button'
import * as AriaLink from 'react-aria-components/Link'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Keyboard } from 'visualsonata:ui/keyboard/keyboard.tsx'
import { Loader } from 'visualsonata:ui/loader/loader.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  type WithAriaLabelling,
  composeRenderProps,
  createContextWithHook,
  getStatusProps,
  getVariantProps,
  useDelayedLoading,
} from 'visualsonata:ui/utils/index.ts'

export type UnstyledButtonProps = OmitStrict<
  React.ComponentProps<typeof AriaButton.Button>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function UnstyledButton(props: UnstyledButtonProps) {
  const { className, ...otherProps } = props

  const statusProps = getStatusProps(props)

  return (
    <AriaButton.Button
      className={clsx('vsc-UnstyledButton focus-indicator', className)}
      {...otherProps}
      {...statusProps}
    />
  )
}

const [ButtonGroupContext, useButtonGroupContext] = createContextWithHook<
  {
    isDisabled?: boolean
    isSoftDisabled?: boolean
    isPending?: boolean
  } & { domProps: GenericVariantDomProps }
>({ domProps: {} })

export { ButtonGroupContext }

type AriaButtonChildren = AriaButton.ButtonProps['children']

export type ButtonProps = OmitStrict<
  React.ComponentProps<typeof AriaButton.Button>,
  'className' | 'style'
> &
  ThemeVariants<'Button'> & {
    className?: string
    style?: React.CSSProperties
    isSoftDisabled?: boolean
    labelAlign?: 'start' | 'end' | 'center' | 'true-center'
    contentWidth?: 'fit' | 'full'
    contentBefore?: AriaButtonChildren
    iconBefore?: AriaButtonChildren
    iconAfter?: AriaButtonChildren
    contentAfter?: AriaButtonChildren
    keyboardShortcut?: React.ReactNode
    pendingDelayMs?: number
    pendingMinDurationMs?: number
  }

export function Button(props: ButtonProps) {
  const {
    children,
    className,
    labelAlign = 'center',
    contentWidth = 'fit',
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    keyboardShortcut,
    pendingDelayMs,
    pendingMinDurationMs,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Button')

  const groupContext = useButtonGroupContext()

  const statusProps = getStatusProps({
    isDisabled: groupContext.isDisabled ?? props.isDisabled,
    isSoftDisabled: groupContext.isSoftDisabled ?? props.isSoftDisabled,
    isPending: groupContext.isPending ?? props.isPending,
  })

  const isPendingVisible = useDelayedLoading(!!statusProps.isPending, {
    delayMs: pendingDelayMs,
    minDurationMs: pendingMinDurationMs,
  })

  return (
    <AriaButton.Button
      className={clsx('vsc-Button focus-indicator', className)}
      {...otherProps}
      {...statusProps}
      {...variantDomProps}
      {...groupContext.domProps}
      data-content-width={contentWidth}
      data-label-align={labelAlign}
      data-pending-visible={isPendingVisible || undefined}
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <>
            <span className='vsc-ButtonContent'>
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

              {children && <span className='vsc-ButtonLabel'>{children}</span>}

              {iconAfter &&
                React.cloneElement(
                  (typeof iconAfter === 'function'
                    ? iconAfter(renderProps)
                    : iconAfter) as React.ReactElement<IconProps>,
                  { 'data-slot': 'icon-after' }
                )}

              {keyboardShortcut && (
                <Keyboard data-slot='keyboard'>{keyboardShortcut}</Keyboard>
              )}

              {contentAfter && (
                <div data-slot='content-after'>
                  {typeof contentAfter === 'function'
                    ? contentAfter(renderProps)
                    : contentAfter}
                </div>
              )}
            </span>

            <div
              aria-hidden={!statusProps.isPending || undefined}
              className='vsc-ButtonPending'
            >
              <Loader />
            </div>
          </>
        )
      })}
    </AriaButton.Button>
  )
}

export type IconButtonProps = OmitStrict<
  ButtonProps,
  | 'labelAlign'
  | 'contentWidth'
  | 'iconBefore'
  | 'contentBefore'
  | 'iconAfter'
  | 'contentAfter'
> &
  WithAriaLabelling & {
    children: ButtonProps['iconBefore']
    isCompact?: boolean
  }

export function IconButton({
  children,
  className,
  isCompact = false,
  ...otherProps
}: IconButtonProps) {
  return (
    <Button
      className={clsx(
        'vsc-IconButton',
        className,
        isCompact && 'focus-indicator-before'
      )}
      {...otherProps}
      data-compact={isCompact || undefined}
      iconBefore={children}
    />
  )
}

export type ButtonGroupProps = React.ComponentProps<'div'> & {
  orientation?: 'horizontal' | 'vertical'
}

export function ButtonGroup({
  children,
  className,
  orientation = 'horizontal',
  ...otherProps
}: ButtonGroupProps) {
  return (
    <div
      className={clsx('vsc-ButtonGroup', className)}
      {...otherProps}
      data-orientation={orientation}
      role='group'
    >
      {children}
    </div>
  )
}

type AriaLinkChildren = AriaLink.LinkProps['children']

export type ButtonLinkProps = OmitStrict<
  React.ComponentProps<typeof AriaLink.Link>,
  'className' | 'style'
> &
  ThemeVariants<'Button'> & {
    className?: string
    style?: React.CSSProperties
    labelAlign?: 'start' | 'end' | 'center' | 'true-center'
    contentWidth?: 'fit' | 'full'
    contentBefore?: AriaLinkChildren
    iconBefore?: AriaLinkChildren
    iconAfter?: AriaLinkChildren
    contentAfter?: AriaLinkChildren
  }

export function ButtonLink(props: ButtonLinkProps) {
  const {
    children,
    className,
    labelAlign = 'center',
    contentWidth = 'fit',
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Button')

  const groupContext = useButtonGroupContext()

  const statusProps = getStatusProps({
    isDisabled: groupContext.isDisabled ?? props.isDisabled,
    isSoftDisabled: false,
    isPending: false,
  })

  return (
    <AriaLink.Link
      className={clsx('vsc-Button focus-indicator', className)}
      {...otherProps}
      {...statusProps}
      {...variantDomProps}
      {...groupContext.domProps}
      data-content-width={contentWidth}
      data-label-align={labelAlign}
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <>
            <span className='vsc-ButtonContent'>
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

              {children && <span className='vsc-ButtonLabel'>{children}</span>}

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
          </>
        )
      })}
    </AriaLink.Link>
  )
}

export type IconButtonLinkProps = OmitStrict<
  ButtonLinkProps,
  | 'labelAlign'
  | 'contentWidth'
  | 'iconBefore'
  | 'contentBefore'
  | 'iconAfter'
  | 'contentAfter'
> &
  WithAriaLabelling & {
    isCompact?: boolean
  }

export function IconButtonLink({
  children,
  className,
  isCompact = false,
  ...otherProps
}: IconButtonLinkProps) {
  return (
    <ButtonLink
      className={clsx(
        'vsc-IconButton',
        className,
        isCompact && 'focus-indicator-before'
      )}
      {...otherProps}
      data-compact={isCompact || undefined}
      iconBefore={children}
    />
  )
}
