// lucide
export const ICON_NAMES = [
  'check',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'chevron-up',
  'chevrons-up-down',
  'circle-alert',
  'circle-question-mark',
  'copy',
  'dark',
  'eye',
  'eye-off',
  'light',
  'loader',
  'minus',
  'plus',
  'search',
  'times',
] as const

export type IconName = (typeof ICON_NAMES)[number]
