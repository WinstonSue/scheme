import { lazyMerge } from '@w-sue/schema-core-shared'
import {
  computed,
  defineComponent,
  inject,
  provide,
  type Ref,
  Fragment,
  h as hVue,
} from 'vue'
import type { DefineComponent } from 'vue'
import { SchemaExpressionScopeSymbol } from '../shared'
import { IExpressionScopeProps } from '../types'

const ExpressionScopeInner = defineComponent({
  name: 'ExpressionScope',
  inheritAttrs: false,
  props: ['value'],
  setup(props: IExpressionScopeProps, { slots }) {
    const scopeRef = inject<Ref>(SchemaExpressionScopeSymbol)
    const expressionScopeRef = computed(() =>
      lazyMerge(scopeRef.value, props.value)
    )

    provide(SchemaExpressionScopeSymbol, expressionScopeRef)

    return () => {
      const d = slots.default?.()
      const children = d == null ? [] : Array.isArray(d) ? d : [d]
      return hVue(Fragment, {}, children)
    }
  },
})

export const ExpressionScope =
  ExpressionScopeInner as unknown as DefineComponent
