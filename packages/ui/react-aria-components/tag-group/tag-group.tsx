import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTagGroup from 'react-aria-components/TagGroup'
import type { OmitStrict } from 'visualsonata:ui/utils/index.ts'

export type TagGroupProps = OmitStrict<
  AriaTagGroup.TagGroupProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TagGroup({ className, ...otherProps }: TagGroupProps) {
  return (
    <AriaTagGroup.TagGroup
      className={clsx('vsc-TagGroup', className)}
      {...otherProps}
    />
  )
}

export type TagListProps<T extends object> = OmitStrict<
  AriaTagGroup.TagListProps<T>,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function TagList<T extends object>({
  className,
  ...otherProps
}: TagListProps<T>) {
  return (
    <AriaTagGroup.TagList
      className={clsx('vsc-TagList focus-indicator', className)}
      {...otherProps}
    />
  )
}

export type TagProps = OmitStrict<
  AriaTagGroup.TagProps,
  'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
}

export function Tag({ className, ...otherProps }: TagProps) {
  return (
    <AriaTagGroup.Tag
      className={clsx('vsc-Tag focus-indicator', className)}
      {...otherProps}
    />
  )
}
