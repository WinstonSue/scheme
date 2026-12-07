import { useContext } from 'react'
import { ConfigProvider } from '@w-sue/design-web-react'

export const usePrefixCls = (
  tag?: string,
  props?: {
    prefixCls?: string
  }
) => {
  if ('ConfigContext' in ConfigProvider) {
    const { getPrefixCls } = useContext(ConfigProvider.ConfigContext)
    return getPrefixCls(tag, props?.prefixCls)
  } else {
    const prefix = props?.prefixCls ?? 'sue-'
    return `${prefix}${tag ?? ''}`
  }
}
