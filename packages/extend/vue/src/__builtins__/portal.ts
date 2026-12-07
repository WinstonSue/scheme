import {
  Component,
  defineComponent,
  Fragment,
  h,
  onUnmounted,
  shallowReactive,
  Teleport,
  VNode,
} from 'vue'
import { render as vueRender, unmount as vueUnmount } from './render'

const PortalMap = shallowReactive(new Map<string | symbol, VNode | null>())
export interface IPortalProps {
  id?: string | symbol
}

/** Mount beneath the caller's ConfigProvider to retain theme and application context. */
export const createPortalProvider = (id: string | symbol) =>
  defineComponent({
    name: 'SchemaPortal',
    props: { id: [String, Symbol] },
    setup(props, { slots }) {
      const portalId = props.id ?? id
      PortalMap.set(portalId, null)
      onUnmounted(() => PortalMap.delete(portalId))
      return () =>
        h(Fragment, [
          slots.default?.(),
          PortalMap.get(portalId)
            ? h(Teleport, { to: 'body' }, [PortalMap.get(portalId)])
            : null,
        ])
    },
  })

export function createPortalRoot(host: HTMLElement, id: string) {
  function render(renderer?: () => Component | VNode) {
    if (PortalMap.has(id)) PortalMap.set(id, (renderer?.() as VNode) ?? null)
    else if (host && renderer) vueRender(renderer(), {}, host)
  }
  function unmount() {
    if (PortalMap.has(id)) PortalMap.set(id, null)
    else if (host) vueUnmount(host)
    host?.parentNode?.removeChild(host)
  }
  return { render, unmount }
}
