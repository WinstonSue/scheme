import { useContentEditableEffect } from '../effects/useContentEditableEffect'
import { MouseClickEvent, MouseDoubleClickEvent } from '../events'
import { globalThisPolyfill } from '@designable/shared'

describe('inline title editing', () => {
  test.each(['Enter', 'leave'])(
    'commits before %s switches the view',
    (action) => {
      jest.useFakeTimers()
      const idle = jest
        .spyOn(globalThisPolyfill as any, 'requestIdleCallback')
        .mockImplementation((callback: any) => {
          callback()
          return 0
        })
      const listeners = new Map<any, (event: any) => void>()
      const node = { props: { title: 'Original' }, takeSnapshot: jest.fn() }
      const engine = {
        props: {
          contentEditableAttrName: 'data-content-editable',
          contentEditableNodeIdAttrName: 'data-editable-node-id',
          nodeIdAttrName: 'data-node-id',
        },
        workbench: {
          activeWorkspace: { operation: { tree: { findById: () => node } } },
        },
        subscribeTo: (event: any, listener: any) =>
          listeners.set(event, listener),
      }
      useContentEditableEffect(engine as any)
      const label = document.createElement('span')
      label.setAttribute('data-content-editable', 'title')
      label.setAttribute('data-editable-node-id', 'field')
      label.textContent = 'Original'
      document.body.append(label)
      listeners.get(MouseDoubleClickEvent)({ data: { target: label } })
      label.textContent = 'Edited title'
      label.dispatchEvent(new Event('input', { bubbles: true }))
      expect(node.props.title).toBe('Original')
      if (action === 'Enter') {
        label.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
      } else {
        listeners.get(MouseClickEvent)({ data: { target: document.body } })
        expect(label.hasAttribute('contenteditable')).toBe(false)
      }
      expect(node.props.title).toBe('Edited title')
      listeners.get(MouseClickEvent)({ data: { target: document.body } })
      jest.runOnlyPendingTimers()
      expect(node.takeSnapshot).toHaveBeenCalledTimes(1)
      label.remove()
      idle.mockRestore()
      jest.useRealTimers()
    }
  )
})
