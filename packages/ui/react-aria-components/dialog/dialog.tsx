import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaDialog from 'react-aria-components/Dialog'
import * as AriaHeading from 'react-aria-components/Heading'
import * as AriaModal from 'react-aria-components/Modal'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import {
  LabelledDialog,
  useLabelledDialogContext,
} from 'visualsonata:ui/internal/labelled-dialog/labelled-dialog.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getVariantProps,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export {
  DialogTrigger,
  type DialogTriggerProps,
} from 'react-aria-components/Dialog'

export type DialogProps = OmitStrict<
  React.ComponentProps<typeof AriaModal.ModalOverlay>,
  'children' | 'className' | 'style'
> &
  ThemeVariants<'Dialog'> & {
    children: AriaDialog.DialogProps['children']
    className?: string
    style?: React.CSSProperties
    size?: 'sm' | 'md' | 'lg' | 'full' | 'fill'
    role?: AriaDialog.DialogProps['role']
    a11yLabel?: string
  }

export function Dialog(props: DialogProps) {
  const {
    children,
    className,
    style,
    role = 'dialog',
    size = 'md',
    a11yLabel,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Dialog')

  return (
    <AriaModal.ModalOverlay
      className='vsc-DialogContainer'
      isDismissable={role === 'dialog'}
      {...otherProps}
      {...variantDomProps}
      data-animate
      data-size={size}
    >
      <AriaModal.Modal
        className='vsc-Dialog'
        isDismissable={role === 'dialog'}
        {...otherProps}
        data-animate
        data-size={size}
      >
        <LabelledDialog
          a11yLabel={a11yLabel}
          className={className}
          role={role}
          style={style}
        >
          {children}
        </LabelledDialog>
      </AriaModal.Modal>
    </AriaModal.ModalOverlay>
  )
}

export type DialogDismissButtonProps = {
  className?: string
  style?: React.CSSProperties
}

export function DialogDismissButton({
  className,
  ...otherProps
}: DialogDismissButtonProps) {
  const t = useTranslation()

  return (
    <IconButton
      // TODO update variant
      aria-label={t('close')}
      className={clsx('vsc-DialogDismissButton', className)}
      isCompact
      slot='close'
      {...otherProps}
    >
      <Icon name='visualsonata:icon/times' />
    </IconButton>
  )
}

export type DialogTitleProps = React.ComponentProps<typeof AriaHeading.Heading>

export function DialogTitle({ className, ...otherProps }: DialogTitleProps) {
  const { a11yLabel } = useLabelledDialogContext()

  return (
    <AriaHeading.Heading
      className={clsx('vsc-DialogTitle', className)}
      slot={a11yLabel ? undefined : 'title'}
      {...otherProps}
      aria-hidden={a11yLabel ? true : undefined}
    />
  )
}
