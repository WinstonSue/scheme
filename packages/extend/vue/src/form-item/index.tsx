import { useSchemaTheme } from '../__builtins__/theme'
import { defineComponent, ref, provide, PropType } from 'vue'
import cls from 'classnames'
import {
  QuestionCircleOutlined,
  CloseCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from '../__builtins__/icons'
import { ConfigProvider, Tooltip, Popover } from '@w-sue/design-web-vue'
import { isVoidField } from '@w-sue/schema-core'
import { connect, mapProps } from '@w-sue/schema-view-vue'
import {
  useFormLayout,
  useFormShallowLayout,
  FormLayoutShallowContextKey,
} from '../form-layout'
import { usePrefixCls, pickDataProps } from '../__builtins__'

export interface IFormItemProps {
  className?: string
  style?: Record<string, any>
  prefixCls?: string
  label?: any
  colon?: boolean
  tooltip?: any
  tooltipIcon?: any
  layout?: 'vertical' | 'horizontal' | 'inline'
  tooltipLayout?: 'icon' | 'text'
  labelStyle?: Record<string, any>
  labelAlign?: 'left' | 'right'
  labelFor?: string
  labelWrap?: boolean
  labelWidth?: number | string
  wrapperWidth?: number | string
  labelCol?: number
  wrapperCol?: number
  wrapperAlign?: 'left' | 'right'
  wrapperWrap?: boolean
  wrapperStyle?: Record<string, any>
  fullness?: boolean
  addonBefore?: any
  addonAfter?: any
  size?: 'small' | 'default' | 'medium' | 'large'
  inset?: boolean
  extra?: any
  feedbackText?: any
  feedbackLayout?: 'loose' | 'terse' | 'popover' | 'none' | string
  feedbackStatus?: 'error' | 'warning' | 'success' | 'pending' | string
  feedbackIcon?: any
  enableOutlineFeedback?: boolean
  getPopupContainer?: (node: HTMLElement) => HTMLElement
  asterisk?: boolean
  optionalMarkHidden?: boolean
  gridSpan?: number
  bordered?: boolean
}

const ICON_MAP: Record<string, any> = {
  error: <CloseCircleOutlined />,
  success: <CheckCircleOutlined />,
  warning: <ExclamationCircleOutlined />,
}

export const BaseItem = defineComponent({
  name: 'FormItemBase',
  inheritAttrs: false,
  props: {
    className: String,
    style: Object as PropType<Record<string, any>>,
    prefixCls: String,
    label: { default: undefined },
    colon: { type: Boolean, default: undefined },
    tooltip: { default: undefined },
    tooltipIcon: { default: undefined },
    layout: String as PropType<'vertical' | 'horizontal' | 'inline'>,
    tooltipLayout: String as PropType<'icon' | 'text'>,
    labelStyle: Object as PropType<Record<string, any>>,
    labelAlign: String as PropType<'left' | 'right'>,
    labelFor: String,
    labelWrap: Boolean,
    labelWidth: [Number, String],
    wrapperWidth: [Number, String],
    labelCol: Number,
    wrapperCol: Number,
    wrapperAlign: String as PropType<'left' | 'right'>,
    wrapperWrap: Boolean,
    wrapperStyle: Object as PropType<Record<string, any>>,
    fullness: Boolean,
    addonBefore: { default: undefined },
    addonAfter: { default: undefined },
    size: String as PropType<'small' | 'default' | 'medium' | 'large'>,
    inset: Boolean,
    extra: { default: undefined },
    feedbackText: { default: undefined },
    feedbackLayout: String,
    feedbackStatus: String,
    feedbackIcon: { default: undefined },
    enableOutlineFeedback: { type: Boolean, default: true },
    getPopupContainer: Function as PropType<(node: HTMLElement) => HTMLElement>,
    asterisk: Boolean,
    optionalMarkHidden: Boolean,
    gridSpan: Number,
    bordered: { type: Boolean, default: undefined },
  },
  setup(props, { slots, attrs }) {
    const themeStyle = useSchemaTheme()
    const layout = useFormLayout()
    const active = ref(false)

    provide(FormLayoutShallowContextKey, undefined)

    return () => {
      const formLayout = {
        label: props.label,
        layout: props.layout ?? layout.layout ?? 'horizontal',
        colon: props.colon ?? layout.colon ?? true,
        labelAlign:
          (props.layout ?? layout.layout) === 'vertical'
            ? props.labelAlign ?? 'left'
            : props.labelAlign ?? layout.labelAlign ?? 'right',
        labelWrap: props.labelWrap ?? layout.labelWrap,
        labelWidth: props.labelWidth ?? layout.labelWidth,
        wrapperWidth: props.wrapperWidth ?? layout.wrapperWidth,
        labelCol: props.labelCol ?? layout.labelCol,
        wrapperCol: props.wrapperCol ?? layout.wrapperCol,
        wrapperAlign: props.wrapperAlign ?? layout.wrapperAlign ?? 'left',
        wrapperWrap: props.wrapperWrap ?? layout.wrapperWrap,
        fullness: props.fullness ?? layout.fullness,
        size: props.size ?? layout.size,
        inset: props.inset ?? layout.inset,
        asterisk: props.asterisk,
        bordered: props.bordered ?? layout.bordered ?? true,
        feedbackLayout: props.feedbackLayout ?? layout.feedbackLayout ?? 'loose',
        tooltipLayout: props.tooltipLayout ?? layout.tooltipLayout ?? 'icon',
        tooltipIcon: props.tooltipIcon ?? layout.tooltipIcon ?? <QuestionCircleOutlined />,
      }

      const {
        label,
        colon,
        labelAlign,
        wrapperAlign,
        layout: layoutType,
        labelWrap,
        labelWidth,
        wrapperWidth,
        labelCol,
        wrapperCol,
        wrapperWrap,
        fullness,
        size,
        inset,
        asterisk,
        bordered,
        feedbackLayout,
        tooltipLayout,
        tooltipIcon,
      } = formLayout

      const prefixCls = usePrefixCls('schema-item', props)

      let enableCol = false
      const labelStyle: Record<string, any> = { ...(props.labelStyle ?? {}) }
      const wrapperStyle: Record<string, any> = { ...(props.wrapperStyle ?? {}) }

      if (labelWidth || wrapperWidth) {
        if (labelWidth) {
          labelStyle.width = labelWidth === 'auto' ? undefined : labelWidth
          labelStyle.maxWidth = labelWidth === 'auto' ? undefined : labelWidth
        }
        if (wrapperWidth) {
          wrapperStyle.width = wrapperWidth === 'auto' ? undefined : wrapperWidth
          wrapperStyle.maxWidth = wrapperWidth === 'auto' ? undefined : wrapperWidth
        }
      }
      if (labelCol || wrapperCol) {
        if (!labelStyle.width && !wrapperStyle.width && layoutType !== 'vertical') {
          enableCol = true
        }
      }

      const renderLabel = () => {
        if (!label) return null
        return (
          <div
            class={cls({
              [`${prefixCls}-label`]: true,
              [`${prefixCls}-item-col-${labelCol}`]: enableCol && !!labelCol,
            })}
            style={labelStyle}
          >
            <div class={`${prefixCls}-label-content`}>
              <span>
                {asterisk && <span class={`${prefixCls}-asterisk`}>{'*'}</span>}
                <label for={props.labelFor}>{label}</label>
                {!asterisk && !props.optionalMarkHidden && (
                  <span class={`${prefixCls}-optional`}></span>
                )}
              </span>
            </div>
            {props.tooltip && tooltipLayout === 'icon' && (
              <span class={`${prefixCls}-label-tooltip-icon`}>
                <Tooltip placement="top" title={props.tooltip as any}>
                  {tooltipIcon as any}
                </Tooltip>
              </span>
            )}
            {label !== ' ' && (
              <span class={`${prefixCls}-colon`}>{colon ? ':' : ''}</span>
            )}
          </div>
        )
      }

      const children = slots.default?.()

      const formatChildren =
        feedbackLayout === 'popover' ? (
          <Popover
            placement="top"
            content={
              <div
                class={cls({
                  [`${prefixCls}-${props.feedbackStatus}-help`]: !!props.feedbackStatus,
                  [`${prefixCls}-help`]: true,
                })}
              >
                {props.feedbackStatus && ICON_MAP[props.feedbackStatus]}
                {props.feedbackText}
              </div>
            }
            open={!!props.feedbackText}
            getPopupContainer={props.getPopupContainer}
          >
            {children}
          </Popover>
        ) : (
          children
        )

      const dataProps = pickDataProps(attrs)

      return (
        <div
          {...dataProps}
          style={{ ...themeStyle.value, ...(props.style ?? {}), }}
          data-grid-span={props.gridSpan}
          class={cls({
            [`${prefixCls}`]: true,
            [`${prefixCls}-layout-${layoutType}`]: true,
            [`${prefixCls}-${props.feedbackStatus}`]: props.enableOutlineFeedback !== false && !!props.feedbackStatus,
            [`${prefixCls}-feedback-has-text`]: !!props.feedbackText,
            [`${prefixCls}-size-${size}`]: !!size,
            [`${prefixCls}-feedback-layout-${feedbackLayout}`]: !!feedbackLayout,
            [`${prefixCls}-fullness`]: !!fullness || !!inset || !!props.feedbackIcon,
            [`${prefixCls}-inset`]: !!inset,
            [`${prefixCls}-active`]: active.value,
            [`${prefixCls}-inset-active`]: !!inset && active.value,
            [`${prefixCls}-label-align-${labelAlign}`]: true,
            [`${prefixCls}-control-align-${wrapperAlign}`]: true,
            [`${prefixCls}-label-wrap`]: !!labelWrap,
            [`${prefixCls}-control-wrap`]: !!wrapperWrap,
            [`${prefixCls}-bordered-none`]: bordered === false || !!inset || !!props.feedbackIcon,
            [props.className!]: !!props.className,
          })}
          onFocus={() => {
            if (props.feedbackIcon || inset) active.value = true
          }}
          onBlur={() => {
            if (props.feedbackIcon || inset) active.value = false
          }}
        >
          {renderLabel()}
          <div
            class={cls({
              [`${prefixCls}-control`]: true,
              [`${prefixCls}-item-col-${wrapperCol}`]: enableCol && !!wrapperCol && !!label,
            })}
          >
            <div class={`${prefixCls}-control-content`}>
              {props.addonBefore && (
                <div class={`${prefixCls}-addon-before`}>{props.addonBefore}</div>
              )}
              <div
                style={wrapperStyle}
                class={cls({
                  [`${prefixCls}-control-content-component`]: true,
                  [`${prefixCls}-control-content-component-has-feedback-icon`]: !!props.feedbackIcon,
                })}
              >
                <ConfigProvider componentSize={formLayout.size === 'default' ? 'medium' : formLayout.size}>{formatChildren}</ConfigProvider>
                {props.feedbackIcon && (
                  <div class={`${prefixCls}-feedback-icon`}>{props.feedbackIcon}</div>
                )}
              </div>
              {props.addonAfter && (
                <div class={`${prefixCls}-addon-after`}>{props.addonAfter}</div>
              )}
            </div>
            {!!props.feedbackText &&
              feedbackLayout !== 'popover' &&
              feedbackLayout !== 'none' && (
                <div
                  class={cls({
                    [`${prefixCls}-${props.feedbackStatus}-help`]: !!props.feedbackStatus,
                    [`${prefixCls}-help`]: true,
                    [`${prefixCls}-help-enter`]: true,
                    [`${prefixCls}-help-enter-active`]: true,
                  })}
                >
                  {props.feedbackText}
                </div>
              )}
            {props.extra && (
              <div class={`${prefixCls}-extra`}>{props.extra}</div>
            )}
          </div>
        </div>
      )
    }
  },
})

export const FormItem = connect(
  BaseItem,
  mapProps((props: any, field: any) => {
    if (isVoidField(field))
      return {
        label: field.title || props.label,
        asterisk: props.asterisk,
        extra: props.extra || field.description,
      }
    if (!field) return props
    const takeFeedbackStatus = () => {
      if (field.validating) return 'pending'
      return field.decoratorProps.feedbackStatus || field.validateStatus
    }
    const takeMessage = () => {
      const split = (messages: any[]) => {
        return messages.reduce((buf: any[], text: any, index: number) => {
          if (!text) return buf
          return index < messages.length - 1
            ? buf.concat([text, ', '])
            : buf.concat([text])
        }, [])
      }
      if (field.validating) return
      if (props.feedbackText) return props.feedbackText
      if (field.selfErrors.length) return split(field.selfErrors)
      if (field.selfWarnings.length) return split(field.selfWarnings)
      if (field.selfSuccesses.length) return split(field.selfSuccesses)
    }
    const takeAsterisk = () => {
      if (field.required && field.pattern !== 'readPretty') return true
      if ('asterisk' in props) return props.asterisk
      return false
    }
    return {
      label: props.label || field.title,
      feedbackStatus: takeFeedbackStatus(),
      feedbackText: takeMessage(),
      asterisk: takeAsterisk(),
      optionalMarkHidden: field.pattern === 'readPretty' && !('asterisk' in props),
      extra: props.extra || field.description,
    }
  })
) as any

;(FormItem as any).BaseItem = BaseItem

export default FormItem
