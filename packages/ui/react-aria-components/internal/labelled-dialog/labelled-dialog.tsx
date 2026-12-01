import * as React from 'react'
import * as AriaDialog from 'react-aria-components/Dialog'
import * as AriaHeading from 'react-aria-components/Heading'
import {
  composeRenderProps,
  createContextWithHook,
} from 'visualsonata:ui/utils/index.ts'

const [LabelledDialogContext, useLabelledDialogContext] =
  createContextWithHook<{
    a11yLabel?: string
  }>()

export { useLabelledDialogContext }

export type LabelledDialogProps = React.ComponentProps<
  typeof AriaDialog.Dialog
> & {
  a11yLabel?: string
}

export function LabelledDialog({
  children,
  className,
  style,
  a11yLabel,
  ...otherProps
}: LabelledDialogProps) {
  return (
    <LabelledDialogContext value={{ a11yLabel }}>
      <AriaDialog.Dialog
        className={className}
        style={style}
        {...otherProps}
      >
        {composeRenderProps(children, (children) => {
          return (
            <>
              {a11yLabel && (
                <AriaHeading.Heading
                  className='vs:visually-hidden'
                  slot='title'
                >
                  {a11yLabel}
                </AriaHeading.Heading>
              )}

              {children}
            </>
          )
        })}
      </AriaDialog.Dialog>
    </LabelledDialogContext>
  )
}
