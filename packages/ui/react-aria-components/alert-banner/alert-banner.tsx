import { clsx } from 'clsx/lite'
import * as React from 'react'
import { useControlledState } from 'react-stately/useControlledState'
import {
  Button,
  ButtonGroup,
  ButtonLink,
  type ButtonLinkProps,
  type ButtonProps,
  IconButton,
} from 'visualsonata:ui/button/button.tsx'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Text } from 'visualsonata:ui/text/text.tsx'
import {
  type ThemeVariants,
  getVariantProps,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type AlertBannerProps = ThemeVariants<'AlertBanner'> &
  React.ComponentProps<'div'> & {
    children: React.ReactNode
    title?: React.ReactNode
    icon?: React.ReactElement<IconProps>
    role?: 'alert' | 'status'
    isDismissable?: boolean
    isOpen?: boolean
    onOpenChange?: (isOpen: boolean) => void
    actions?:
      | React.ReactNode
      | ((_: { dismiss: () => void }) => React.ReactNode)
    isInline?: boolean
  }

export function AlertBanner(props: AlertBannerProps) {
  const {
    children,
    title,
    icon,
    role = 'alert',
    isDismissable = false,
    isOpen,
    onOpenChange,
    actions,
    isInline,
    className,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'AlertBanner')

  const [isVisible, setIsVisible] = useControlledState(
    isOpen,
    true,
    onOpenChange
  )

  const dismiss = () => {
    setIsVisible(false)
  }

  const t = useTranslation()

  return (
    <div
      className={clsx(
        'vsc-AlertBanner',
        !isVisible && 'vs:visually-hidden',
        className
      )}
      role={role}
      {...otherProps}
      {...variantDomProps}
      data-inline={isInline || undefined}
    >
      {isVisible && (
        <>
          {icon}

          {title && <Text className='vsc-AlertBannerTitle'>{title}</Text>}

          <Text className='vsc-AlertBannerDescription'>{children}</Text>

          {actions && (
            <ButtonGroup className='vsc-AlertBannerActions'>
              {typeof actions === 'function' ? actions({ dismiss }) : actions}
            </ButtonGroup>
          )}

          {isDismissable && (
            <div>
              <IconButton
                // TODO update variant
                aria-label={t('close')}
                className='vsc-AlertBannerCloseButton'
                isCompact
                onPress={dismiss}
              >
                <Icon name='visualsonata:icon/times' />
              </IconButton>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export type AlertBannerActionButtonProps = ButtonProps

export function AlertBannerActionButton(props: AlertBannerActionButtonProps) {
  return (
    <Button
      // TODO update variant
      {...props}
    />
  )
}

export type AlertBannerActionLinkProps = ButtonLinkProps

export function AlertBannerActionLink(props: AlertBannerActionLinkProps) {
  return (
    <ButtonLink
      // TODO update variant
      {...props}
    />
  )
}
