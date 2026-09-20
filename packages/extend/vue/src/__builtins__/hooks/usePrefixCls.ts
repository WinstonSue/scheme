export const usePrefixCls = (
  tag?: string,
  props?: {
    prefixCls?: string
  }
) => {
  const prefix = props?.prefixCls ?? 'sue-'
  return `${prefix}${tag ?? ''}`
}
