const { defineComponent, h } = require('vue')

const stubCache = new Map()

const createStub = (name) => {
  if (stubCache.has(name)) return stubCache.get(name)
  const Comp = defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      return () => h('div', { ...attrs, 'data-sue': name }, slots.default?.())
    },
  })
  const nested = new Map()
  const proxied = new Proxy(Comp, {
    get(target, prop) {
      if (prop in target) return target[prop]
      if (typeof prop !== 'string' || prop.startsWith('_') || prop === 'then') {
        return undefined
      }
      if (!nested.has(prop)) {
        nested.set(prop, createStub(`${name}.${prop}`))
      }
      return nested.get(prop)
    },
  })
  stubCache.set(name, proxied)
  return proxied
}

const api = {
  open: () => ({}),
  success: () => ({}),
  error: () => ({}),
  warning: () => ({}),
  info: () => ({}),
  loading: () => ({ close: () => undefined }),
  destroy: () => undefined,
}

const exportsObj = new Proxy(
  {
    message: api,
    notification: api,
    theme: {},
    version: '0.0.6',
  },
  {
    get(target, prop) {
      if (prop in target) return target[prop]
      if (typeof prop !== 'string') return undefined
      return createStub(prop)
    },
  }
)

module.exports = exportsObj
module.exports.default = exportsObj
