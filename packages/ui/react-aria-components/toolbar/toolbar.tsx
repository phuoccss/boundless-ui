import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaSeparator from 'react-aria-components/Separator'
import * as AriaToggleButtonGroup from 'react-aria-components/ToggleButtonGroup'
import * as AriaToolbar from 'react-aria-components/Toolbar'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type ToolbarProps = OmitStrict<
  React.ComponentProps<typeof AriaToolbar.Toolbar>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function Toolbar({
  className,
  orientation = 'horizontal',
  ...otherProps
}: ToolbarProps) {
  return (
    <AriaToggleButtonGroup.ToggleButtonGroupContext value={{ orientation }}>
      <AriaSeparator.SeparatorContext
        value={{
          orientation: orientation === 'horizontal' ? 'vertical' : 'horizontal',
        }}
      >
        <AriaToolbar.Toolbar
          className={clsx('vsc-Toolbar', className)}
          {...otherProps}
        />
      </AriaSeparator.SeparatorContext>
    </AriaToggleButtonGroup.ToggleButtonGroupContext>
  )
}
