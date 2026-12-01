import type {
  Key,
  MultipleSelection,
  Orientation,
  SelectionMode,
  ValidationResult,
} from '@react-types/shared'
import * as React from 'react'
import { I18nProvider, isRTL, useLocale } from 'react-aria/I18nProvider'
import { useIsSSR } from 'react-aria/SSRProvider'
import {
  ComponentVariantEntries,
  type ComponentVariants,
} from 'visualsonata:theme/assets-generated/component-variants.ts'

import { translations } from './translations/index.ts'

export { I18nProvider, isRTL, useLocale }
export { useIsSSR } from 'react-aria/SSRProvider'
export { mergeRefs } from 'react-aria/mergeRefs'
export { useResizeObserver } from 'react-aria/private/utils/useResizeObserver'
export { useId } from 'react-aria/useId'
export { useNumberFormatter } from 'react-aria/useNumberFormatter'
export { useObjectRef } from 'react-aria/useObjectRef'
export { composeRenderProps } from 'react-aria-components/composeRenderProps'
export type { Key, Orientation, ValidationResult }

// ----------------------------------------------------------------------
// Get component variant props from theme token output
// ----------------------------------------------------------------------
// The theme lists only the components it has variants for. A component looks
// up its own name, and a name the theme leaves out has no variants.
type VariantEntriesByComponent = typeof ComponentVariantEntries

type VariantEntriesOf<C extends string> =
  C extends keyof VariantEntriesByComponent
    ? VariantEntriesByComponent[C]
    : readonly []

export type ThemeVariants<C extends string> = C extends keyof ComponentVariants
  ? ComponentVariants[C]
  : {}

// `false` renders no attribute: themes match boolean variants on presence
type VariantAttributeValue<C extends string, Entry> = Entry extends readonly [
  infer Prop,
  string,
  ...infer Default,
]
  ? Prop extends keyof ThemeVariants<C>
    ? Default extends readonly [unknown]
      ? Exclude<ThemeVariants<C>[Prop], false | undefined>
      : Exclude<ThemeVariants<C>[Prop], false>
    : never
  : never

export type VariantDomProps<C extends string> = {
  [E in VariantEntriesOf<C>[number] as `data-v-${E[1]}`]: VariantAttributeValue<
    C,
    E
  >
} & {
  // cleared so the `$` props spread before these never reach the DOM
  [E in VariantEntriesOf<C>[number] as E[0]]?: undefined
}

export function getVariantProps<C extends string>(
  props: NoInfer<ThemeVariants<C>>,
  component: C
): VariantDomProps<C> {
  const entries =
    (
      ComponentVariantEntries as Record<
        string,
        ReadonlyArray<
          readonly [prop: string, dataAttribute: string, defaultValue?: unknown]
        >
      >
    )[component] ?? []

  const variantDomProps: Record<string, unknown> = {}

  for (const [prop, dataAttribute, defaultValue] of entries) {
    const value = (props as Record<string, unknown>)[prop] ?? defaultValue

    variantDomProps[`data-v-${dataAttribute}`] =
      value === false ? undefined : value

    variantDomProps[prop] = undefined
  }

  return variantDomProps as VariantDomProps<C>
}

// ----------------------------------------------------------------------
// Barebones i18n helper
// ----------------------------------------------------------------------
type Locale = keyof typeof translations

type TranslationKey = keyof (typeof translations)[Locale]

export function useTranslation() {
  const locale = 'en-US'

  return function (key: TranslationKey) {
    return translations[locale as Locale][key]
  }
}

// ----------------------------------------------------------------------
// Helper for implementing focusability of disabled controls
// ----------------------------------------------------------------------
export function getStatusProps({
  isDisabled,
  isSoftDisabled,
  isPending,
}: {
  isDisabled?: boolean
  isSoftDisabled?: boolean
  isPending?: boolean
}): {
  isDisabled?: boolean
  isPending?: boolean
  'aria-disabled'?: boolean
  'data-soft-disabled'?: boolean
} {
  if (isDisabled) {
    return {
      isDisabled: true,
    }
  } else if (isSoftDisabled) {
    return {
      'aria-disabled': true,
      'data-soft-disabled': true,
    }
  } else if (isPending) {
    return {
      isPending: true,
    }
  }

  return {}
}

// ----------------------------------------------------------------------
// Enhance text input directionality
// ----------------------------------------------------------------------
export type TextInputType =
  | 'email'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'text'
  | 'url'
  | (string & {})

export type InputMode =
  | 'decimal'
  | 'email'
  | 'none'
  | 'numeric'
  | 'search'
  | 'tel'
  | 'text'
  | 'url'

const NON_DIRECTIONAL_TEXT_INPUT_TYPES: Array<TextInputType> = [
  // 'color',
  // 'date',
  // 'datetime-local',
  'email',
  // 'month',
  'number',
  'password',
  'tel',
  // 'time',
  'url',
  // 'week',
] as const

const NON_DIRECTIONAL_INPUT_MODES: Array<InputMode> = [
  'decimal',
  'email',
  'numeric',
  'tel',
  'url',
] as const

export function getTextInputDirection(
  dir: string | undefined,
  type: TextInputType,
  inputMode: InputMode
) {
  return (
    dir ??
    (NON_DIRECTIONAL_TEXT_INPUT_TYPES.includes(type) ||
    NON_DIRECTIONAL_INPUT_MODES.includes(inputMode)
      ? 'ltr'
      : 'auto')
  )
}

// ----------------------------------------------------------------------
// Normalize props for components with single & multiple selection for
// better DX
// ----------------------------------------------------------------------
export type { SelectionMode }

type OnSelectionChange<Mode extends SelectionMode = 'none'> =
  Mode extends 'single'
    ? (key: Key) => void
    : Mode extends 'multiple'
      ? (keys: Array<Key>) => void
      : never

type NormalizedSelectionProps<
  Mode extends SelectionMode,
  HasDisabledKeys extends boolean = true,
> = (Mode extends 'single'
  ? {
      selectionMode?: Mode
      defaultSelectedKey?: Key
      selectedKey?: Key
      onSelectionChange?: OnSelectionChange<Mode>
    }
  : Mode extends 'multiple'
    ? {
        selectionMode?: Mode
        defaultSelectedKeys?: Array<Key> | 'all'
        selectedKeys?: Array<Key> | 'all'
        onSelectionChange?: OnSelectionChange<Mode>
      }
    : {
        selectionMode?: Mode
      }) &
  (HasDisabledKeys extends true ? { disabledKeys?: Array<Key> } : {})

export type WithNormalizedSelection<
  Props extends { selectionMode?: SelectionMode },
  Mode = Props['selectionMode'],
> = Omit<
  Props,
  'defaultSelectedKeys' | 'selectedKeys' | 'disabledKeys' | 'onSelectionChange'
> &
  NormalizedSelectionProps<
    Mode extends SelectionMode ? Mode : 'none',
    'disabledKeys' extends keyof Props ? true : false
  >

export function getSelectionProps(
  {
    selectionMode,
    defaultSelectedKey,
    defaultSelectedKeys,
    selectedKey,
    selectedKeys,
    disabledKeys,
    onSelectionChange,
  }: {
    selectionMode?: SelectionMode
    defaultSelectedKey?: Key
    defaultSelectedKeys?: Array<Key> | 'all'
    selectedKey?: Key
    selectedKeys?: Array<Key> | 'all'
    disabledKeys?: Array<Key>
    onSelectionChange?:
      | OnSelectionChange<'single'>
      | OnSelectionChange<'multiple'>
  },
  explicitSelectionMode?: SelectionMode
): Required<
  OmitStrict<MultipleSelection, 'selectionMode' | 'disallowEmptySelection'>
> & {
  defaultSelectedKey?: never
  selectedKey?: never
} {
  selectionMode = explicitSelectionMode ?? selectionMode

  if (selectionMode === 'single') {
    return {
      defaultSelectedKeys: defaultSelectedKey
        ? [defaultSelectedKey]
        : undefined!,
      selectedKeys: selectedKey ? [selectedKey] : undefined!,
      disabledKeys: disabledKeys!,
      onSelectionChange: onSelectionChange
        ? (keys) => {
            ;(onSelectionChange as OnSelectionChange<'single'>)([...keys][0]!)
          }
        : undefined!,
      defaultSelectedKey: undefined!,
      selectedKey: undefined!,
    }
  }

  return {
    defaultSelectedKeys: defaultSelectedKeys!,
    selectedKeys: selectedKeys!,
    disabledKeys: disabledKeys!,
    onSelectionChange: onSelectionChange
      ? (keys) => {
          ;(onSelectionChange as OnSelectionChange<'multiple'>)([...keys])
        }
      : undefined!,
  }
}

// ----------------------------------------------------------------------
// Convenience wrapper for React.createContext
// ----------------------------------------------------------------------
const WITHOUT_CONTEXT = Symbol.for('not-under-provider')

export function createContextWithHook<T>(defaultValue?: T) {
  const Context = React.createContext<T | symbol>(
    defaultValue ?? WITHOUT_CONTEXT
  )

  return [
    Context,
    () => {
      const value = React.use(Context)

      if (process.env.NODE_ENV !== 'production') {
        if (value === WITHOUT_CONTEXT) {
          throw new Error('use(Context) must be used within a context provider')
        }
      }

      return value as T
    },
  ] as const
}

// ----------------------------------------------------------------------
// Delay loading state to enhance UX, inspired by spin-delay
// ----------------------------------------------------------------------
export type DelayedLoadingOptions = {
  /**
   * The delay before the loading state is displayed.
   *
   * @default 1000
   */
  delayMs?: number
  /**
   * The minimum duration the loading state is displayed.
   *
   * @default 200
   */
  minDurationMs?: number
  /**
   * Whether to enable the loading state on the server side. If true, `delay`
   * will be ignored, and the loading state will be shown immediately if
   * `isLoading` is true.
   *
   * @default true
   */
  ssr?: boolean
}

export function useDelayedLoading(
  isLoading: boolean,
  {
    delayMs = 1000,
    minDurationMs = 200,
    ssr = true,
  }: DelayedLoadingOptions = {}
): boolean {
  const isSSR = useIsSSR() && ssr

  const initialState = isSSR && isLoading ? 'DISPLAY' : 'IDLE'

  const [state, setState] = React.useState<
    'IDLE' | 'DELAY' | 'DISPLAY' | 'EXPIRE'
  >(initialState)

  const timeout = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (isLoading && (state === 'IDLE' || isSSR)) {
      clearTimeout(timeout.current!)

      const delay = isSSR ? 0 : delayMs

      timeout.current = setTimeout(() => {
        if (!isLoading) {
          setState('IDLE')

          return
        }

        timeout.current = setTimeout(() => {
          setState('EXPIRE')
        }, minDurationMs)

        setState('DISPLAY')
      }, delay)

      if (!isSSR) {
        setState('DELAY')
      }
    }

    if (!isLoading && state !== 'DISPLAY') {
      clearTimeout(timeout.current!)

      setState('IDLE')
    }
  }, [isLoading, state, delayMs, minDurationMs, isSSR])

  React.useEffect(() => {
    return () => {
      clearTimeout(timeout.current!)
    }
  }, [])

  return state === 'DISPLAY' || state === 'EXPIRE'
}

// ----------------------------------------------------------------------
// Utility types
// ----------------------------------------------------------------------
export type WithAriaLabelling =
  | {
      'aria-label': string
      'aria-labelledby'?: never
    }
  | {
      'aria-label'?: never
      'aria-labelledby': string
    }

export type PolymorphicProps<
  C extends React.ElementType,
  OwnProps = object,
> = OwnProps & { elementType?: C } & OmitStrict<
    React.ComponentPropsWithoutRef<C>,
    keyof OwnProps | 'elementType'
  >

export type OmitStrict<T, K extends keyof T> = T extends unknown
  ? Omit<T, K>
  : never

export type GenericVariantDomProps = {
  [K: `data-${string}`]: string | number | boolean | undefined
}

// ----------------------------------------------------------------------
// Copy to clipboard
// ----------------------------------------------------------------------
export async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)

    return true
  } catch {
    const textareaEl = document.createElement('textarea')

    textareaEl.value = text

    textareaEl.setAttribute('readonly', '')

    textareaEl.className = 'vs:visually-hidden'

    document.body.appendChild(textareaEl)

    const currentSelection =
      (document.getSelection()?.rangeCount ?? -1) > 0
        ? document.getSelection()!.getRangeAt(0)
        : false

    textareaEl.select()

    let hasCopied = false

    try {
      hasCopied = document.execCommand('copy')
    } catch {}

    document.body.removeChild(textareaEl)

    if (currentSelection) {
      document.getSelection()?.removeAllRanges()

      document.getSelection()?.addRange(currentSelection)
    }

    return hasCopied
  }
}

// ----------------------------------------------------------------------
// Announce
// ----------------------------------------------------------------------
export const announce = (() => {
  let regionEl: HTMLElement | null = null

  return (message: string) => {
    if (!regionEl?.isConnected) {
      regionEl = document.createElement('div')

      regionEl.setAttribute('role', 'status')

      regionEl.className = 'vs:visually-hidden'

      document.body.append(regionEl)
    }

    regionEl.textContent = ''

    regionEl.textContent = message
  }
})()
