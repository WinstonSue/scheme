import React, {
  Fragment,
  useLayoutEffect,
  useState,
  createContext,
  useContext,
} from 'react'
import {
  createForm,
  IFormProps,
  Form,
  onFormSubmitSuccess,
} from '@w-sue/schema-core'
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
import { Drawer, DrawerProps } from '@w-sue/design-web-react'
import { createPortalProvider, createPortalRoot, loading } from '../__builtins__'

type FormDrawerRenderer =
  | React.ReactElement
  | ((form: Form) => React.ReactElement)

type DrawerTitle = string | number | React.ReactElement

type EventType =
  | React.KeyboardEvent<HTMLDivElement>
  | React.MouseEvent<HTMLDivElement | HTMLButtonElement>

const ExtraContext = createContext<(node: React.ReactNode) => void>(() => {})
const FooterContext = createContext<(node: React.ReactNode) => void>(() => {})

const isDrawerTitle = (props: any): props is DrawerTitle => {
  return (
    isNum(props) || isStr(props) || isBool(props) || React.isValidElement(props)
  )
}

const getDrawerProps = (props: any): IDrawerProps => {
  if (isDrawerTitle(props)) {
    return {
      title: props,
    }
  } else {
    return props
  }
}

export interface IFormDrawer {
  forOpen(middleware: IMiddleware<IFormProps>): IFormDrawer
  open(props?: IFormProps): Promise<any>
  close(): void
}

export interface IDrawerProps extends Omit<DrawerProps, 'onClose'> {
  onClose?: (e: EventType) => void | boolean
  loadingText?: React.ReactNode
  extra?: React.ReactNode
  footer?: React.ReactNode
}

export function FormDrawer(
  title: IDrawerProps,
  id: string,
  renderer: FormDrawerRenderer
): IFormDrawer
export function FormDrawer(
  title: IDrawerProps,
  id: FormDrawerRenderer
): IFormDrawer
export function FormDrawer(
  title: DrawerTitle,
  id: string,
  renderer: FormDrawerRenderer
): IFormDrawer
export function FormDrawer(
  title: DrawerTitle,
  id: FormDrawerRenderer
): IFormDrawer
export function FormDrawer(title: any, id: any, renderer?: any): IFormDrawer {
  if (isFn(id) || React.isValidElement(id)) {
    renderer = id
    id = 'form-drawer'
  }
  const env = {
    host: document.createElement('div'),
    openMiddlewares: [],
    form: null,
    promise: null,
  }
  const root = createPortalRoot(env.host, id)
  const props = getDrawerProps(title)
  const drawer = {
    width: '40%',
    ...props,
    onClose: (e: any) => {
      if (props?.onClose?.(e) !== false) {
        formDrawer.close()
      }
    },
    afterOpenChange: (visible: boolean) => {
      props?.afterOpenChange?.(visible)
      if (visible) return
      root.unmount()
    },
  }
  const DrawerContent = observer(() => {
    return <Fragment>{isFn(renderer) ? renderer(env.form) : renderer}</Fragment>
  })
  const DrawerHost: React.FC<{ open: boolean }> = observer(({ open }) => {
    const [extra, setExtra] = useState<React.ReactNode>(drawer.extra)
    const [footer, setFooter] = useState<React.ReactNode>(drawer.footer)
    return (
      <ExtraContext.Provider value={setExtra}>
        <FooterContext.Provider value={setFooter}>
          <Drawer {...drawer} open={open} extra={extra}>
            <FormProvider form={env.form}>
              <DrawerContent />
              {footer}
            </FormProvider>
          </Drawer>
        </FooterContext.Provider>
      </ExtraContext.Provider>
    )
  })
  const renderDrawer = (open = true) => {
    return <DrawerHost open={open} />
  }

  document.body.appendChild(env.host)
  const formDrawer = {
    forOpen: (middleware: IMiddleware<IFormProps>) => {
      if (isFn(middleware)) {
        env.openMiddlewares.push(middleware)
      }
      return formDrawer
    },
    open: (props: IFormProps) => {
      if (env.promise) return env.promise
      env.promise = new Promise(async (resolve, reject) => {
        try {
          props = await loading(drawer.loadingText, () =>
            applyMiddleware(props, env.openMiddlewares)
          )
          env.form =
            env.form ||
            createForm({
              ...props,
              effects(form) {
                onFormSubmitSuccess(() => {
                  resolve(toJS(form.values))
                  formDrawer.close()
                })
                props?.effects?.(form)
              },
            })
        } catch (e) {
          reject(e)
        }
        root.render(() => renderDrawer(false))
        setTimeout(() => {
          root.render(() => renderDrawer(true))
        }, 16)
      })
      return env.promise
    },
    close: () => {
      if (!env.host) return
      root.render(() => renderDrawer(false))
    },
  }
  return formDrawer
}

const DrawerExtra: ReactFC = (props) => {
  const setExtra = useContext(ExtraContext)
  useLayoutEffect(() => {
    setExtra(props.children)
    return () => setExtra(undefined)
  })
  return null
}

const DrawerFooter: ReactFC = (props) => {
  const setFooter = useContext(FooterContext)
  useLayoutEffect(() => {
    setFooter(props.children)
    return () => setFooter(undefined)
  })
  return null
}

FormDrawer.Extra = DrawerExtra

FormDrawer.Footer = DrawerFooter

FormDrawer.Portal = createPortalProvider('form-drawer')

export default FormDrawer
