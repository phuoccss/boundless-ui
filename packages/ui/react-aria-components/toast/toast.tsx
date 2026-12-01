import * as React from 'react'
import * as AriaText from 'react-aria-components/Text'
import * as AriaToast from 'react-aria-components/Toast'
import type { QueuedToast } from 'react-stately/useToastState'
import {
  Button,
  ButtonGroup,
  ButtonLink,
  type ButtonLinkProps,
  type ButtonProps,
  IconButton,
} from 'visualsonata:ui/button/button.tsx'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type ThemeVariants,
  getVariantProps,
  useId,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type ToastProps = ThemeVariants<'Toast'> & {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactElement<IconProps>
  isDismissable?: boolean
  actions?: React.ReactNode | ((_: { dismiss: () => void }) => React.ReactNode)
  isInline?: boolean
}

const toastQueue = new AriaToast.UNSTABLE_ToastQueue<ToastProps>()

// action: do sth and close?
// TODO reference rac doc

export const toast = {
  add: ({
    duration = 5000,
    onClose,
    ...otherProps
  }: ToastProps & {
    duration?: number
    onClose?: () => void
  }) => {
    return toastQueue.add(otherProps, { onClose, timeout: duration })
  },
}

export type ToasterProps = {
  placement?: 'top' | 'top end' | 'bottom' | 'bottom end'
  a11yLabel?: string
}

export function Toaster({ placement = 'bottom end', a11yLabel }: ToasterProps) {
  const labelId = useId()

  // const subscribe = React.useCallback(
  //   (fn: () => void) => toastQueue.subscribe(fn),
  //   []
  // )
  // const getSnapshot = React.useCallback(() => toastQueue.visibleToasts, [])
  // const visibleToasts = React.useSyncExternalStore(
  //   subscribe,
  //   getSnapshot,
  //   getSnapshot
  // )

  // console.log(visibleToasts.length)
  const [x, y] = placement.split(' ')

  return (
    <>
      {a11yLabel && (
        <span
          className='vs:visually-hidden'
          id={labelId}
        >
          {a11yLabel}
        </span>
      )}

      <AriaToast.UNSTABLE_ToastRegion
        aria-labelledby={a11yLabel ? labelId : undefined}
        className='vsc-ToastList'
        data-placement-x={x}
        data-placement-y={y}
        queue={toastQueue}
      >
        {({ toast }) => {
          return <Toast {...toast} />
        }}
      </AriaToast.UNSTABLE_ToastRegion>
    </>
  )
}

function Toast(props: QueuedToast<ToastProps>) {
  const {
    title,
    description,
    icon,
    isDismissable = true,
    actions,
    isInline,
    ...otherProps
  } = props.content

  const variantDomProps = getVariantProps(props.content, 'Toast')

  const dismiss = () => {
    toastQueue.close(props.key)
  }

  const t = useTranslation()

  return (
    <AriaToast.UNSTABLE_Toast toast={props}>
      <div
        className='vsc-Toast'
        {...otherProps}
        {...variantDomProps}
        data-inline={isInline || undefined}
      >
        {icon}

        <AriaToast.UNSTABLE_ToastContent style={{ display: 'contents' }}>
          <AriaText.Text slot='title'>{title}</AriaText.Text>

          {description && (
            <AriaText.Text slot='description'>{description}</AriaText.Text>
          )}
        </AriaToast.UNSTABLE_ToastContent>

        {actions && (
          <ButtonGroup className='vsc-ToastActions'>
            {typeof actions === 'function' ? actions({ dismiss }) : actions}
          </ButtonGroup>
        )}

        {isDismissable && (
          <div>
            <IconButton
              // TODO update variant
              aria-label={t('close')}
              onPress={dismiss}
              slot='close'
            >
              <Icon name='visualsonata:icon/times' />
            </IconButton>
          </div>
        )}
      </div>
    </AriaToast.UNSTABLE_Toast>
  )
}

export type ToastActionButtonProps = ButtonProps

export function ToastActionButton(props: ToastActionButtonProps) {
  return (
    <Button
      // TODO update variant
      {...props}
    />
  )
}

export type ToastActionLinkProps = ButtonLinkProps

export function ToastActionLink(props: ToastActionLinkProps) {
  return (
    <ButtonLink
      // TODO update variant
      {...props}
    />
  )
}
