import { shallowMount } from '@vue/test-utils'
import { observable, autorun } from '@w-sue/schema-core-reactive'
import { defineComponent, h, nextTick } from 'vue'
import { observer } from '../'
import collectData from '../observer/collectData'

test('observer: component', async () => {
  const model = observable<any>({
    age: 10,
    setAge() {
      model.age++
    },
  })
  const Component = observer(
    defineComponent({
      setup() {
        return () =>
          h(
            'button',
            {
              onClick: model.setAge,
            },
            String(model.age)
          )
      },
    })
  )
  const wrapper = shallowMount(Component)
  expect(wrapper.find('button').text()).toBe('10')
  await wrapper.find('button').trigger('click')
  expect(wrapper.find('button').text()).toBe('11')
  wrapper.unmount()
})

test('observer: component with setup', async () => {
  const model = observable<any>({
    age: 30,
    get sub10() {
      return model.age - 10
    },
    get sub20() {
      return model.sub10 - 10
    },
    setAge() {
      model.age++
    },
  })
  const Component = observer(
    defineComponent({
      setup() {
        return () => {
          return h(
            'button',
            {
              onClick: model.setAge,
            },
            String(model.sub20)
          )
        }
      },
    })
  )
  const wrapper = shallowMount(Component)
  expect(wrapper.find('button').text()).toBe('10')
  await wrapper.find('button').trigger('click')
  expect(wrapper.find('button').text()).toBe('11')
  model.age++
  await nextTick()
  expect(wrapper.find('button').text()).toBe('12')
  wrapper.unmount()
})

test('observer: component scheduler', async () => {
  let schedulerRequest: ReturnType<typeof setTimeout> | null = null

  const model = observable<any>({
    age: 10,
    setAge() {
      model.age++
    },
  })
  const Component = observer(
    defineComponent({
      setup() {
        return () =>
          h(
            'button',
            {
              onClick: model.setAge,
            },
            String(model.age)
          )
      },
    }),
    {
      scheduler: (update) => {
        if (schedulerRequest) clearTimeout(schedulerRequest)
        schedulerRequest = setTimeout(() => {
          update()
        }, 100)
      },
    }
  )
  const wrapper = shallowMount(Component)

  expect(wrapper.find('button').text()).toBe('10')

  await wrapper.find('button').trigger('click')
  await new Promise((r) => setTimeout(r, 150))
  expect(wrapper.find('button').text()).toBe('11')

  await wrapper.find('button').trigger('click')
  await new Promise((r) => setTimeout(r, 150))
  expect(wrapper.find('button').text()).toBe('12')

  wrapper.unmount()
})

test('observer: stop tracking if watcher is destroyed', async () => {
  let count = 0
  const model = observable<any>({
    age: 10,
    name: 'test',
  })

  const Component = observer(
    defineComponent({
      name: 'test',
      setup() {
        return () => {
          count++
          return h('div', [model.name, String(model.age)])
        }
      },
    })
  )

  const wrapper = shallowMount(Component)

  const childInst = wrapper.findComponent({ name: 'test' })

  expect(childInst.exists()).toBe(true)
  const internal = (childInst.vm as any).$
  if (internal) {
    internal.isUnmounted = true
  }
  model.age++
  wrapper.unmount()
  expect(count).toEqual(1)
})

test('collectData', async () => {
  const model = observable<any>({
    age: 10,
    name: 'test',
  })

  const target = {
    value: 1,
  }

  const data = collectData(
    {},
    {
      model,
      target,
    }
  )

  const fn1 = jest.fn()
  const fn2 = jest.fn()

  autorun(() => fn1(model.age))
  autorun(() => fn2(data.target.value))

  model.age++
  expect(fn1).toBeCalledTimes(2)

  target.value++
  expect(fn2).toBeCalledTimes(1)
})
