import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSeparator from 'react-aria-components/Separator'

export type SeparatorProps = React.ComponentProps<
  typeof AriaSeparator.Separator
> & {
  decorative?: boolean
}

export function Separator({
  className,
  decorative = false,
  ...otherProps
}: SeparatorProps) {
  return (
    <AriaSeparator.Separator
      className={clsx('vsc-Separator', className)}
      {...otherProps}
      render={
        decorative
          ? (domProps) => {
              return (
                <div
                  {...domProps}
                  aria-orientation={undefined}
                  data-orientation={domProps['aria-orientation']}
                />
              )
            }
          : undefined
      }
    />
  )
}
