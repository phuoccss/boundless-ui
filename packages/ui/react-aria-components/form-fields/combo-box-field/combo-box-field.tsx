import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaComboBox from 'react-aria-components/ComboBox'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import { Input } from 'visualsonata:ui/input/input.tsx'
import {
  ListBox,
  ListBoxPopoverContent,
} from 'visualsonata:ui/list-box/list-box.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useResizeObserver,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export {
  ListBoxItem as ComboBoxItem,
  type ListBoxItemProps as ComboBoxItemProps,
  ListBoxSection as ComboBoxSection,
  type ListBoxSectionProps as ComboBoxSectionProps,
} from 'visualsonata:ui/list-box/list-box.tsx'

export type ComboBoxFieldProps<T extends object> = OmitStrict<
  AriaComboBox.ComboBoxProps<T>,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'ComboBoxField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    items?: Iterable<T>
    children: React.ReactNode | ((item: T) => React.ReactNode)
    withClearButton?: boolean
    placeholder?: string
    inputRef?: React.Ref<HTMLInputElement>
    contentBefore?: React.ReactNode
    iconBefore?: React.ReactElement<IconProps>
    checkIconPosition?: 'start' | 'end'
  }

export function ComboBoxField<T extends object>(props: ComboBoxFieldProps<T>) {
  const {
    className,
    label,
    a11yLabel,
    description,
    additionalHint,
    errorMessage,
    isRequired,
    requiredMark,
    items,
    children,
    placeholder,
    inputRef,
    withClearButton = false,
    contentBefore,
    iconBefore,
    checkIconPosition,
    dir,
    ...otherProps
  } = useField(props, 'ComboBoxField')

  const wrapperRef = React.useRef<HTMLDivElement>(null)

  const [inputWrapperRect, setInputWrapperRect] =
    React.useState<DOMRect | null>(null)

  const onResize = React.useCallback(() => {
    if (wrapperRef.current) {
      setInputWrapperRect(
        wrapperRef.current
          .querySelector('[data-slot="control"]')!
          .getBoundingClientRect()
      )
    }
  }, [])

  useResizeObserver({
    ref: wrapperRef,
    onResize,
  })

  return (
    <AriaComboBox.ComboBox
      className={clsx('vsc-FormField vsc-ComboBoxField', className)}
      isRequired={isRequired}
      {...otherProps}
      ref={wrapperRef}
    >
      <FieldLabel
        a11yLabel={a11yLabel!}
        isRequired={isRequired}
        requiredMark={requiredMark}
      >
        {label}
      </FieldLabel>

      <Input
        className='vsc-FieldControl'
        contentAfter={
          <Controls
            isClearButtonDisabled={
              otherProps.isDisabled || otherProps.isReadOnly
            }
            withClearButton={withClearButton}
          />
        }
        contentBefore={contentBefore}
        // TODO
        // dir={dir ?? 'auto'}
        iconBefore={iconBefore}
        inputRef={inputRef}
        placeholder={placeholder}
      />

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>

      <ListBoxPopoverContent
        checkIconPosition={checkIconPosition}
        className='vsc-ComboBoxPopover'
        style={{
          '--trigger-width': inputWrapperRect?.width + 'px',
          '--trigger-left': inputWrapperRect?.left + 'px',
        }}
      >
        <ListBox items={items}>{children}</ListBox>
      </ListBoxPopoverContent>
    </AriaComboBox.ComboBox>
  )
}

function Controls({
  withClearButton,
  isClearButtonDisabled = false,
}: {
  withClearButton: boolean
  isClearButtonDisabled?: boolean
}) {
  const state = React.use(AriaComboBox.ComboBoxStateContext)

  const isEmpty = state?.value == null

  const t = useTranslation()

  return (
    <div className='vsc-ComboBoxControls'>
      {withClearButton && !isEmpty && (
        <IconButton
          // TODO update variant
          aria-label={t('clear')}
          className='vsc-ComboBoxClearButton'
          isDisabled={isClearButtonDisabled}
          onPress={() => {
            return state?.setValue(null)
          }}
          slot={null}
        >
          <Icon name='visualsonata:icon/times' />
        </IconButton>
      )}

      <IconButton
        // TODO update variant
        // ? a11yLabel is not required as labelling is handled by react-aria-components
        aria-label={undefined!}
        className='vsc-ComboBoxExpandButton'
      >
        <Icon name='visualsonata:icon/chevrons-up-down' />
      </IconButton>
    </div>
  )
}
