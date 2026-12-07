import { createPortalProvider, createPortalRoot } from '../__builtins__/portal'
import { defineComponent, createApp, ref, h, Component } from 'vue'
import {
  createForm,
  IFormProps,
  Form,
  onFormSubmitSuccess,
} from '@w-sue/schema-core'
import { toJS } from '@w-sue/schema-core-reactive'
import { FormProvider } from '@w-sue/schema-view-vue'
import {
  isNum,
  isStr,
  isBool,
  isFn,
  applyMiddleware,
  IMiddleware,
} from '@w-sue/schema-core-shared'
import { Button, Drawer } from '@w-sue/design-web-vue'
import { loading } from '../__builtins__'

export interface IFormDrawer {
  forOpen(middleware: IMiddleware<IFormProps>): IFormDrawer
  open(props?: IFormProps): Promise<any>
  close(): void
}

export interface IDrawerProps {
  title?: any
  onClose?: (e?: Event) => void | boolean
  loadingText?: string
  width?: number | string
  placement?: 'left' | 'right' | 'top' | 'bottom'
  [key: string]: any
}

type FormDrawerRenderer = Component | ((form: Form) => Component)
type DrawerTitle = string | number

const isDrawerTitle = (props: any): props is DrawerTitle =>
  isNum(props) || isStr(props) || isBool(props)

const getDrawerProps = (props: any): IDrawerProps => {
  if (isDrawerTitle(props)) {
    return { title: props }
  }
  return props
}

export function FormDrawer(
  title: IDrawerProps | DrawerTitle,
  id: string | FormDrawerRenderer,
  renderer?: FormDrawerRenderer
): IFormDrawer {
  if (isFn(id) || (!isStr(id) && !isNum(id))) {
    renderer = id as FormDrawerRenderer
    id = 'form-drawer'
  }

  const env = {
    visible: ref(false),
    form: null as Form | null,
    app: null as ReturnType<typeof createPortalRoot> | null,
    host: null as HTMLElement | null,
  }

  const drawerProps = getDrawerProps(title)
  const openMiddlewares: IMiddleware<IFormProps>[] = []

  const formDrawer: IFormDrawer = {
    forOpen(middleware) {
      openMiddlewares.push(middleware)
      return formDrawer
    },
    async open(formProps?: IFormProps) {
      if (env.visible.value) return
      env.form = env.form ?? createForm(formProps)
      await applyMiddleware(formProps, openMiddlewares)
      env.visible.value = true

      return new Promise((resolve, reject) => {
        const container = document.createElement('div')
        document.body.appendChild(container)
        env.host = container

        const DrawerComponent = defineComponent({
          setup() {
            return () => {
              const content =
                typeof renderer === 'function'
                  ? (renderer as (form: Form) => Component)(env.form!)
                  : renderer

              const confirm = () => {
                loading(drawerProps.loadingText ?? 'Loading...', async () => {
                  await env.form!.submit()
                  const values = toJS(env.form!.values)
                  resolve(values)
                  formDrawer.close()
                }).catch(reject)
              }

              return (
                <Drawer
                  {...drawerProps}
                  open={env.visible.value}
                  extra={
                    drawerProps.extra ?? (
                      <Button type="primary" onClick={confirm}>
                        OK
                      </Button>
                    )
                  }
                  onClose={async (e?: Event) => {
                    if (drawerProps.onClose) {
                      if ((await drawerProps.onClose(e)) === false) return
                    }
                    reject(new Error('close'))
                    formDrawer.close()
                  }}
                >
                  <FormProvider form={env.form!}>
                    {h(content as any)}
                    <div style={{ marginTop: 16, textAlign: 'right' }}>
                      <Button type="primary" onClick={confirm}>
                        OK
                      </Button>
                    </div>
                  </FormProvider>
                </Drawer>
              )
            }
          },
        })

        env.app = createPortalRoot(container, id as string)
        env.app.render(() => h(DrawerComponent))
      })
    },
    close() {
      env.visible.value = false
      setTimeout(() => {
        env.app?.unmount()
        env.host?.parentNode?.removeChild(env.host!)
        env.app = null
        env.host = null
        env.form = null
      }, 300)
    },
  }

  return formDrawer
}

FormDrawer.Portal = createPortalProvider('form-drawer')

export default FormDrawer
