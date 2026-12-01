import type { Key, Orientation } from '@react-types/shared'
import { clsx } from 'clsx/lite'
import {
  type HTMLMotionProps,
  type MotionValue,
  type PanInfo,
  type ValueAnimationTransition,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react'
import * as React from 'react'
import * as AriaSelectionIndicator from 'react-aria-components/SelectionIndicator'
import * as AriaSeparator from 'react-aria-components/Separator'
import * as AriaTabs from 'react-aria-components/Tabs'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  composeRenderProps,
  createContextWithHook,
  getVariantProps,
  mergeRefs,
  useLocale,
  useObjectRef,
  useResizeObserver,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

const CONSTANTS = {
  scrollSettings: {
    scrollBy: 100,
  } satisfies ScrollSettings,
  byOrientation: {
    horizontal: {
      scrollProperty: 'left',
      currentScroll: 'scrollLeft',
      scrollSize: 'scrollWidth',
      clientSize: 'clientWidth',
      offsetSize: 'offsetWidth',
      backwardDirection: 'left',
      forwardDirection: 'right',
      scrollButtonSize: 'width',
      offsetPosition: 'offsetLeft',
      axis: 'x',
      dragContraints: { left: 0, right: 0 },
      tabIndicatorSize: 'inlineSize',
    },
    vertical: {
      scrollProperty: 'top',
      currentScroll: 'scrollTop',
      scrollSize: 'scrollHeight',
      clientSize: 'clientHeight',
      offsetSize: 'offsetHeight',
      backwardDirection: 'top',
      forwardDirection: 'bottom',
      scrollButtonSize: 'height',
      offsetPosition: 'offsetTop',
      axis: 'y',
      dragContraints: { top: 0, bottom: 0 },
      tabIndicatorSize: 'blockSize',
    },
  },
} as const

const [TabsContext, useTabsContext] = createContextWithHook<{
  orientation: Orientation
  tabIndicator: React.ReactElement<TabIndicatorProps>
  domProps: GenericVariantDomProps
}>()

type ScrollToSelectedTabPanel = (key: Key) => void

export type TabsProps = OmitStrict<
  React.ComponentProps<typeof AriaTabs.Tabs>,
  'className' | 'style' | 'orientation'
> &
  ThemeVariants<'Tabs'> & {
    className?: string
    style?: React.CSSProperties
    placement?: 'top' | 'bottom' | 'start' | 'end'
    variant?: 'line' | 'folder'
    tabIndicator?: React.ReactElement<TabIndicatorProps>
    scrollToSelectedTabPanel?: ScrollToSelectedTabPanel
  }

export function Tabs(props: TabsProps) {
  const locale = useLocale()

  const {
    className,
    placement = 'top',
    variant = 'line',
    tabIndicator,
    onSelectionChange,
    scrollToSelectedTabPanel,
    ref: providedRef,
    ...otherProps
  } = props

  const tabsRef = React.useRef<HTMLDivElement>(null)

  const combinedTabsRef = useObjectRef(
    React.useMemo(() => {
      return mergeRefs(tabsRef, providedRef)
    }, [providedRef])
  )

  const orientation =
    placement === 'top' || placement === 'bottom' ? 'horizontal' : 'vertical'

  const defaultScrollToSelectedTabPanel = React.useCallback(() => {
    const tabsElement = combinedTabsRef.current!

    const tabPanelList = tabsElement.querySelector(
      '.vsc-TabPanelList'
    ) as HTMLDivElement | null

    const currentTabPanel = tabsElement.querySelector(
      '[role="tabpanel"]'
    ) as HTMLDivElement | null

    if (!tabPanelList || !currentTabPanel) {
      return
    }

    const { offsetPosition, currentScroll } =
      CONSTANTS.byOrientation[orientation]

    tabPanelList[currentScroll] = currentTabPanel[offsetPosition]
  }, [orientation, combinedTabsRef]) satisfies ScrollToSelectedTabPanel

  useResizeObserver({
    ref: combinedTabsRef,
    onResize: defaultScrollToSelectedTabPanel,
  })

  React.useLayoutEffect(() => {
    defaultScrollToSelectedTabPanel()
  }, [locale.direction, defaultScrollToSelectedTabPanel])

  const scrollToSelectedTabPanelFn =
    scrollToSelectedTabPanel ?? defaultScrollToSelectedTabPanel

  const handleSelectionChange = (key: Key) => {
    onSelectionChange?.(key)

    // ? necessary when shouldForceMount is true
    requestAnimationFrame(() => {
      scrollToSelectedTabPanelFn(key)
    })
  }

  const variantDomProps = getVariantProps(props, 'Tabs')

  const domProps = {
    'data-placement': placement,
    'data-variant': variant,
    ...variantDomProps,
  }

  return (
    <AriaSeparator.SeparatorContext value={{ orientation }}>
      <TabsContext
        value={{
          orientation,
          tabIndicator: tabIndicator ?? (
            <TabIndicator position={variant === 'line' ? 'end' : 'start'} />
          ),
          domProps,
        }}
      >
        <AriaTabs.Tabs
          ref={combinedTabsRef}
          className={clsx('vsc-Tabs', className)}
          {...otherProps}
          {...domProps}
          onSelectionChange={handleSelectionChange}
          orientation={orientation}
        />
      </TabsContext>
    </AriaSeparator.SeparatorContext>
  )
}

type ScrollSettings = {
  scrollBy: number
}

export type TabListProps<T> = OmitStrict<
  React.ComponentProps<typeof AriaTabs.TabList<T>>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
  justify?: 'start' | 'center' | 'end' | 'stretch'
  contentBefore?: React.ReactNode
  contentAfter?: React.ReactNode
}

export function TabList<T extends object>({
  className,
  justify = 'start',
  contentBefore,
  contentAfter,
  ...otherProps
}: TabListProps<T>) {
  const rootContext = useTabsContext()

  return (
    <div
      className={clsx('vsc-TabList', className)}
      {...rootContext.domProps}
      data-justify={justify}
    >
      {contentBefore && <div data-slot='content-before'>{contentBefore}</div>}

      <AriaTabs.TabList {...otherProps} />

      {contentAfter && <div data-slot='content-after'>{contentAfter}</div>}
    </div>
  )
}

export type TabListScrollerProps = React.ComponentProps<'div'> & {
  scrollSettings?: ScrollSettings
}

export function TabListScroller({
  className,
  scrollSettings = CONSTANTS.scrollSettings,
  ...otherProps
}: TabListScrollerProps) {
  const rootContext = useTabsContext()

  const { orientation } = rootContext

  const directionVector = useLocale().direction === 'rtl' ? -1 : 1

  const scrollDirectionVector =
    orientation === 'horizontal' ? directionVector : 1

  const { scrollProperty, currentScroll, scrollSize, clientSize } =
    CONSTANTS.byOrientation[orientation]

  const [isScrollable, setIsScrollable] = React.useState(false)

  const [isMinScroll, setIsMinScroll] = React.useState(true)

  const [isMaxScroll, setIsMaxScroll] = React.useState(false)

  const scrollerRef = React.useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    setIsMinScroll(scrollerRef.current![currentScroll] === 0)

    setIsMaxScroll(
      scrollerRef.current![currentScroll] * scrollDirectionVector >=
        scrollerRef.current![scrollSize] - scrollerRef.current![clientSize] - 2
    )
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.currentTarget.scrollBy({
      [scrollProperty]: e.deltaY * scrollDirectionVector,
      behavior: 'smooth',
    })
  }

  useResizeObserver({
    ref: scrollerRef,
    onResize: () => {
      setIsScrollable(
        scrollerRef.current![scrollSize] > scrollerRef.current![clientSize]
      )

      handleScroll()
    },
  })

  const scrollBackward = () => {
    return scrollerRef.current!.scrollBy({
      [scrollProperty]: -1 * scrollSettings.scrollBy * scrollDirectionVector,
      behavior: 'smooth',
    })
  }

  const scrollForward = () => {
    return scrollerRef.current!.scrollBy({
      [scrollProperty]: scrollSettings.scrollBy * scrollDirectionVector,
      behavior: 'smooth',
    })
  }

  const tabListState = React.use(AriaTabs.TabListStateContext)

  React.useEffect(() => {
    const scroller = scrollerRef.current

    if (!scroller) {
      return
    }

    const currentTab = scroller.querySelector(
      '[role="tab"][aria-selected="true"]'
    )

    if (!currentTab) {
      return
    }

    const scrollButton = scroller
      .closest('.vsc-Tabs')!
      .querySelector('.vsc-TabListScrollButton') as HTMLButtonElement

    if (!scrollButton) {
      return
    }

    const scrollerBox = scroller.getBoundingClientRect()

    const scrollButtonBox = scrollButton.getBoundingClientRect()

    const currentTabBox = currentTab.getBoundingClientRect()

    const {
      currentScroll,
      backwardDirection,
      forwardDirection,
      scrollButtonSize,
      scrollProperty,
    } = CONSTANTS.byOrientation[orientation]

    if (
      currentTabBox[backwardDirection] <
      scrollerBox[backwardDirection] + scrollButtonBox[scrollButtonSize]
    ) {
      scroller.scrollTo({
        [scrollProperty]:
          scroller[currentScroll] +
          currentTabBox[backwardDirection] -
          scrollerBox[backwardDirection],
        behavior: 'smooth',
      })

      return
    }

    if (
      currentTabBox[forwardDirection] >
      scrollerBox[forwardDirection] - scrollButtonBox[scrollButtonSize]
    ) {
      scroller.scrollTo({
        [scrollProperty]:
          scroller[currentScroll] +
          currentTabBox[forwardDirection] -
          scrollerBox[forwardDirection],
        behavior: 'smooth',
      })
    }
  }, [tabListState?.selectedKey, orientation])

  const t = useTranslation()

  return (
    <div
      className={clsx('vsc-TabListScroller', className)}
      {...rootContext.domProps}
    >
      {isScrollable && (
        <div
          aria-hidden
          className='vs:display-contents'
        >
          {orientation === 'horizontal' ? (
            <IconButton
              // TODO update variant
              aria-label={t('scroll_backward')}
              className='vsc-TabListScrollButton'
              excludeFromTabOrder
              isDisabled={isMinScroll}
              onPress={scrollBackward}
              style={{ borderRadius: 0 }}
            >
              <Icon
                name='visualsonata:icon/chevron-left'
                rtl
              />
            </IconButton>
          ) : (
            <IconButton
              // TODO update variant
              aria-label={t('scroll_backward')}
              className='vsc-TabListScrollButton'
              excludeFromTabOrder
              isDisabled={isMinScroll}
              onPress={scrollBackward}
              style={{ borderRadius: 0 }}
            >
              <Icon name='visualsonata:icon/chevron-up' />
            </IconButton>
          )}
        </div>
      )}

      <div
        ref={scrollerRef}
        className='vsc-TabListScroller'
        onScroll={handleScroll}
        onWheel={handleWheel}
        tabIndex={-1}
        {...otherProps}
      />

      {isScrollable && (
        <div
          aria-hidden
          className='vs:display-contents'
        >
          {orientation === 'horizontal' ? (
            <IconButton
              // TODO update variant
              aria-label={t('scroll_forward')}
              className='vsc-TabListScrollButton'
              excludeFromTabOrder
              isDisabled={isMaxScroll}
              onPress={scrollForward}
              style={{ borderRadius: 0 }}
            >
              <Icon
                name='visualsonata:icon/chevron-right'
                rtl
              />
            </IconButton>
          ) : (
            <IconButton
              // TODO update variant
              aria-label={t('scroll_forward')}
              className='vsc-TabListScrollButton'
              excludeFromTabOrder
              isDisabled={isMaxScroll}
              onPress={scrollForward}
              style={{ borderRadius: 0 }}
            >
              <Icon name='visualsonata:icon/chevron-down' />
            </IconButton>
          )}
        </div>
      )}
    </div>
  )
}

type AriaTabChildren = AriaTabs.TabProps['children']

export type TabProps = OmitStrict<
  React.ComponentProps<typeof AriaTabs.Tab>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
  labelAlign?: 'start' | 'center' | 'end'
  contentWidth?: 'fit' | 'full'
  iconTop?: AriaTabChildren
  contentBefore?: AriaTabChildren
  iconBefore?: AriaTabChildren
  iconAfter?: AriaTabChildren
  contentAfter?: AriaTabChildren
}

export function Tab(props: TabProps) {
  const rootContext = useTabsContext()

  const {
    children,
    className,
    labelAlign = 'center',
    contentWidth = 'fit',
    iconTop,
    contentBefore,
    iconBefore,
    iconAfter,
    contentAfter,
    ...otherProps
  } = props

  return (
    <AriaTabs.Tab
      className={clsx('vsc-Tab focus-indicator', className)}
      {...otherProps}
      {...rootContext.domProps}
      data-content-width={contentWidth}
      data-label-align={labelAlign}
    >
      {composeRenderProps(children, (children, renderProps) => {
        return (
          <>
            <span className='vsc-TabContent'>
              {iconTop &&
                React.cloneElement(
                  (typeof iconTop === 'function'
                    ? iconTop(renderProps)
                    : iconTop) as React.ReactElement<IconProps>,
                  { 'data-slot': 'icon-top' }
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

              {children && <span className='vsc-TabLabel'>{children}</span>}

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

            {rootContext.tabIndicator}
          </>
        )
      })}
    </AriaTabs.Tab>
  )
}

export type TabIndicatorProps = OmitStrict<
  React.ComponentProps<typeof AriaSelectionIndicator.SelectionIndicator>,
  'children'
> & {
  className?: string
  position?: 'start' | 'end'
  transition?: 'smooth' | 'none'
  // matchContent?: boolean
}

export function TabIndicator({
  className,
  position = 'end',
  transition = 'smooth',
  // matchContent = true,
  ...otherProps
}: TabIndicatorProps) {
  const rootContext = useTabsContext()

  return (
    <AriaSelectionIndicator.SelectionIndicator
      className={clsx('vsc-TabIndicator', className)}
      {...otherProps}
      {...rootContext.domProps}
      data-transition={transition}
      // data-match-content={matchContent || undefined}
    >
      <div
        className='vsc-TabIndicatorLine'
        data-position={position}
      />
    </AriaSelectionIndicator.SelectionIndicator>
  )
}

const [TabPanelContext, useTabPanelContext] = createContextWithHook<{
  shouldForceMount: boolean
}>({
  shouldForceMount: false,
})

export type TabPanelListProps<T extends object> = React.ComponentProps<
  typeof AriaTabs.TabPanels<T>
> & {
  shouldForceMount?: boolean
}

export function TabPanelList<T extends object>({
  className,
  shouldForceMount = false,
  ...otherProps
}: TabPanelListProps<T>) {
  const rootContext = useTabsContext()

  return (
    <TabPanelContext value={{ shouldForceMount }}>
      <AriaTabs.TabPanels
        className={clsx('vsc-TabPanelList', className)}
        {...otherProps}
        {...rootContext.domProps}
      />
    </TabPanelContext>
  )
}

export type TabPanelProps = OmitStrict<
  React.ComponentProps<typeof AriaTabs.TabPanel>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TabPanel({
  className,
  shouldForceMount,
  ...otherProps
}: TabPanelProps) {
  const rootContext = useTabsContext()

  const tabPanelContext = useTabPanelContext()

  return (
    <AriaTabs.TabPanel
      className={clsx(
        'vsc-TabPanel focus-indicator focus-indicator-inner',
        className
      )}
      {...otherProps}
      {...rootContext.domProps}
      shouldForceMount={tabPanelContext.shouldForceMount ?? shouldForceMount}
    />
  )
}

type SwipeSettings = {
  transition: ValueAnimationTransition<number>
  shouldSwipe: (
    info: {
      axis: 'x' | 'y'
      distance: number
      speed: number
      visibleTabPanelRatio: number
    },
    panInfo: PanInfo
  ) => boolean
}

const SWIPE_SETTINGS: SwipeSettings = {
  transition: { type: 'tween', duration: 0.2, ease: 'easeInOut' },
  shouldSwipe: ({ distance, speed, visibleTabPanelRatio }) => {
    const BASE_SPEED_THRESHOLD = 300

    const SPEED_THRESHOLD = BASE_SPEED_THRESHOLD * Math.max(1, distance / 300)

    const VISIBLE_TAB_PANEL_RATIO_THRESHOLD = 0.5

    return (
      speed > SPEED_THRESHOLD ||
      visibleTabPanelRatio > VISIBLE_TAB_PANEL_RATIO_THRESHOLD
    )
  },
}

type DragHandler = (params: {
  panInfo: PanInfo
  tabListState: React.ContextType<typeof AriaTabs.TabListStateContext>
}) => void

const [AnimatedTabsContext, useAnimatedTabsContext] = createContextWithHook<{
  tabPanelList: {
    handleDrag: DragHandler
    handleDragEnd: DragHandler
  }
  tabIndicatorState: {
    isSwiping: boolean
    position: MotionValue<number>
    size: MotionValue<number>
  }
}>()

export type AnimatedTabsProps = TabsProps & {
  swipeSettings?: SwipeSettings
}

export function AnimatedTabs(props: AnimatedTabsProps) {
  const {
    className,
    placement,
    variant,
    swipeSettings = SWIPE_SETTINGS,
    tabIndicator,
    ref: providedRef,
    ...otherProps
  } = props

  const orientation =
    placement === 'top' || placement === 'bottom' ? 'horizontal' : 'vertical'

  const tabsRef = React.useRef<HTMLDivElement>(null)

  const combinedTabsRef = useObjectRef(
    React.useMemo(() => {
      return mergeRefs(tabsRef, providedRef)
    }, [providedRef])
  )

  const directionVector = useLocale().direction === 'rtl' ? -1 : 1

  const scrollDirectionVector =
    orientation === 'horizontal' ? directionVector : 1

  const [isSwiping, setIsSwiping] = React.useState(false)

  const tabIndicatorPosition = useMotionValue(0)

  const tabIndicatorSize = useMotionValue(0)

  const getTabElementByKey = (key: Key): HTMLElement => {
    return combinedTabsRef.current!.querySelector(
      `[role="tab"][data-key="${key}"]`
    ) as HTMLElement
  }

  const handleDrag: DragHandler = ({ panInfo, tabListState }) => {
    setIsSwiping(true)

    const tabPanelList =
      combinedTabsRef.current!.querySelector('.vsc-TabPanelList')!

    const { axis, clientSize, offsetSize, currentScroll, offsetPosition } =
      CONSTANTS.byOrientation[orientation]

    const distance = Math.abs(panInfo.offset[axis])

    tabPanelList[currentScroll] -= panInfo.delta[axis]

    const activeTabIndexChange =
      (panInfo.offset[axis] > 0 ? -1 : 1) * scrollDirectionVector

    const nextTabKey =
      activeTabIndexChange > 0
        ? tabListState!.selectedItem!.nextKey
        : tabListState!.selectedItem!.prevKey

    if (nextTabKey) {
      const currentTab = getTabElementByKey(tabListState!.selectedKey!)

      const nextTab = getTabElementByKey(nextTabKey)

      const positionDiff = nextTab[offsetPosition] - currentTab[offsetPosition]

      tabIndicatorPosition.set(
        (positionDiff * distance) / tabPanelList[clientSize]
      )

      const sizeDiff = nextTab[offsetSize] - currentTab[offsetSize]

      tabIndicatorSize.set(
        currentTab[offsetSize] +
          (sizeDiff * distance) / tabPanelList[clientSize]
      )
    }
  }

  const handleDragEnd: DragHandler = ({ panInfo, tabListState }) => {
    const tabPanelList = combinedTabsRef.current!.querySelector(
      '.vsc-TabPanelList'
    ) as HTMLDivElement | null

    if (!tabPanelList) {
      return
    }

    const { axis, offsetSize, currentScroll } =
      CONSTANTS.byOrientation[orientation]

    const distance = Math.abs(panInfo.offset[axis])

    if (
      swipeSettings.shouldSwipe(
        {
          axis,
          distance,
          speed: Math.abs(panInfo.velocity[axis]),
          visibleTabPanelRatio: distance / tabPanelList[offsetSize],
        },
        panInfo
      )
    ) {
      setIsSwiping(false)

      const activeTabIndexChange =
        (panInfo.offset[axis] > 0 ? -1 : 1) * scrollDirectionVector

      const nextTabKey =
        activeTabIndexChange > 0
          ? tabListState!.selectedItem!.nextKey
          : tabListState!.selectedItem!.prevKey

      if (nextTabKey) {
        tabListState?.setSelectedKey(nextTabKey)
      }
    } else {
      const currentTab = getTabElementByKey(tabListState!.selectedKey!)

      animate(tabIndicatorPosition, 0, swipeSettings.transition)

      animate(
        tabIndicatorSize,
        currentTab[offsetSize],
        swipeSettings.transition
      )

      animate(
        tabPanelList[currentScroll],
        tabPanelList[offsetSize] *
          tabListState!.selectedItem!.index *
          scrollDirectionVector,
        {
          ...swipeSettings.transition,
          onUpdate: (value) => {
            tabPanelList[currentScroll] = value
          },
          onComplete: () => {
            setIsSwiping(false)
          },
        }
      )
    }
  }

  const scrollToSelectedTabPanel = (key: Key) => {
    const nextTab = getTabElementByKey(key)

    if (!nextTab) {
      return
    }

    const { offsetSize, currentScroll, offsetPosition } =
      CONSTANTS.byOrientation[orientation]

    animate(tabIndicatorPosition, 0, swipeSettings.transition)

    animate(tabIndicatorSize, nextTab[offsetSize], swipeSettings.transition)

    const tabsElement = combinedTabsRef.current!

    const tabPanelList = tabsElement.querySelector(
      '.vsc-TabPanelList'
    ) as HTMLDivElement | null

    const currentTabPanel = tabsElement.querySelector(
      '[role="tabpanel"]'
    ) as HTMLDivElement | null

    if (!tabPanelList || !currentTabPanel) {
      return
    }

    if (isSwiping) {
      animate(tabPanelList[currentScroll], currentTabPanel[offsetPosition], {
        ...swipeSettings.transition,
        onUpdate: (value) => {
          tabPanelList[currentScroll] = value
        },
      })
    } else {
      tabPanelList[currentScroll] = currentTabPanel[offsetPosition]
    }
  }

  return (
    <AnimatedTabsContext
      value={{
        tabPanelList: {
          handleDrag,
          handleDragEnd,
        },
        tabIndicatorState: {
          isSwiping: isSwiping,
          position: tabIndicatorPosition,
          size: tabIndicatorSize,
        },
      }}
    >
      <Tabs
        ref={combinedTabsRef}
        className={clsx('vsc-AnimatedTabs', className)}
        {...otherProps}
        placement={placement}
        scrollToSelectedTabPanel={scrollToSelectedTabPanel}
        tabIndicator={
          tabIndicator ?? (
            <AnimatedTabIndicator
              position={variant === 'line' ? 'end' : 'start'}
            />
          )
        }
        variant={variant}
      />
    </AnimatedTabsContext>
  )
}

function AnimatedTabIndicator(props: Omit<TabIndicatorProps, 'transition'>) {
  const { orientation } = useTabsContext()

  const { tabIndicatorState } = useAnimatedTabsContext()

  const { tabIndicatorSize } = CONSTANTS.byOrientation[orientation]

  const translate = useTransform(tabIndicatorState.position, (position) => {
    return orientation === 'horizontal' ? `${position}px 0` : `0 ${position}px`
  })

  const size = useTransform(tabIndicatorState.size, (size) => {
    return `${size}px`
  })

  return (
    <TabIndicator
      {...props}
      render={(domProps) => {
        return (
          <motion.div
            {...(domProps as HTMLMotionProps<'div'>)}
            style={
              tabIndicatorState.isSwiping
                ? {
                    ...domProps.style,
                    transition: 'none',
                    translate,
                    [tabIndicatorSize]: size,
                  }
                : domProps.style
            }
          />
        )
      }}
    />
  )
}

export type SwipeableTabPanelListProps<T extends object> = OmitStrict<
  TabPanelListProps<T>,
  'shouldForceMount'
>

export function SwipeableTabPanelList<T extends object>({
  className,
  ...otherProps
}: SwipeableTabPanelListProps<T>) {
  const rootContext = useTabsContext()

  const { orientation } = rootContext

  const tabListState = React.use(AriaTabs.TabListStateContext)

  const { tabPanelList } = useAnimatedTabsContext()

  const { axis, dragContraints } = CONSTANTS.byOrientation[orientation]

  return (
    <TabPanelContext value={{ shouldForceMount: true }}>
      <AriaTabs.TabPanels
        className={clsx('vsc-TabPanelList', className)}
        {...otherProps}
        {...rootContext.domProps}
        render={(domProps) => {
          return (
            <motion.div
              {...(domProps as HTMLMotionProps<'div'>)}
              drag={axis}
              dragConstraints={dragContraints}
              dragElastic={0}
              dragMomentum={false}
              onDrag={(_, panInfo) => {
                tabPanelList.handleDrag({
                  panInfo,
                  tabListState,
                })
              }}
              onDragEnd={(_, panInfo) => {
                tabPanelList.handleDragEnd({
                  panInfo,
                  tabListState,
                })
              }}
            />
          )
        }}
      />
    </TabPanelContext>
  )
}
