import { createPortalProvider, createPortalRoot } from '../__builtins__/portal'
import { defineComponent, createApp, ref, h, PropType, Component } from 'vue'
import { createForm, IFormProps, Form } from '@w-sue/schema-core'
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
import { Button, Modal } from '@w-sue/design-web-vue'
import { loading } from '../__builtins__'

export interface IFormDialog {
  forOpen(middleware: IMiddleware<IFormProps>): IFormDialog
  forConfirm(middleware: IMiddleware<Form>): IFormDialog
  forCancel(middleware: IMiddleware<Form>): IFormDialog
  open(props?: IFormProps): Promise<any>
  close(): void
}

export interface IModalProps {
  title?: any
  onOk?: (event?: MouseEvent) => void | boolean
  onCancel?: (event?: MouseEvent) => void | boolean
  loadingText?: string
  width?: number | string
  footer?: any
  [key: string]: any
}

type FormDialogRenderer = Component | ((form: Form) => Component)
type ModalTitle = string | number

const isModalTitle = (props: any): props is ModalTitle =>
  isNum(props) || isStr(props) || isBool(props)

const getModalProps = (props: any): IModalProps => {
  if (isModalTitle(props)) {
    return { title: props }
  }
  return props
}

export function FormDialog(
  title: IModalProps | ModalTitle,
  id: string | FormDialogRenderer,
  renderer?: FormDialogRenderer
): IFormDialog {
  if (isFn(id) || (!isStr(id) && !isNum(id))) {
    renderer = id as FormDialogRenderer
    id = 'form-dialog'
  }

  const env = {
    open: false,
    visible: ref(false),
    form: null as Form | null,
    resolve: null as ((v: any) => void) | null,
    reject: null as ((e: any) => void) | null,
    app: null as ReturnType<typeof createPortalRoot> | null,
    host: null as HTMLElement | null,
  }

  const dialogProps = getModalProps(title)
  const openMiddlewares: IMiddleware<IFormProps>[] = []
  const confirmMiddlewares: IMiddleware<Form>[] = []
  const cancelMiddlewares: IMiddleware<Form>[] = []

  const formDialog: IFormDialog = {
    forOpen(middleware) {
      openMiddlewares.push(middleware)
      return formDialog
    },
    forConfirm(middleware) {
      confirmMiddlewares.push(middleware)
      return formDialog
    },
    forCancel(middleware) {
      cancelMiddlewares.push(middleware)
      return formDialog
    },
    async open(formProps?: IFormProps) {
      if (env.visible.value) return
      env.form = env.form ?? createForm(formProps)
      await applyMiddleware(formProps, openMiddlewares)
      env.visible.value = true

      return new Promise((resolve, reject) => {
        env.resolve = resolve
        env.reject = reject

        const container = document.createElement('div')
        document.body.appendChild(container)
        env.host = container

        const DialogComponent = defineComponent({
          setup() {
            return () => {
              const content =
                typeof renderer === 'function'
                  ? (renderer as (form: Form) => Component)(env.form!)
                  : renderer

              const confirm = async () => {
                if (dialogProps.onOk) {
                  if ((await dialogProps.onOk()) === false) return
                }
                await loading(
                  dialogProps.loadingText ?? 'Loading...',
                  async () => {
                    await applyMiddleware(env.form!, confirmMiddlewares)
                    const values = toJS(env.form!.values)
                    resolve(values)
                    formDialog.close()
                  }
                )
              }
              const cancel = async () => {
                if (dialogProps.onCancel) {
                  if ((await dialogProps.onCancel()) === false) return
                }
                await applyMiddleware(env.form!, cancelMiddlewares)
                reject(new Error('cancel'))
                formDialog.close()
              }

              return (
                <Modal
                  {...dialogProps}
                  open={env.visible.value}
                  onCancel={cancel}
                >
                  <FormProvider form={env.form!}>
                    {h(content as any)}
                    <div style={{ marginTop: 16, textAlign: 'right' }}>
                      <Button style={{ marginRight: 8 }} onClick={cancel}>
                        Cancel
                      </Button>
                      <Button type="primary" onClick={confirm}>
                        OK
                      </Button>
                    </div>
                  </FormProvider>
                </Modal>
              )
            }
          },
        })

        env.app = createPortalRoot(container, id as string)
        env.app.render(() => h(DialogComponent))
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
        env.open = false
      }, 300)
    },
  }

  return formDialog
}

FormDialog.Portal = createPortalProvider('form-dialog')

export default FormDialog
