import { clsx } from 'clsx/lite'
import * as AriaMenu from 'react-aria-components/Menu'
import {
  MenuPopoverContent,
  type MenuPopoverContentProps,
} from 'visualsonata:ui/menu/menu.tsx'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export {
  SubmenuTrigger as ContextSubmenuTrigger,
  type SubmenuTriggerProps,
} from 'react-aria-components/Menu'

export {
  Menu as ContextMenu,
  type MenuProps as ContextMenuProps,
  MenuItem as ContextMenuItem,
  type MenuItemProps as ContextMenuItemProps,
  MenuSection as ContextMenuSection,
  type MenuSectionProps as ContextMenuSectionProps,
} from 'visualsonata:ui/menu/menu.tsx'

export type ContextMenuTriggerProps = OmitStrict<
  AriaMenu.MenuTriggerProps,
  'trigger'
>

export function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  return (
    <AriaMenu.MenuTrigger
      trigger='contextMenu'
      {...props}
    />
  )
}

export type ContextMenuPopoverContentProps = MenuPopoverContentProps

export function ContextMenuPopoverContent({
  className,
  ...otherProps
}: ContextMenuPopoverContentProps) {
  return (
    <MenuPopoverContent
      className={clsx('vsc-ContextMenuPopoverContent', className)}
      {...otherProps}
      data-context-menu
    />
  )
}
