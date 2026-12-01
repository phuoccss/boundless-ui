import * as React from 'react'
import {
  type SpriteNamesBySpriteSheetId,
  type SpriteSheetId,
  urlsBySpriteSheetId,
} from 'visualsonata:theme/assets-generated/sprite-sheets.ts'

export type SpriteProps<T extends SpriteSheetId> =
  React.ComponentProps<'svg'> & {
    name: SpriteNamesBySpriteSheetId[T]
    spriteSheetId: T
    prefix?: string
    useInlineSpriteSheet?: boolean
    rtl?: boolean
    ['data-slot']?: string
  }

export function Sprite<T extends SpriteSheetId>(props: SpriteProps<T>) {
  const {
    name,
    prefix = 'vss-',
    spriteSheetId,
    useInlineSpriteSheet = false,
    rtl = false,
    ...otherProps
  } = props

  const isLabeled =
    otherProps['aria-label'] != null || otherProps['aria-labelledby'] != null

  // oxlint-disable react-hooks/rules-of-hooks
  if (process.env.NODE_ENV !== 'production') {
    React.useEffect(() => {
      if (!useInlineSpriteSheet) {
        return
      }

      const href = `#${prefix}${name}`

      const element = document.querySelector(href)

      if (!element) {
        console.warn(
          `Sprite '${name}' from sprite sheet '${spriteSheetId}' is missing. Looks like you forgot to inline the sprite sheet.`
        )
      }
    }, [useInlineSpriteSheet, prefix, name, spriteSheetId])
  }
  // oxlint-enable react-hooks/rules-of-hooks

  return (
    <svg
      {...otherProps}
      aria-hidden={isLabeled ? undefined : true}
      data-rtl={rtl || undefined}
      focusable='false'
      role={isLabeled ? 'img' : undefined}
    >
      <use
        href={`${useInlineSpriteSheet ? '' : urlsBySpriteSheetId[spriteSheetId]}#${prefix}${name}`}
      />
    </svg>
  )
}
