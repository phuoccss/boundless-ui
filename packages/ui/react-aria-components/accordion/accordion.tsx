import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaButton from 'react-aria-components/Button'
import * as AriaDisclosure from 'react-aria-components/Disclosure'
import * as AriaDisclosureGroup from 'react-aria-components/DisclosureGroup'
import * as AriaHeading from 'react-aria-components/Heading'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  createContextWithHook,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

const [AccordionContext, useAccordionContext] = createContextWithHook<{
  domProps: GenericVariantDomProps
}>()

export type AccordionRootProps = OmitStrict<
  AriaDisclosureGroup.DisclosureGroupProps,
  'className' | 'style'
> &
  ThemeVariants<'Accordion'> & {
    className?: string
    style?: React.CSSProperties
    variant?: 'line' | 'outline' | 'fill'
  }

export function AccordionRoot(props: AccordionRootProps) {
  const { className, variant = 'line', ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'Accordion')

  const domProps = {
    'data-variant': variant,
    ...variantDomProps,
  }

  return (
    <AccordionContext value={{ domProps }}>
      <AriaDisclosureGroup.DisclosureGroup
        className={clsx('vsc-Accordion', className)}
        {...otherProps}
        {...domProps}
      />
    </AccordionContext>
  )
}

export type AccordionItemProps = OmitStrict<
  AriaDisclosure.DisclosureProps,
  'className' | 'style' | 'isExpanded' | 'defaultExpanded'
> & {
  className?: string
  style?: React.CSSProperties
}

export function AccordionItem({
  className,
  ...otherProps
}: AccordionItemProps) {
  const rootContext = useAccordionContext()

  return (
    <AriaDisclosure.Disclosure
      className={clsx('vsc-AccordionItem', className)}
      {...otherProps}
      {...rootContext.domProps}
    />
  )
}

export type AccordionItemHeaderProps = OmitStrict<
  AriaButton.ButtonProps,
  'className' | 'style'
> & {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  icon?: React.ReactElement<IconProps>
  expandIcon?: React.ReactElement<IconProps> | null
}

export function AccordionItemHeader({
  children,
  className,
  icon,
  expandIcon,
  ...otherProps
}: AccordionItemHeaderProps) {
  const rootContext = useAccordionContext()

  return (
    <AriaHeading.Heading className='vs:display-contents'>
      <AriaButton.Button
        className={clsx('vsc-AccordionItemHeader focus-indicator', className)}
        {...otherProps}
        {...rootContext.domProps}
        slot='trigger'
      >
        {icon}

        <span className='vsc-AccordionItemHeaderLabel'>{children}</span>

        {expandIcon !== null && (
          <Icon
            className='vsc-AccordionItemHeaderExpandIcon'
            name='visualsonata:icon/chevron-down'
          />
        )}
      </AriaButton.Button>
    </AriaHeading.Heading>
  )
}

export type AccordionItemContentProps = React.ComponentProps<'div'> & {
  className?: string
  style?: React.CSSProperties
}

export function AccordionItemContent({
  children,
  className,
  ...otherProps
}: AccordionItemContentProps) {
  const rootContext = useAccordionContext()

  return (
    <AriaDisclosure.DisclosurePanel>
      <div
        className={clsx('vsc-AccordionItemContent', className)}
        {...otherProps}
        {...rootContext.domProps}
      >
        {children}
      </div>
    </AriaDisclosure.DisclosurePanel>
  )
}
