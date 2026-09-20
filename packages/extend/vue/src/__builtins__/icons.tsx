import { defineComponent, h } from 'vue'

const svg = (d: string) =>
  defineComponent({
    name: 'SchemaIcon',
    setup() {
      return () =>
        h(
          'svg',
          {
            viewBox: '0 0 24 24',
            width: '1em',
            height: '1em',
            fill: 'currentColor',
            'aria-hidden': 'true',
            style: { display: 'inline-block', verticalAlign: '-0.125em' },
          },
          [h('path', { d })]
        )
    },
  })

export const LoadingOutlined = svg('M12 2a10 10 0 1 0 10 10h-2A8 8 0 1 1 12 4V2z')
export const PlusOutlined = svg('M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z')
export const DeleteOutlined = svg('M9 3h6l1 2h5v2H3V5h5zm1 6h2v8h-2zm4 0h2v8h-2zM6 8h12l-1 13H7z')
export const CopyOutlined = svg('M8 4h10v14h-2V6H8zm-3 3h10v14H5z')
export const DownOutlined = svg('M7 10l5 5 5-5z')
export const UpOutlined = svg('M7 14l5-5 5 5z')
export const MenuOutlined = svg('M4 7h16v2H4zm0 4h16v2H4zm0 4h16v2H4z')
export const QuestionCircleOutlined = svg(
  'M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm1 15h-2v-2h2zm1.07-7.75-.9.92A1.75 1.75 0 0 0 12.5 12h-1v-.5c0-.4.16-.78.44-1.06l1.2-1.22A1.5 1.5 0 1 0 11 8h-1a2.5 2.5 0 1 1 4.07 1.25z'
)
export const CloseCircleOutlined = svg(
  'M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm3.5 13.1L14.1 16.5 12 14.4 9.9 16.5 8.5 15.1 10.6 13 8.5 10.9 9.9 9.5 12 11.6 14.1 9.5 15.5 10.9 13.4 13z'
)
export const CheckCircleOutlined = svg(
  'M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.09 4.5-4.5 1.4 1.42z'
)
export const ExclamationCircleOutlined = svg(
  'M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm1 14h-2v-2h2zm0-3h-2V6h2z'
)
export const InboxOutlined = svg('M3 6h18v12H3zm2 2v8h14V8h-4l-2 3H11L9 8z')
export const UploadOutlined = svg('M11 16V8.8L8.4 11.4 7 10l5-5 5 5-1.4 1.4L13 8.8V16zM5 18h14v2H5z')
export const CloseOutlined = svg(
  'M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z'
)
export const EditOutlined = svg(
  'M4 17.2V20h2.8l8.2-8.2-2.8-2.8zm13.7-8.1c.4-.4.4-1 0-1.4l-2.4-2.4c-.4-.4-1-.4-1.4 0l-1.8 1.8 2.8 2.8z'
)
export const MessageOutlined = svg('M4 4h16v12H7l-3 3V4zm4 5h8v2H8z')
