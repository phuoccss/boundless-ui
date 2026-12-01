import {
  AnimatePresence,
  type PanInfo,
  type Transition,
  animate,
  motion,
  useMotionValue,
} from 'motion/react'
import * as React from 'react'
import * as AriaDialog from 'react-aria-components/Dialog'
import * as AriaModal from 'react-aria-components/Modal'
import { useControlledState } from 'react-stately/useControlledState'
import { LabelledDialog } from 'visualsonata:ui/internal/labelled-dialog/labelled-dialog.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getVariantProps,
  useLocale,
} from 'visualsonata:ui/utils/index.ts'

export {
  DialogTrigger as DrawerTrigger,
  type DialogTriggerProps as DrawerTriggerProps,
} from 'react-aria-components/Dialog'

export {
  DialogDismissButton as DrawerDismissButton,
  type DialogDismissButtonProps as DrawerDismissButtonProps,
  DialogTitle as DrawerTitle,
  type DialogTitleProps as DrawerTitleProps,
} from 'visualsonata:ui/dialog/dialog.tsx'

type Placement = 'top' | 'bottom' | 'left' | 'right'

export type DrawerProps = OmitStrict<
  React.ComponentProps<typeof AriaModal.ModalOverlay>,
  'children' | 'className' | 'style'
> &
  ThemeVariants<'Drawer'> & {
    children: AriaDialog.DialogProps['children']
    className?: string
    style?: React.CSSProperties
    size?: 'sm' | 'md' | 'lg' | 'full' | 'fit'
    role?: AriaDialog.DialogProps['role']
    a11yLabel?: string
    placement?: Placement | 'start' | 'end'
  }

export function Drawer(props: DrawerProps) {
  const {
    children,
    className,
    style,
    role = 'dialog',
    size = 'fit',
    placement = 'bottom',
    a11yLabel,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Drawer')

  const { direction } = useLocale()

  let drawerPlacement

  if (direction === 'rtl') {
    drawerPlacement = placement
      .replace('start', 'right')
      .replace('end', 'left') as Placement
  } else {
    drawerPlacement = placement
      .replace('start', 'left')
      .replace('end', 'right') as Placement
  }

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
        className='vsc-Drawer'
        isDismissable={role === 'dialog'}
        {...otherProps}
        {...variantDomProps}
        data-animate
        data-placement={drawerPlacement}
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

const MotionModalOverlay = /*#__PURE__*/ motion.create(AriaModal.ModalOverlay)

const MotionModal = /*#__PURE__*/ motion.create(AriaModal.Modal)

const SWIPE_CONSTANTS = {
  placement: {
    top: {
      axis: 'y',
      direction: -1,
      dragContraintSide: 'bottom',
    },
    bottom: {
      axis: 'y',
      direction: 1,
      dragContraintSide: 'top',
    },
    left: {
      axis: 'x',
      direction: -1,
      dragContraintSide: 'right',
    },
    right: {
      axis: 'x',
      direction: 1,
      dragContraintSide: 'left',
    },
  },
} as const

type SwipeSettings = {
  staticTransition: Transition
  resetAnimation: Transition
  shouldSwipe: (
    info: {
      axis: 'x' | 'y'
      distance: number
      speed: number
      screenSwipeRatio: number
    },
    panInfo: PanInfo
  ) => boolean
}

const SWIPE_SETTINGS: SwipeSettings = {
  staticTransition: {
    duration: 0.5,
    ease: [0.32, 0.72, 0, 1],
  },
  resetAnimation: {
    type: 'inertia',
    bounceStiffness: 300,
    bounceDamping: 40,
    timeConstant: 300,
    min: 0,
    max: 0,
  },
  shouldSwipe: ({ speed, screenSwipeRatio }) => {
    const SPEED_THRESHOLD = 300

    const SCREEN_SWIPE_RATIO_THRESHOLD = 0.75

    return (
      speed > SPEED_THRESHOLD || screenSwipeRatio > SCREEN_SWIPE_RATIO_THRESHOLD
    )
  },
}

export type SwipeableDrawerProps = OmitStrict<
  DrawerProps,
  'onAnimationStart'
> & {
  swipeSettings?: SwipeSettings
}

export function SwipeableDrawer(props: SwipeableDrawerProps) {
  const {
    children,
    className,
    style,
    role = 'dialog',
    size = 'fit',
    placement = 'bottom',
    a11yLabel,
    isOpen,
    defaultOpen,
    onOpenChange,
    swipeSettings = SWIPE_SETTINGS,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Drawer')

  const contextState = React.use(AriaDialog.OverlayTriggerStateContext)

  const localState = useControlledState(
    isOpen || false,
    defaultOpen || false,
    onOpenChange
  )

  const state =
    isOpen != null || defaultOpen != null || !contextState
      ? { isOpen: localState[0], setOpen: localState[1] }
      : { isOpen: contextState.isOpen, setOpen: contextState.setOpen }

  const { direction } = useLocale()

  let drawerPlacement

  if (direction === 'rtl') {
    drawerPlacement = placement
      .replace('start', 'right')
      .replace('end', 'left') as Placement
  } else {
    drawerPlacement = placement
      .replace('start', 'left')
      .replace('end', 'right') as Placement
  }

  const {
    axis,
    direction: swipeDirection,
    dragContraintSide,
  } = SWIPE_CONSTANTS.placement[drawerPlacement]

  const initialTranslate = swipeDirection === -1 ? '-100%' : '100%'

  const translate = useMotionValue(initialTranslate)

  return (
    <AnimatePresence>
      {state.isOpen && (
        <MotionModalOverlay
          animate={{ opacity: 1 }}
          className='vsc-DialogContainer'
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          isDismissable={role === 'dialog'}
          isOpen
          onOpenChange={state.setOpen}
          transition={swipeSettings.staticTransition}
          {...otherProps}
          {...variantDomProps}
          data-size={size}
        >
          <MotionModal
            animate={{ [axis]: '0%' }}
            className='vsc-Drawer'
            isDismissable={role === 'dialog'}
            {...otherProps}
            {...variantDomProps}
            data-placement={drawerPlacement}
            data-size={size}
            drag={axis}
            dragConstraints={{ [dragContraintSide]: 0 }}
            exit={{ [axis]: initialTranslate }}
            initial={{ [axis]: initialTranslate }}
            onDragEnd={(_, panInfo) => {
              const distance = Math.abs(panInfo.offset[axis])

              if (
                swipeSettings.shouldSwipe(
                  {
                    axis,
                    distance,
                    speed: Math.abs(panInfo.velocity[axis]),
                    screenSwipeRatio:
                      distance /
                      (axis === 'y' ? window.innerHeight : window.innerWidth),
                  },
                  panInfo
                )
              ) {
                state.setOpen(false)
              } else {
                animate(translate, '0%', swipeSettings.resetAnimation)
              }
            }}
            style={{ [axis]: translate }}
            transition={swipeSettings.staticTransition}
          >
            <LabelledDialog
              a11yLabel={a11yLabel}
              className={className}
              role={role}
              style={style}
            >
              {children}
            </LabelledDialog>
          </MotionModal>
        </MotionModalOverlay>
      )}
    </AnimatePresence>
  )
}
