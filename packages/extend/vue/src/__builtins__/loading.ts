import { message } from '@w-sue/design-web-vue'

export const loading = async (
  title: string = 'Loading...',
  processor: () => Promise<any>
) => {
  let hide: (() => void) | null = null
  const timer = setTimeout(() => {
    hide = message.loading(title) as unknown as () => void
  }, 100)
  try {
    return await processor()
  } finally {
    hide?.()
    clearTimeout(timer)
  }
}
