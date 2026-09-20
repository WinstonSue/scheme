import React from 'react'

const svgStyle: React.CSSProperties = {
  width: '1em',
  height: '1em',
  fill: 'currentColor',
  display: 'inline-block',
  verticalAlign: '-0.125em',
}

const Icon = ({ children, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" style={svgStyle} aria-hidden="true" {...props}>
    {children}
  </svg>
)

export const LoadingOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2a10 10 0 1 0 10 10h-2A8 8 0 1 1 12 4V2z" />
  </Icon>
)
export const PlusOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
  </Icon>
)
export const DeleteOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M9 3h6l1 2h5v2H3V5h5zm1 6h2v8h-2zm4 0h2v8h-2zM6 8h12l-1 13H7z" />
  </Icon>
)
export const CopyOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M8 4h10v14h-2V6H8zm-3 3h10v14H5z" />
  </Icon>
)
export const DownOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M7 10l5 5 5-5z" />
  </Icon>
)
export const UpOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M7 14l5-5 5 5z" />
  </Icon>
)
export const MenuOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M4 7h16v2H4zm0 4h16v2H4zm0 4h16v2H4z" />
  </Icon>
)
export const QuestionCircleOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm1 15h-2v-2h2zm1.07-7.75-.9.92A1.75 1.75 0 0 0 12.5 12h-1v-.5c0-.4.16-.78.44-1.06l1.2-1.22A1.5 1.5 0 1 0 11 8h-1a2.5 2.5 0 1 1 4.07 1.25z" />
  </Icon>
)
export const CloseCircleOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm3.5 13.1L14.1 16.5 12 14.4 9.9 16.5 8.5 15.1 10.6 13 8.5 10.9 9.9 9.5 12 11.6 14.1 9.5 15.5 10.9 13.4 13z" />
  </Icon>
)
export const CheckCircleOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.09 4.5-4.5 1.4 1.42z" />
  </Icon>
)
export const ExclamationCircleOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm1 14h-2v-2h2zm0-3h-2V6h2z" />
  </Icon>
)
export const InboxOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M3 6h18v12H3zm2 2v8h14V8h-4l-2 3H11L9 8z" />
  </Icon>
)
export const UploadOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M11 16V8.8L8.4 11.4 7 10l5-5 5 5-1.4 1.4L13 8.8V16zM5 18h14v2H5z" />
  </Icon>
)
export const SearchOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M10 4a6 6 0 1 1 3.8 10.8L18 19l-1.4 1.4-4.2-4.2A6 6 0 0 1 10 4zm0 2a4 4 0 1 0 .001 8.001A4 4 0 0 0 10 6z" />
  </Icon>
)
export const DollarOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M11 4h2v2.1c1.7.3 3 1.6 3 3.4 0 2.3-2 3.3-4 3.7v3.6c.9-.2 1.7-.8 2.1-1.6l1.8.8C15.2 17.4 13.7 18.4 12 18.9V20h-2v-1.1c-1.8-.4-3-1.8-3-3.6h2c0 .9.7 1.6 2 1.8V13c-2-.4-4-1.4-4-3.5 0-1.9 1.4-3.2 3-3.5V4zm2 4.2c.8.2 1.3.7 1.3 1.3 0 .7-.7 1.1-1.3 1.3zM11 11.7v3.6c-.9-.2-1.5-.8-1.5-1.6 0-.8.6-1.4 1.5-2z" />
  </Icon>
)
export const CloseOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z" />
  </Icon>
)
export const EditOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M4 17.2V20h2.8l8.2-8.2-2.8-2.8zm13.7-8.1c.4-.4.4-1 0-1.4l-2.4-2.4c-.4-.4-1-.4-1.4 0l-1.8 1.8 2.8 2.8z" />
  </Icon>
)
export const MessageOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M4 4h16v12H7l-3 3V4zm4 5h8v2H8z" />
  </Icon>
)
export const GithubOutlined = (props: React.SVGProps<SVGSVGElement>) => (
  <Icon {...props}>
    <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
  </Icon>
)
