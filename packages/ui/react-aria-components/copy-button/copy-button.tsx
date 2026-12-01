import * as React from 'react'
import {
  IconButton,
  type IconButtonProps,
} from 'visualsonata:ui/button/button.tsx'
import { Icon } from 'visualsonata:ui/icon/icon.tsx'
import {
  TooltipContent,
  TooltipTrigger,
} from 'visualsonata:ui/tooltip/tooltip.tsx'
import {
  announce,
  copyToClipboard,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export type CopyButtonProps = Omit<
  IconButtonProps,
  'aria-label' | 'aria-labelledby' | 'children'
> & {
  text: string | (() => string | Promise<string>)
  copyLabel?: string
  copiedLabel?: string
  copyFailedLabel?: string
}

export function CopyButton({
  text,
  copyLabel,
  copiedLabel,
  copyFailedLabel,
  ...otherProps
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = React.useState(false)

  React.useEffect(() => {
    if (isCopied) {
      const timeout = setTimeout(() => {
        setIsCopied(false)
      }, 2_000)

      return () => {
        clearTimeout(timeout)
      }
    }
  }, [isCopied])

  const t = useTranslation()

  return (
    <TooltipTrigger>
      <IconButton
        // TODO update variant
        aria-label={copyLabel ?? t('copy')}
        {...otherProps}
        onPress={async () => {
          const hasCopied = await copyToClipboard(
            typeof text === 'function' ? await text() : text
          )

          setIsCopied(hasCopied)

          announce(
            hasCopied
              ? (copiedLabel ?? t('copied'))
              : (copyFailedLabel ?? t('copy_failed'))
          )
        }}
      >
        <Icon
          name={isCopied ? 'visualsonata:icon/check' : 'visualsonata:icon/copy'}
        />
      </IconButton>

      <TooltipContent withArrow>{copyLabel ?? t('copy')}</TooltipContent>
    </TooltipTrigger>
  )
}
