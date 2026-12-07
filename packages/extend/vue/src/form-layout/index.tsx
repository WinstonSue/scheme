import { ConfigProvider } from '@w-sue/design-web-vue'
import { useSchemaTheme } from '../__builtins__/theme'
import {
  defineComponent,
  provide,
  inject,
  ref,
  computed,
  onMounted,
  onUnmounted,
  watchEffect,
  unref,
  PropType,
} from 'vue'
import { isArr, isValid } from '@w-sue/schema-core-shared'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'

export interface IFormLayoutProps {
  prefixCls?: string
  className?: string
  style?: Record<string, any>
  colon?: boolean
  requiredMark?: boolean | 'optional'
  labelAlign?: 'right' | 'left' | ('right' | 'left')[]
  wrapperAlign?: 'right' | 'left' | ('right' | 'left')[]
  labelWrap?: boolean
  labelWidth?: number
  wrapperWidth?: number
  wrapperWrap?: boolean
  labelCol?: number | number[]
  wrapperCol?: number | number[]
  fullness?: boolean
  size?: 'small' | 'default' | 'medium' | 'large'
  layout?:
    | 'vertical'
    | 'horizontal'
    | 'inline'
    | ('vertical' | 'horizontal' | 'inline')[]
  direction?: 'rtl' | 'ltr'
  inset?: boolean
  shallow?: boolean
  tooltipLayout?: 'icon' | 'text'
  feedbackLayout?: 'loose' | 'terse' | 'popover' | 'none'
  bordered?: boolean
  breakpoints?: number[]
  spaceGap?: number
  gridColumnGap?: number
  gridRowGap?: number
}

export interface IFormLayoutContext
  extends Omit<
    IFormLayoutProps,
    'labelAlign' | 'wrapperAlign' | 'layout' | 'labelCol' | 'wrapperCol'
  > {
  labelAlign?: 'right' | 'left'
  wrapperAlign?: 'right' | 'left'
  layout?: 'vertical' | 'horizontal' | 'inline'
  labelCol?: number
  wrapperCol?: number
  tooltipIcon?: any
}

export const FormLayoutDeepContextKey = Symbol('FormLayoutDeepContext')
export const FormLayoutShallowContextKey = Symbol('FormLayoutShallowContext')

const useLayoutContext = (key: symbol): IFormLayoutContext => {
  const context = inject<any>(key, {})
  return new Proxy({} as IFormLayoutContext, {
    get: (_target, name) => unref(context)?.[name],
    ownKeys: () => Reflect.ownKeys(unref(context) ?? {}),
    getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }),
  })
}
export const useFormDeepLayout = () =>
  useLayoutContext(FormLayoutDeepContextKey)
export const useFormShallowLayout = () =>
  useLayoutContext(FormLayoutShallowContextKey)
export const useFormLayout = (): IFormLayoutContext => {
  const deep = useFormDeepLayout()
  const shallow = useFormShallowLayout()
  return new Proxy({} as IFormLayoutContext, {
    get: (_target, key) => shallow?.[key] ?? deep?.[key],
    ownKeys: () => [
      ...new Set([...Reflect.ownKeys(deep), ...Reflect.ownKeys(shallow)]),
    ],
    getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }),
  })
}

const calcBreakpointIndex = (breakpoints: number[], width: number) => {
  for (let i = 0; i < breakpoints.length; i++) {
    if (width <= breakpoints[i]) return i
  }
  return breakpoints.length - 1
}

const calcFactor = <T,>(value: T | T[], breakpointIndex: number): T => {
  if (Array.isArray(value)) {
    if (breakpointIndex === -1) return value[0]
    return (value[breakpointIndex] ?? value[value.length - 1]) as T
  }
  return value as T
}

const factor = <T,>(value: T | T[], breakpointIndex: number): T =>
  isValid(value) ? calcFactor(value as any, breakpointIndex) : (value as T)

export const FormLayout = defineComponent({
  name: 'FormLayout',
  props: {
    prefixCls: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    colon: Boolean,
    requiredMark: [Boolean, String] as PropType<boolean | 'optional'>,
    labelAlign: [String, Array] as PropType<
      'right' | 'left' | ('right' | 'left')[]
    >,
    wrapperAlign: [String, Array] as PropType<
      'right' | 'left' | ('right' | 'left')[]
    >,
    labelWrap: Boolean,
    labelWidth: Number,
    wrapperWidth: Number,
    wrapperWrap: Boolean,
    labelCol: [Number, Array] as PropType<number | number[]>,
    wrapperCol: [Number, Array] as PropType<number | number[]>,
    fullness: Boolean,
    size: String as PropType<'small' | 'default' | 'medium' | 'large'>,
    layout: [String, Array] as PropType<
      | 'vertical'
      | 'horizontal'
      | 'inline'
      | ('vertical' | 'horizontal' | 'inline')[]
    >,
    direction: String as PropType<'rtl' | 'ltr'>,
    inset: Boolean,
    shallow: { type: Boolean, default: true },
    tooltipLayout: String as PropType<'icon' | 'text'>,
    feedbackLayout: String as PropType<'loose' | 'terse' | 'popover' | 'none'>,
    bordered: Boolean,
    breakpoints: Array as PropType<number[]>,
    spaceGap: Number,
    gridColumnGap: Number,
    gridRowGap: Number,
  },
  setup(props, { slots }) {
    const themeStyle = useSchemaTheme()
    const deepLayout = useFormDeepLayout()
    const containerRef = ref<HTMLDivElement>()
    const resolvedProps = ref<IFormLayoutContext>({ ...(props as any) })

    const updateLayout = () => {
      if (!isArr(props.breakpoints) || !containerRef.value) {
        resolvedProps.value = { ...props } as any
        return
      }
      const { clientWidth } = containerRef.value
      const breakpointIndex = calcBreakpointIndex(
        props.breakpoints!,
        clientWidth
      )
      resolvedProps.value = {
        ...props,
        layout: factor(props.layout, breakpointIndex) as any,
        labelAlign: factor(props.labelAlign, breakpointIndex) as any,
        wrapperAlign: factor(props.wrapperAlign, breakpointIndex) as any,
        labelCol: factor(props.labelCol, breakpointIndex) as any,
        wrapperCol: factor(props.wrapperCol, breakpointIndex) as any,
      }
    }

    watchEffect(updateLayout)

    let resizeObserver: ResizeObserver | null = null

    onMounted(() => {
      updateLayout()
      if (containerRef.value && isArr(props.breakpoints)) {
        resizeObserver = new ResizeObserver(updateLayout)
        resizeObserver.observe(containerRef.value)
      }
    })

    onUnmounted(() => {
      resizeObserver?.disconnect()
    })

    const newDeepLayout = computed<IFormLayoutContext>(() => {
      const base = { ...deepLayout }
      if (!props.shallow) {
        Object.assign(base, resolvedProps.value)
      } else {
        if (resolvedProps.value.size) base.size = resolvedProps.value.size
        if (resolvedProps.value.colon) base.colon = resolvedProps.value.colon
      }
      return base
    })

    provide(FormLayoutDeepContextKey, newDeepLayout)
    provide(
      FormLayoutShallowContextKey,
      computed(() => (props.shallow ? resolvedProps.value : undefined))
    )

    return () => {
      const p = resolvedProps.value as any
      const formPrefixCls = usePrefixCls('form', { prefixCls: props.prefixCls })
      const layoutPrefixCls = usePrefixCls('schema-layout', {
        prefixCls: props.prefixCls,
      })
      const layoutClassName = cls(
        layoutPrefixCls,
        {
          [`${formPrefixCls}-${p.layout}`]: true,
          [`${formPrefixCls}-rtl`]: p.direction === 'rtl',
          [`${formPrefixCls}-${p.size}`]: p.size,
        },
        props.className
      )
      return (
        <div
          ref={containerRef}
          class={layoutClassName}
          style={{ ...themeStyle.value, ...props.style }}
        >
          <ConfigProvider
            componentSize={p.size === 'default' ? 'medium' : p.size}
          >
            {slots.default?.()}
          </ConfigProvider>
        </div>
      )
    }
  },
})
;(FormLayout as any).useFormLayout = useFormLayout
;(FormLayout as any).useFormDeepLayout = useFormDeepLayout
;(FormLayout as any).useFormShallowLayout = useFormShallowLayout

export default FormLayout
