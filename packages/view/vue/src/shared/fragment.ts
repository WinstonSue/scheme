import { Fragment as VueFragment } from 'vue'
import type { DefineComponent } from '../types'

/** Marker for {@link ../shared/h.ts compatibleCreateElement} to substitute the real Fragment. */
export const Fragment = '#fragment'

export const FragmentComponent = VueFragment as unknown as DefineComponent<{}>
