import { clsx } from 'clsx/lite'
import * as React from 'react'
import { UnstyledButton } from 'visualsonata:ui/button/button.tsx'
import type { IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { UnstyledLink } from 'visualsonata:ui/link/link.tsx'
import { Text } from 'visualsonata:ui/text/text.tsx'
import {
  type GenericVariantDomProps,
  type OmitStrict,
  type ThemeVariants,
  createContextWithHook,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

type AvatarImageProps = Pick<React.ComponentProps<'img'>, 'src' | 'loading'> & {
  children: string | React.ReactElement<IconProps>
  alt: string
}

function AvatarImage(props: AvatarImageProps) {
  const { children, src, alt, ...otherProps } = props

  const [status, setStatus] = React.useState<
    'idle' | 'loading' | 'loaded' | 'error'
  >(src ? 'loading' : 'idle')

  const imageSize = status === 'loaded' ? undefined : 0

  return (
    <>
      {src && status !== 'error' ? (
        <img
          alt={alt}
          height={imageSize}
          loading='lazy'
          onError={() => {
            setStatus('error')
          }}
          onLoad={() => {
            setStatus('loaded')
          }}
          src={src}
          width={imageSize}
          {...otherProps}
        />
      ) : (
        alt && <span className='vs:visually-hidden'>{alt}</span>
      )}

      {status !== 'loaded' &&
        (typeof children === 'string' ? (
          <Text
            aria-hidden
            numeric='tabular-nums'
          >
            {children}
          </Text>
        ) : (
          children
        ))}
    </>
  )
}

type AvatarSharedProps = AvatarImageProps & {
  backgroundColor?: React.CSSProperties['backgroundColor']
  textColor?: React.CSSProperties['color']
}

// only needed till sibling-index() is widely available
const [AvatarGroupContext, useAvatarGroupContext] = createContextWithHook<{
  order: number
  domProps: GenericVariantDomProps
}>({ order: 0, domProps: {} })

export type AvatarProps = OmitStrict<React.ComponentProps<'div'>, 'children'> &
  ThemeVariants<'Avatar'> &
  AvatarSharedProps

export function Avatar(props: AvatarProps) {
  const {
    children,
    className,
    style,
    backgroundColor,
    textColor,
    src,
    alt,
    loading,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Avatar')

  const groupContext = useAvatarGroupContext()

  return (
    <div
      className={clsx('vsc-Avatar', className)}
      style={{
        ...style,
        '--ovr-Avatar-background-color': backgroundColor,
        '--ovr-Avatar-text-color': textColor,
        zIndex: groupContext.order > 0 ? groupContext.order : undefined,
      }}
      {...otherProps}
      {...variantDomProps}
      {...groupContext.domProps}
    >
      <AvatarImage
        alt={alt}
        loading={loading}
        src={src}
      >
        {children}
      </AvatarImage>
    </div>
  )
}

export type AvatarButtonProps = OmitStrict<
  React.ComponentProps<typeof UnstyledButton>,
  'children'
> &
  ThemeVariants<'AvatarButton'> &
  AvatarSharedProps

export function AvatarButton(props: AvatarButtonProps) {
  const {
    children,
    className,
    style,
    backgroundColor,
    textColor,
    src,
    alt,
    loading,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'AvatarButton')

  const groupContext = useAvatarGroupContext()

  return (
    <UnstyledButton
      className={clsx('vsc-Avatar vsc-AvatarButton', className)}
      style={{
        ...style,
        '--ovr-Avatar-background-color': backgroundColor,
        '--ovr-Avatar-text-color': textColor,
        zIndex: groupContext.order > 0 ? groupContext.order : undefined,
      }}
      {...otherProps}
      {...variantDomProps}
      {...groupContext.domProps}
    >
      <AvatarImage
        alt={alt}
        loading={loading}
        src={src}
      >
        {children}
      </AvatarImage>
    </UnstyledButton>
  )
}

export type AvatarButtonLinkProps = OmitStrict<
  React.ComponentProps<typeof UnstyledLink>,
  'children'
> &
  ThemeVariants<'AvatarButton'> &
  AvatarSharedProps

export function AvatarButtonLink(props: AvatarButtonLinkProps) {
  const {
    children,
    className,
    style,
    backgroundColor,
    textColor,
    src,
    alt,
    loading,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'AvatarButton')

  const groupContext = useAvatarGroupContext()

  return (
    <UnstyledLink
      className={clsx('vsc-Avatar vsc-AvatarButton', className)}
      style={{
        ...style,
        '--ovr-Avatar-background-color': backgroundColor,
        '--ovr-Avatar-text-color': textColor,
        zIndex: groupContext.order > 0 ? groupContext.order : undefined,
      }}
      {...otherProps}
      {...variantDomProps}
      {...groupContext.domProps}
    >
      <AvatarImage
        alt={alt}
        loading={loading}
        src={src}
      >
        {children}
      </AvatarImage>
    </UnstyledLink>
  )
}

export type AvatarGroupProps = ThemeVariants<'AvatarGroup'> &
  OmitStrict<React.ComponentProps<'div'>, 'children'> & {
    children: React.ReactNode
    maxCount?: number
    withRim?: boolean | React.CSSProperties['color']
    reverse?: boolean
    spacing?:
      | -0.5
      | -0.4
      | -0.3
      | -0.2
      | -0.1
      | 0
      | 0.1
      | 0.2
      | 0.3
      | 0.4
      | 0.5
      | (number & {})
  }

export function AvatarGroup(props: AvatarGroupProps) {
  const {
    children,
    className,
    style,
    withRim = true,
    reverse = false,
    spacing = -0.2,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'AvatarGroup')

  const childrenArray = React.Children.toArray(children)

  return (
    <div
      className={clsx('vsc-AvatarGroup', className)}
      style={{
        ...style,
        '--ovr-AvatarGroup-rim-color':
          typeof withRim === 'string' ? withRim : undefined,
        '--ovr-AvatarGroup-spacing-ratio': spacing,
      }}
      {...otherProps}
      {...variantDomProps}
      data-reverse={reverse || undefined}
      data-with-rim={!!withRim || undefined}
      role='group'
    >
      {React.Children.map(children, (child, i) => {
        return (
          <AvatarGroupContext
            value={{
              order: reverse ? childrenArray.length - i - 1 : 0,
              domProps: variantDomProps,
            }}
          >
            {child}
          </AvatarGroupContext>
        )
      })}
    </div>
  )
}
