import { App, createApp, Component, h } from 'vue'

const MARK = '__schema_extend_vue_root__'

type ContainerType = HTMLElement & {
  [MARK]?: App
}

export function render(component: Component, props: Record<string, any>, container: ContainerType) {
  const app = createApp({ render: () => h(component, props) })
  app.mount(container)
  container[MARK] = app
}

export function unmount(container: ContainerType) {
  container[MARK]?.unmount()
  delete container[MARK]
}
