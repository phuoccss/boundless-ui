import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaCollection from 'react-aria-components/Collection'
import * as AriaHeader from 'react-aria-components/Header'
import * as AriaListBox from 'react-aria-components/ListBox'
import * as AriaText from 'react-aria-components/Text'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  PopoverContent,
  type PopoverContentProps,
} from 'visualsonata:ui/popover/popover.tsx'
import {
  type OmitStrict,
  type WithAriaLabelling,
  composeRenderProps,
} from 'visualsonata:ui/utils/index.ts'

export type ListBoxPopoverContentProps = PopoverContentProps & {
  checkIconPosition?: 'start' | 'end'
}

export function ListBoxPopoverContent({
  className,
  checkIconPosition = 'start',
  ...otherProps
}: ListBoxPopoverContentProps) {
  return (
    <PopoverContent
      className={clsx('vsc-ListBoxPopoverContent', className)}
      {...otherProps}
      data-check-icon-position={checkIconPosition}
    />
  )
}

export type ListBoxProps<T extends object> = OmitStrict<
  React.ComponentProps<typeof AriaListBox.ListBox<T>>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function ListBox<T extends object>({
  className,
  ...otherProps
}: ListBoxProps<T>) {
  return (
    <AriaListBox.ListBox
      className={clsx('vsc-ListBox', className)}
      {...otherProps}
    />
  )
}

export type ListBoxSectionProps<T extends object> = React.ComponentProps<
  typeof AriaListBox.ListBoxSection<T>
> &
  (
    | {
        label: string
      }
    | ({
        label?: never
      } & WithAriaLabelling)
  )

export function ListBoxSection<T extends object>({
  children,
  className,
  label,
  items,
  ...otherProps
}: ListBoxSectionProps<T>) {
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

  return (
    <AriaListBox.ListBoxSection
      className={clsx('vsc-ListBoxSection', className)}
      {...otherProps}
    >
      {label && (
        <AriaHeader.Header className='vsc-ListBoxSectionLabel'>
          {label}
        </AriaHeader.Header>
      )}

      {childrenToRender}
    </AriaListBox.ListBoxSection>
  )
}

type AriaListBoxItemChildren = AriaListBox.ListBoxItemProps['children']

export type ListBoxItemProps = OmitStrict<
  React.ComponentProps<typeof AriaListBox.ListBoxItem>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
  description?: React.ReactNode
  checkIcon?: React.ReactElement<IconProps> | null
  contentBefore?: AriaListBoxItemChildren
  iconBefore?: AriaListBoxItemChildren
  iconAfter?: AriaListBoxItemChildren
  contentAfter?: AriaListBoxItemChildren
}

export function ListBoxItem({
  children,
  className,
  description,
  checkIcon,
  contentBefore,
  iconBefore,
  iconAfter,
  contentAfter,
  ...otherProps
}: ListBoxItemProps) {
  const textValue =
    otherProps.textValue ||
    (typeof children === 'string' ? children : undefined)

  return (
    <AriaListBox.ListBoxItem
      className={clsx('vsc-ListBoxItem focus-indicator', className)}
      textValue={textValue}
      {...otherProps}
    >
      {composeRenderProps(children, (children, { isSelected }) => {
        return (
          <>
            {contentBefore && (
              <div data-slot='content-before'>{contentBefore}</div>
            )}

            {iconBefore &&
              React.cloneElement(iconBefore, { 'data-slot': 'icon-before' })}

            <AriaText.Text slot='label'>{children}</AriaText.Text>

            {description && (
              <AriaText.Text slot='description'>{description}</AriaText.Text>
            )}

            <div className='vsc-ListBoxItemCheckIcon'>
              {isSelected && (
                <Icon
                  className='vsc-IconChecked'
                  name='visualsonata:icon/check'
                />
              )}
            </div>
          </>
        )
      })}
    </AriaListBox.ListBoxItem>
  )
}
