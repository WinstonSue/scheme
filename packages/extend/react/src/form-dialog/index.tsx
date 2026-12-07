import React, {
  Fragment,
  useLayoutEffect,
  useState,
  createContext,
  useContext,
} from 'react'
import { createForm, IFormProps, Form } from '@w-sue/schema-core'
import { toJS } from '@w-sue/schema-core-reactive'
import { FormProvider, observer, ReactFC } from '@w-sue/schema-view-react'
import {
  isNum,
  isStr,
  isBool,
  isFn,
  applyMiddleware,
  IMiddleware,
} from '@w-sue/schema-core-shared'
import { Modal, ModalProps } from '@w-sue/design-web-react'
import { loading, createPortalProvider, createPortalRoot } from '../__builtins__'

type FormDialogRenderer =
  | React.ReactElement
  | ((form: Form) => React.ReactElement)

type ModalTitle = string | number | React.ReactElement

const FooterContext = createContext<(node: React.ReactNode) => void>(() => {})

const isModalTitle = (props: any): props is ModalTitle => {
  return (
    isNum(props) || isStr(props) || isBool(props) || React.isValidElement(props)
  )
}

const getModelProps = (props: any): IModalProps => {
  if (isModalTitle(props)) {
    return {
      title: props,
    }
  } else {
    return props
  }
}

export interface IFormDialog {
  forOpen(middleware: IMiddleware<IFormProps>): IFormDialog
  forConfirm(middleware: IMiddleware<Form>): IFormDialog
  forCancel(middleware: IMiddleware<Form>): IFormDialog
  open(props?: IFormProps): Promise<any>
  close(): void
}

export interface IModalProps extends Omit<ModalProps, 'onOk' | 'onCancel' | 'footer'> {
  onOk?: (event: any) => void | boolean
  onCancel?: (event: any) => void | boolean
  loadingText?: React.ReactNode
  footer?: React.ReactNode
}

export function FormDialog(
  title: IModalProps,
  id: string,
  renderer: FormDialogRenderer
): IFormDialog
export function FormDialog(
  title: IModalProps,
  renderer: FormDialogRenderer
): IFormDialog
export function FormDialog(
  title: ModalTitle,
  id: string,
  renderer: FormDialogRenderer
): IFormDialog
export function FormDialog(
  title: ModalTitle,
  renderer: FormDialogRenderer
): IFormDialog
export function FormDialog(title: any, id: any, renderer?: any): IFormDialog {
  if (isFn(id) || React.isValidElement(id)) {
    renderer = id
    id = 'form-dialog'
  }
  const env = {
    host: document.createElement('div'),
    form: null,
    promise: null,
    openMiddlewares: [],
    confirmMiddlewares: [],
    cancelMiddlewares: [],
  }
  const root = createPortalRoot(env.host, id)
  const props = getModelProps(title)
  const modal = {
    ...props,
    afterClose: () => {
      props?.afterClose?.()
      root.unmount()
    },
  }
  const DialogContent = observer(() => {
    return <Fragment>{isFn(renderer) ? renderer(env.form) : renderer}</Fragment>
  })
  const DialogHost: React.FC<{
    open: boolean
    onOk?: () => void
    onCancel?: () => void
  }> = observer(({ open, onOk, onCancel }) => {
    const [footer, setFooter] = useState<React.ReactNode>(modal.footer)
    return (
      <FooterContext.Provider value={setFooter}>
        <Modal
          {...modal}
          open={open}
          footer={footer}
          confirmLoading={env.form?.submitting}
          onCancel={(e) => {
            if (modal?.onCancel?.(e) !== false) {
              onCancel?.()
            }
          }}
          onOk={async (e) => {
            if (modal?.onOk?.(e) !== false) {
              onOk?.()
            }
          }}
        >
          <FormProvider form={env.form}>
            <DialogContent />
          </FormProvider>
        </Modal>
      </FooterContext.Provider>
    )
  })
  const renderDialog = (
    open = true,
    resolve?: () => any,
    reject?: () => any
  ) => {
    return <DialogHost open={open} onOk={resolve} onCancel={reject} />
  }

  document.body.appendChild(env.host)
  const formDialog = {
    forOpen: (middleware: IMiddleware<IFormProps>) => {
      if (isFn(middleware)) {
        env.openMiddlewares.push(middleware)
      }
      return formDialog
    },
    forConfirm: (middleware: IMiddleware<Form>) => {
      if (isFn(middleware)) {
        env.confirmMiddlewares.push(middleware)
      }
      return formDialog
    },
    forCancel: (middleware: IMiddleware<Form>) => {
      if (isFn(middleware)) {
        env.cancelMiddlewares.push(middleware)
      }
      return formDialog
    },
    open: async (props: IFormProps) => {
      if (env.promise) return env.promise
      env.promise = new Promise(async (resolve, reject) => {
        try {
          props = await loading(modal.loadingText, () =>
            applyMiddleware(props, env.openMiddlewares)
          )
          env.form = env.form || createForm(props)
        } catch (e) {
          reject(e)
        }
        root.render(() =>
          renderDialog(
            true,
            () => {
              env.form
                .submit(async () => {
                  await applyMiddleware(env.form, env.confirmMiddlewares)
                  resolve(toJS(env.form.values))
                  formDialog.close()
                })
                .catch(() => {})
            },
            async () => {
              await loading(modal.loadingText, () =>
                applyMiddleware(env.form, env.cancelMiddlewares)
              )
              formDialog.close()
            }
          )
        )
      })
      return env.promise
    },
    close: () => {
      if (!env.host) return
      root.render(() => renderDialog(false))
    },
  }
  return formDialog
}

const DialogFooter: ReactFC = (props) => {
  const setFooter = useContext(FooterContext)
  useLayoutEffect(() => {
    setFooter(props.children)
    return () => setFooter(undefined)
  })
  return null
}

FormDialog.Footer = DialogFooter

FormDialog.Portal = createPortalProvider('form-dialog')

export default FormDialog
