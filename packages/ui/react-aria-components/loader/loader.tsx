import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaProgressBar from 'react-aria-components/ProgressBar'
import { Ring } from 'visualsonata:ui/internal/ring/ring.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getVariantProps,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type LoaderProps = OmitStrict<
  React.ComponentProps<typeof AriaProgressBar.ProgressBar>,
  'className' | 'style' | 'isIndeterminate'
> & {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Loader(props: LoaderProps) {
  const { children, className, ...otherProps } = props

  const t = useTranslation()

  return (
    <AriaProgressBar.ProgressBar
      className={clsx('vsc-Loader', className)}
      {...otherProps}
      aria-label={t('pending')}
      isIndeterminate
    >
      {children ?? <Spin />}
    </AriaProgressBar.ProgressBar>
  )
}

export type SpinProps = ThemeVariants<'Spin'> & {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

function Spin(props: SpinProps) {
  const { children, className, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'Spin')

  return (
    <div
      className={clsx('vsc-Spin', className)}
      {...otherProps}
      {...variantDomProps}
    >
      {children ?? <GenericSpinner />}
    </div>
  )
}

export type GenericSpinnerProps = ThemeVariants<'GenericSpinner'> & {
  className?: string
  style?: React.CSSProperties
}

function GenericSpinner(props: GenericSpinnerProps) {
  const { className, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'GenericSpinner')

  return (
    <Ring
      className={clsx('vsc-GenericSpinner', className)}
      {...variantDomProps}
      {...otherProps}
    />
  )
}

export type LoadingBarProps = ThemeVariants<'LoadingBar'> & {
  className?: string
  style?: React.CSSProperties
}

function LoadingBar(props: LoadingBarProps) {
  const { className, ...otherProps } = props

  const variantDomProps = getVariantProps(props, 'LoadingBar')

  return (
    <div
      className={clsx('vsc-LoadingBar', className)}
      {...otherProps}
      {...variantDomProps}
    >
      <div className='vsc-LoadingBarFill' />
    </div>
  )
}

Loader.Spin = Spin

Loader.GenericSpinner = GenericSpinner

Loader.LoadingBar = LoadingBar
