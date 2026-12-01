import { clsx } from 'clsx/lite'
import * as React from 'react'
import * as AriaButton from 'react-aria-components/Button'
import * as AriaSelect from 'react-aria-components/Select'
import { IconButton } from 'visualsonata:ui/button/button.tsx'
import {
  type CommonFieldProps,
  FieldDescription,
  FieldError,
  FieldLabel,
  useField,
} from 'visualsonata:ui/form/form.tsx'
import { Icon, type IconProps } from 'visualsonata:ui/icon/icon.tsx'
import {
  ListBox,
  ListBoxPopoverContent,
} from 'visualsonata:ui/list-box/list-box.tsx'
import {
  type OmitStrict,
  type ThemeVariants,
  useTranslation,
} from 'visualsonata:ui/utils/index.ts'

export {
  ListBoxItem as SelectItem,
  type ListBoxItemProps as SelectItemProps,
  ListBoxSection as SelectSection,
  type ListBoxSectionProps as SelectSectionProps,
} from 'visualsonata:ui/list-box/list-box.tsx'

export type SelectFieldProps<T extends object> = OmitStrict<
  React.ComponentProps<typeof AriaSelect.Select<T>>,
  'children' | 'className' | 'style'
> &
  CommonFieldProps &
  ThemeVariants<'SelectField'> & {
    className?: string
    style?: React.CSSProperties
    layout?: 'vertical' | 'horizontal'
    labelAlign?: 'start' | 'end'
    items?: Iterable<T>
    children: React.ReactNode | ((item: T) => React.ReactNode)
    triggerRef?: React.Ref<HTMLButtonElement>
    renderValue?: AriaSelect.SelectValueProps<T>['children']
    withClearButton?: boolean
    contentBefore?: React.ReactNode
    iconBefore?: React.ReactElement<IconProps>
    checkIconPosition?: 'start' | 'end'
  }

export function SelectField<T extends object>(props: SelectFieldProps<T>) {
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
    triggerRef,
    withClearButton = false,
    contentBefore,
    iconBefore,
    checkIconPosition,
    renderValue,
    ...otherProps
  } = useField(props, 'SelectField')

  return (
    <AriaSelect.Select
      className={clsx('vsc-FormField vsc-SelectField', className)}
      isRequired={isRequired}
      {...otherProps}
    >
      <FieldLabel
        a11yLabel={a11yLabel!}
        isRequired={isRequired}
        requiredMark={requiredMark}
      >
        {label}
      </FieldLabel>

      <div className='vsc-SelectControl vsc-FieldControl'>
        {contentBefore && <div data-slot='content-before'>{contentBefore}</div>}

        {iconBefore &&
          React.cloneElement(iconBefore, { 'data-slot': 'icon-before' })}

        <AriaButton.Button
          ref={triggerRef}
          className='vsc-SelectTrigger'
        >
          <AriaSelect.SelectValue className='vsc-SelectValue'>
            {renderValue ??
              ((values: AriaSelect.SelectValueRenderProps<T>) => {
                return values.selectedText
              })}
          </AriaSelect.SelectValue>
        </AriaButton.Button>

        <div data-slot='content-after'>
          <Controls
            isClearButtonDisabled={
              otherProps.isDisabled || otherProps.isReadOnly
            }
            withClearButton={withClearButton}
          />
        </div>
      </div>

      {description && <FieldDescription>{description}</FieldDescription>}

      <FieldError>{errorMessage}</FieldError>

      <ListBoxPopoverContent
        checkIconPosition={checkIconPosition}
        className='vsc-SelectPopover'
      >
        <ListBox items={items}>{children}</ListBox>
      </ListBoxPopoverContent>
    </AriaSelect.Select>
  )
}

function Controls({
  withClearButton,
  isClearButtonDisabled = false,
}: {
  withClearButton: boolean
  isClearButtonDisabled?: boolean
}) {
  const state = React.use(AriaSelect.SelectStateContext)

  const isEmpty = state?.value == null || state?.value === 'null'

  const t = useTranslation()

  return (
    <div
      className='vsc-SelectControls'
      data-empty={isEmpty || undefined}
      data-with-clear-button={withClearButton || undefined}
    >
      <Icon
        className='vsc-SelectControlChevronIcon'
        name='visualsonata:icon/chevron-down'
      />

      {withClearButton && (
        <IconButton
          // TODO update variant
          aria-label={t('clear')}
          className='vsc-SelectClearButton'
          isDisabled={isClearButtonDisabled}
          onPress={() => {
            return state?.setValue(null)
          }}
          slot={null}
        >
          <Icon name='visualsonata:icon/times' />
        </IconButton>
      )}
    </div>
  )
}
