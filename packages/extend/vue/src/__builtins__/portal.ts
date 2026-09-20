import { App, Component, createApp, h } from 'vue'
import { observable } from '@sue/schema-core-reactive'
import { render as vueRender, unmount as vueUnmount } from './render'

const PortalMap = observable(new Map<string | symbol, Component | null>())

export interface IPortalProps {
  id?: string | symbol
}

export const createPortalProvider = (id: string | symbol) => {
  if (!PortalMap.has(id)) {
    PortalMap.set(id, null)
  }

  return {
    id,
    getPortal() {
      return PortalMap.get(id)
    },
  }
}

export function createPortalRoot(host: HTMLElement, id: string) {
  function render(renderer?: () => Component) {
    if (PortalMap.has(id)) {
      PortalMap.set(id, renderer?.() ?? null)
    } else if (host && renderer) {
      vueRender(renderer(), {}, host)
    }
  }

  function unmount() {
    if (PortalMap.has(id)) {
      PortalMap.set(id, null)
    }
    if (host) {
      vueUnmount(host)
      if (host.parentNode) {
        host.parentNode.removeChild(host)
      }
    }
  }

  return { render, unmount }
}
