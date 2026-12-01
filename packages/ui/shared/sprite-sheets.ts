// Stand-in for a theme's generated `assets-generated/sprite-sheets.ts`, so the
// themeless components type-check without a theme.
import type { IconName } from './icon.ts'

export type SpriteNamesBySpriteSheetId = {
  icon: `visualsonata:icon/${IconName}`
}

export type SpriteSheetId = keyof SpriteNamesBySpriteSheetId

export const urlsBySpriteSheetId = {
  icon: '',
} as const satisfies Record<SpriteSheetId, string>
