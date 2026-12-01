import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaTextArea from 'react-aria-components/TextArea'
import {
  type OmitStrict,
  getTextInputDirection,
  getVariantProps,
} from 'visualsonata:ui/utils/index.ts'

export type TextAreaProps = OmitStrict<
  React.ComponentProps<typeof AriaTextArea.TextArea>,
  'children' | 'className' | 'style'
> & {
  className?: string
  style?: React.CSSProperties
  textAreaRef?: React.Ref<HTMLTextAreaElement>
  resize?: React.CSSProperties['resize']
  rows?: number
  contentBottom?: React.ReactNode
}

export function TextArea(props: TextAreaProps) {
  const {
    className,
    style,
    textAreaRef,
    resize = 'none',
    rows,
    contentBottom,
    inputMode,
    placeholder = ' ', // makes cursor position follow the current language direction when placeholder is empty
    dir,
    ...otherProps
  } = props

  const variantDomProps = getVariantProps(props, 'TextArea')

  const textAreaDir = getTextInputDirection(dir, 'text', inputMode ?? 'text')

  return (
    <div
      className={clsx('vsc-TextArea', className)}
      dir={textAreaDir === 'auto' ? undefined : textAreaDir}
      style={style}
    >
      <AriaTextArea.TextArea
        ref={textAreaRef}
        dir={textAreaDir}
        inputMode={inputMode}
        placeholder={placeholder}
        rows={rows}
        spellCheck={false}
        style={{ '--ovr-TextArea-row-count': rows, resize }}
        {...otherProps}
        {...variantDomProps}
      />

      {contentBottom && <div data-slot='content-bottom'>{contentBottom}</div>}
    </div>
  )
}
