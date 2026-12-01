import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCollection from 'react-aria-components/Collection'
import * as AriaHeader from 'react-aria-components/Header'
import * as AriaMenu from 'react-aria-components/Menu'
import * as AriaText from 'react-aria-components/Text'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Keyboard } from 'visualsonata:ui/keyboard/keyboard.tsx'
import {
  PopoverContent,
  type PopoverContentProps,
} from 'visualsonata:ui/popover/popover.tsx'
import {
  type OmitStrict,
  type SelectionMode,
  type ThemeVariants,
  type WithAriaLabelling,
  type WithNormalizedSelection,
  composeRenderProps,
  getSelectionProps,
  getStatusProps,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export {
  SubmenuTrigger,
  type SubmenuTriggerProps,
} from 'react-aria-components/Menu'

export type MenuTriggerProps = OmitStrict<
  AriaMenu.MenuTriggerProps,
  'trigger'
> & {
  trigger?: 'press' | 'longPress'
}

export function MenuTrigger(props: MenuTriggerProps) {
  return <AriaMenu.MenuTrigger {...props} />
}

export type MenuPopoverContentProps = OmitStrict<
  PopoverContentProps,
  'withArrow'
>

export function MenuPopoverContent({
  className,
  ...otherProps
}: MenuPopoverContentProps) {
  return (
    <PopoverContent
      className={clsx('vsc-MenuPopoverContent', className)}
      {...otherProps}
    />
  )
}

export type MenuProps<
  T extends object,
  Mode extends SelectionMode = 'none',
> = WithNormalizedSelection<
  OmitStrict<
    React.ComponentProps<typeof AriaMenu.Menu<T>>,
    'className' | 'style'
  >,
  Mode
> & {
  className?: string
  style?: React.CSSProperties
}

export function Menu<T extends object, Mode extends SelectionMode = 'none'>(
  props: MenuProps<T, Mode>
) {
  const { className, ...otherProps } = props

  const selectionProps = getSelectionProps(props)

  return (
    <AriaMenu.Menu
      className={clsx('vsc-Menu', className)}
      {...otherProps}
      {...selectionProps}
    />
  )
}

export type MenuSectionProps<
  T extends object,
  Mode extends SelectionMode = 'none',
> = WithNormalizedSelection<
  React.ComponentProps<typeof AriaMenu.MenuSection<T>>,
  Mode
> &
  (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  )

export function MenuSection<
  T extends object,
  Mode extends SelectionMode = 'none',
>(props: MenuSectionProps<T, Mode>) {
  const { children, className, label, items, ...otherProps } = props

  let childrenToRender

  if (items && typeof children === 'function') {
    childrenToRender = (
      <AriaCollection.Collection items={items}>
        {children}
      </AriaCollection.Collection>
    )
  } else if (typeof children !== 'function') {
    childrenToRender = children
  }

  const selectionProps = getSelectionProps(props)

  return (
    <AriaMenu.MenuSection
      className={clsx('vsc-MenuSection', className)}
      {...otherProps}
      {...selectionProps}
    >
      {label && (
        <AriaHeader.Header className='vsc-MenuSectionLabel'>
          {label}
        </AriaHeader.Header>
      )}

      {childrenToRender}
    </AriaMenu.MenuSection>
  )
}

type AriaMenuItemChildren = AriaMenu.MenuItemProps['children']

export type MenuItemProps = OmitStrict<
  React.ComponentProps<typeof AriaMenu.MenuItem>,
  'className' | 'style'
> &
  ThemeVariants<'MenuItem'> & {
    className?: string
    style?: React.CSSProperties
    isSoftDisabled?: boolean
    description?: React.ReactNode
    checkIcon?: React.ReactElement<IconProps> | null
    contentBefore?: AriaMenuItemChildren
    iconBefore?: AriaMenuItemChildren
    iconAfter?: AriaMenuItemChildren
    contentAfter?: AriaMenuItemChildren
    keyboardShortcut?: React.ReactNode
  }

export function MenuItem(props: MenuItemProps) {
  const {
    children,
    className,
    description,
    checkIcon,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    keyboardShortcut,
    textValue,
    ...otherProps
  } = props

  const statusProps = getStatusProps(props)

  const variantDomProps = getVariantProps(props, 'MenuItem')

  return (
    <AriaMenu.MenuItem
      className={clsx(
        'vsc-MenuItem focus-indicator focus-indicator-inner',
        className
      )}
      {...otherProps}
      {...statusProps}
      {...variantDomProps}
      textValue={
        textValue || (typeof children === 'string' ? children : undefined)
      }
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <>
            {/* {renderProps.selectionMode === 'single' && (
            <svg
              aria-hidden
              focusable='false'
              viewBox='0 0 20 20'
              slot='check-icon'
            >
              <circle
                cx='10'
                cy='10'
                fill='currentColor'
                r='3'
              />
            </svg>
          )} */}

            {renderProps.selectionMode !== 'none' && checkIcon !== null && (
              <div className='vsc-MenuItemCheckIcon'>
                {renderProps.isSelected &&
                  (checkIcon ?? (
                    <Icon
                      className='vsc-IconChecked'
                      name='visualsonata:icon/check'
                    />
                  ))}
              </div>
            )}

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

            <AriaText.Text slot='label'>{children}</AriaText.Text>

            {description && (
              <AriaText.Text slot='description'>{description}</AriaText.Text>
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

            {keyboardShortcut && (
              <Keyboard data-slot='keyboard'>{keyboardShortcut}</Keyboard>
            )}

            {renderProps.hasSubmenu && (
              <Icon
                className='vsc-MenuSubmenuIcon'
                name='visualsonata:icon/chevron-right'
                rtl
              />
            )}
          </>
        )
      })}
    </AriaMenu.MenuItem>
  )
}
