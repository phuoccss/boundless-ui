import { clsx } from 'clsx/lite'
import * as React from 'react'
import type { SpriteSheetId } from 'visualsonata:theme/assets-generated/sprite-sheets.ts'
import { Sprite, type SpriteProps } from 'visualsonata:ui/sprite/sprite.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type IconProps<T extends SpriteSheetId = 'icon'> = OmitStrict<
  SpriteProps<T>,
  'spriteSheetId' | 'color' | 'fill' | 'stroke'
> &
  ThemeVariants<'Icon'> & { spriteSheetId?: T } & {
    color?: React.CSSProperties['color']
    fill?: React.CSSProperties['fill']
    stroke?: React.CSSProperties['stroke']
  }

export function Icon<T extends SpriteSheetId = 'icon'>(props: IconProps<T>) {
  const {
    className,
    style,
    spriteSheetId = 'icon',
    color,
    fill,
    stroke,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'Icon')

  return (
    <Sprite
      className={clsx('vsc-Icon', className)}
      spriteSheetId={spriteSheetId as T}
      style={{
        ...style,
        '--ovr-Icon-color': color,
        '--ovr-Icon-fill': fill,
        '--ovr-Icon-stroke': stroke,
      }}
      {...otherProps}
      {...variantDomProps}
    />
  )
}
