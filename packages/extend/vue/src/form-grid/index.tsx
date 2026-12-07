import { defineComponent, provide, inject, ref, onMounted, onUnmounted, computed, PropType } from 'vue'
import { markRaw } from '@w-sue/schema-core-reactive'
import { Grid, IGridOptions } from '@w-sue/schema-view-grid'
import { usePrefixCls, pickDataProps } from '../__builtins__'
import { useFormLayout } from '../form-layout'
import cls from 'classnames'

const FormGridContextKey = Symbol('FormGridContext')

export interface IFormGridProps extends IGridOptions {
  grid?: Grid<HTMLElement>
  prefixCls?: string
  className?: string
  style?: Record<string, any>
}

export interface IGridColumnProps {
  gridSpan?: number
  style?: Record<string, any>
  className?: string
}

export const createFormGrid = (props: IFormGridProps) => {
  return markRaw(new Grid(props))
}

export const useFormGrid = (): Grid<HTMLElement> | undefined => {
  return inject(FormGridContextKey, undefined)
}

export const FormGrid = defineComponent({
  name: 'FormGrid',
  props: {
    grid: Object as PropType<Grid<HTMLElement>>,
    prefixCls: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    minColumns: [Number, Array] as PropType<number | number[]>,
    maxColumns: [Number, Array] as PropType<number | number[]>,
    minWidth: [Number, Array] as PropType<number | number[]>,
    maxWidth: [Number, Array] as PropType<number | number[]>,
    breakpoints: Array as PropType<number[]>,
    columnGap: Number,
    rowGap: Number,
    colWrap: { type: Boolean, default: true },
  },
  setup(props, { slots, attrs }) {
    const layout = useFormLayout()
    const containerRef = ref<HTMLDivElement>()

    const options = computed(() => ({
      columnGap: layout?.gridColumnGap ?? 8,
      rowGap: layout?.gridRowGap ?? 4,
      ...props,
    }))

    const grid = computed(() =>
      markRaw(props.grid ? props.grid : new Grid(options.value))
    )

    provide(FormGridContextKey, grid.value)

    let cleanup: (() => void) | void

    onMounted(() => {
      if (containerRef.value) {
        cleanup = grid.value.connect(containerRef.value)
      }
    })

    onUnmounted(() => {
      if (typeof cleanup === 'function') cleanup()
    })

    return () => {
      const prefixCls = usePrefixCls('schema-grid', props)
      const dataProps = pickDataProps(attrs)
      return (
        <div
          {...dataProps}
          class={cls(`${prefixCls}-layout`, props.className)}
          style={{
            ...props.style,
            gridTemplateColumns: grid.value.templateColumns,
            gap: grid.value.gap,
          }}
          ref={containerRef}
        >
          {slots.default?.()}
        </div>
      )
    }
  },
})

export const GridColumn = defineComponent({
  name: 'GridColumn',
  props: {
    gridSpan: { type: Number, default: 1 },
    style: Object as PropType<Record<string, any>>,
    className: String,
  },
  setup(props, { slots }) {
    return () => (
      <div
        class={props.className}
        style={props.style}
        data-grid-span={props.gridSpan}
      >
        {slots.default?.()}
      </div>
    )
  },
})

;(FormGrid as any).createFormGrid = createFormGrid
;(FormGrid as any).useFormGrid = useFormGrid
;(FormGrid as any).GridColumn = GridColumn

export default FormGrid
