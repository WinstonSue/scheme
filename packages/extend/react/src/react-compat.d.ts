import 'react'

declare module 'react' {
  type ReactText = string | number
  type ReactChild = React.ReactElement | string | number
}
