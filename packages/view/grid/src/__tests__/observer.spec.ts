import { ChildListMutationObserver } from '../observer'

describe('ChildListMutationObserver', () => {
  const OriginalRO = (global as any).ResizeObserver

  beforeEach(() => {
    document.body.innerHTML = ''
    ;(global as any).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  })

  afterEach(() => {
    ;(global as any).ResizeObserver = OriginalRO
  })

  test('observes added and removed children', () => {
    const root = document.createElement('div')
    const child = document.createElement('span')
    document.body.appendChild(root)
    const callback = jest.fn()
    const observer = new ChildListMutationObserver(callback)
    observer.observe(root, { attributes: true })
    root.appendChild(child)
    observer.handler(
      [
        {
          type: 'childList',
          addedNodes: [child] as any,
          removedNodes: [] as any,
        } as MutationRecord,
      ],
      observer.observer
    )
    expect(callback).toHaveBeenCalled()
    observer.handler(
      [
        {
          type: 'childList',
          addedNodes: [] as any,
          removedNodes: [child] as any,
        } as MutationRecord,
      ],
      observer.observer
    )
    observer.disconnect()
  })
})
