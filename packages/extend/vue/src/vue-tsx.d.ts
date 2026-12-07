import 'vue'

declare module 'vue' {
  export interface ComponentCustomProps {
    [key: string]: any
  }
}
