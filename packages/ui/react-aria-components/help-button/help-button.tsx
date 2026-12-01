import * as React from 'react'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import {
  PopoverContent,
  PopoverTrigger,
} from 'visualsonata:ui/popover/popover.tsx'
import { useTranslation } from 'visualsonata:ui/utils/index.ts'

export type HelpButtonProps = {
  children: React.ReactNode
}

export function HelpButton({ children }: HelpButtonProps) {
  const t = useTranslation()

  return (
    <PopoverTrigger>
      <IconButton
        // TODO update variant
        aria-label={t('help')}
        className='vsc-HelpButton'
      >
        <Icon name='visualsonata:icon/circle-question-mark' />
      </IconButton>

      <PopoverContent withArrow>{children}</PopoverContent>
    </PopoverTrigger>
  )
}
