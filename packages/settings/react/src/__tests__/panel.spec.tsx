import React from 'react'
import { render, fireEvent, screen, act } from '@testing-library/react'
import { ConfigPanel, defineSettings, useSettingsCommit } from '../index'
const definition = defineSettings<{ width: number; enabled: boolean }>({
  fields: [
    {
      key: 'width',
      editor: 'number',
      label: 'Width',
      props: { min: 1, max: 1000 },
    },
    { key: 'enabled', editor: 'checkbox', label: 'Enabled' },
  ],
})
describe('controlled settings panel', () => {
  it('waits for IME completion and applies numeric constraints to immediate edits', async () => {
    const commit = jest.fn()
    const immediate = defineSettings<{ name: string; width: number }>({
      fields: [
        { key: 'name', editor: 'text', label: 'Name', commit: 'change' },
        {
          key: 'width',
          editor: 'number',
          label: 'Width',
          commit: 'change',
          props: { min: 1, max: 100, precision: 1 },
        },
      ],
    })
    render(
      <ConfigPanel
        definition={immediate}
        values={{ name: '', width: 10 }}
        identity="ime"
        onCommit={commit}
      />
    )
    const name = screen.getByLabelText('Name')
    fireEvent.compositionStart(name)
    fireEvent.change(name, { target: { value: '中文' } })
    fireEvent.keyDown(name, { key: 'Enter', isComposing: true })
    expect(commit).not.toHaveBeenCalled()
    await act(async () => fireEvent.compositionEnd(name))
    fireEvent.blur(name)
    expect(commit.mock.calls.map(([request]) => request.changes)).toEqual([
      [{ key: 'name', kind: 'set', value: '中文' }],
    ])
    const width = screen.getByLabelText('Width')
    fireEvent.change(width, { target: { value: '101' } })
    fireEvent.blur(width)
    expect(commit).toHaveBeenCalledTimes(1)
    await act(async () =>
      fireEvent.change(width, { target: { value: '12.34' } })
    )
    expect(commit.mock.calls[1][0].changes).toEqual([
      { key: 'width', kind: 'set', value: 12.3 },
    ])
  })
  it('preserves explicit accessible names independently from localized field titles', async () => {
    const labels = defineSettings<{ shadow: string }>({
      fields: [
        {
          key: 'shadow',
          editor: 'select',
          label: '阴影',
          props: { attributes: { 'aria-label': 'Shadow' } },
          options: [
            { value: 'none', label: '无' },
            { value: 'md', label: '中' },
          ],
        },
      ],
    })
    const commit = jest.fn()
    render(
      <ConfigPanel
        definition={labels}
        values={{ shadow: 'none' }}
        identity="labels"
        onCommit={commit}
      />
    )
    await act(async () =>
      fireEvent.change(screen.getByLabelText('Shadow'), {
        target: { value: 'md' },
      })
    )
    expect(commit.mock.calls[0][0].changes).toEqual([
      { key: 'shadow', kind: 'set', value: 'md' },
    ])
  })
  it('hydrates without committing, retains drafts, submits Enter once and cancels Escape', async () => {
    const commit = jest.fn()
    const view = render(
      <ConfigPanel
        definition={definition}
        values={{ width: 10, enabled: true }}
        identity="one"
        onCommit={commit}
      />
    )
    const input = screen.getByLabelText('Width')
    fireEvent.change(input, { target: { value: '20' } })
    expect(commit).not.toHaveBeenCalled()
    view.rerender(
      <ConfigPanel
        definition={definition}
        values={{ width: 15, enabled: true }}
        identity="one"
        onCommit={commit}
      />
    )
    expect((input as HTMLInputElement).value).toBe('20')
    await act(async () => fireEvent.keyDown(input, { key: 'Enter' }))
    fireEvent.blur(input)
    expect(commit).toHaveBeenCalledTimes(1)
    expect(commit.mock.calls[0][0].changes).toEqual([
      { key: 'width', kind: 'set', value: 20 },
    ])
    fireEvent.change(input, { target: { value: '30' } })
    fireEvent.keyDown(input, { key: 'Escape' })
    fireEvent.blur(input)
    expect((input as HTMLInputElement).value).toBe('15')
    expect(commit).toHaveBeenCalledTimes(1)
  })
  it('restores rejected drafts and displays the host error', async () => {
    const commit = jest.fn(() => ({
      status: 'rejected' as const,
      message: 'Denied',
    }))
    render(
      <ConfigPanel
        definition={definition}
        values={{ width: 10, enabled: true }}
        identity="one"
        onCommit={commit}
      />
    )
    fireEvent.change(screen.getByLabelText('Width'), {
      target: { value: '20' },
    })
    await act(async () =>
      fireEvent.keyDown(screen.getByLabelText('Width'), { key: 'Enter' })
    )
    expect((screen.getByLabelText('Width') as HTMLInputElement).value).toBe(
      '10'
    )
    expect(screen.getByRole('alert').textContent).toBe('Denied')
  })
  it('validates a batch atomically and keeps reset distinct from setting a default', async () => {
    type Values = { width: number; enabled: boolean }
    function Actions() {
      const commit = useSettingsCommit<Values>()
      return (
        <>
          <button
            onClick={() =>
              commit([
                { key: 'enabled', kind: 'set', value: true },
                { key: 'width', kind: 'set', value: -1 },
              ])
            }
          >
            Invalid batch
          </button>
          <button onClick={() => commit([{ key: 'width', kind: 'reset' }])}>
            Inherit
          </button>
        </>
      )
    }
    const commit = jest.fn()
    const validated = defineSettings<Values>({
      fields: [
        {
          key: 'width',
          editor: 'number',
          label: 'Width',
          validate: (value) => (value < 1 ? 'Invalid width' : undefined),
        },
        { key: 'enabled', editor: 'checkbox' },
      ],
    })
    render(
      <ConfigPanel
        definition={validated}
        values={{ width: 10, enabled: false }}
        identity="one"
        onCommit={commit}
      >
        <Actions />
      </ConfigPanel>
    )
    await act(async () => fireEvent.click(screen.getByText('Invalid batch')))
    expect(commit).not.toHaveBeenCalled()
    await act(async () => fireEvent.click(screen.getByText('Inherit')))
    expect(commit.mock.calls[0][0].changes).toEqual([
      { key: 'width', kind: 'reset' },
    ])
  })
  it('drops drafts on selection and permission changes, ignores late async results', async () => {
    let reject: (value: {
      status: 'rejected'
      message: string
    }) => void = () => {}
    const commit = jest.fn(
      () =>
        new Promise<{ status: 'rejected'; message: string }>((resolve) => {
          reject = resolve
        })
    )
    const view = render(
      <ConfigPanel
        definition={definition}
        values={{ width: 10, enabled: true }}
        identity="one"
        onCommit={commit}
      />
    )
    fireEvent.change(screen.getByLabelText('Width'), {
      target: { value: '20' },
    })
    fireEvent.keyDown(screen.getByLabelText('Width'), { key: 'Enter' })
    view.rerender(
      <ConfigPanel
        definition={definition}
        values={{ width: 40, enabled: false }}
        identity="two"
        disabled
        onCommit={commit}
      />
    )
    await act(async () => reject({ status: 'rejected', message: 'old target' }))
    expect(screen.queryByRole('alert')).toBeNull()
    expect((screen.getByLabelText('Width') as HTMLInputElement).value).toBe(
      '40'
    )
    expect(commit).toHaveBeenCalledTimes(1)
  })
  it('validates drafts and emits only edited mixed values', async () => {
    const commit = jest.fn()
    render(
      <ConfigPanel
        definition={definition}
        values={{ width: 10, enabled: false }}
        identity="one"
        fieldStates={{ width: { mixed: true } }}
        onCommit={commit}
      />
    )
    fireEvent.change(screen.getByLabelText('Width'), {
      target: { value: '-1' },
    })
    fireEvent.keyDown(screen.getByLabelText('Width'), { key: 'Enter' })
    expect(screen.getByRole('alert')).toBeTruthy()
    fireEvent.blur(screen.getByLabelText('Width'))
    expect(commit).not.toHaveBeenCalled()
    await act(async () => fireEvent.click(screen.getByLabelText('Enabled')))
    expect(commit.mock.calls[0][0].changes).toEqual([
      { key: 'enabled', kind: 'set', value: true },
    ])
  })
})
