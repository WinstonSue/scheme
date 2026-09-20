import { Ref, onMounted, onUnmounted } from 'vue'

type BasicTarget = Ref<HTMLElement | null | undefined> | HTMLElement | null

const defaultEvent = 'click'

function getTargetElement(
  target?: BasicTarget
): HTMLElement | null | undefined {
  if (!target) return null
  if ('value' in (target as Ref)) {
    return (target as Ref<HTMLElement | null | undefined>).value
  }
  return target as HTMLElement
}

export const useClickAway = (
  onClickAway: (event: MouseEvent | TouchEvent) => void,
  target: BasicTarget | BasicTarget[],
  eventName: string = defaultEvent
) => {
  let handler: (event: any) => void

  onMounted(() => {
    handler = (event: any) => {
      const targets = Array.isArray(target) ? target : [target]
      if (
        targets.some((targetItem) => {
          const el = getTargetElement(targetItem)
          return !el || el.contains(event.target)
        })
      ) {
        return
      }
      onClickAway(event)
    }
    document.addEventListener(eventName, handler)
  })

  onUnmounted(() => {
    if (handler) {
      document.removeEventListener(eventName, handler)
    }
  })
}
