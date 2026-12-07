import React, { Fragment, useMemo } from 'react'
import { Tabs, Badge, TabsProps } from '@w-sue/design-web-react'
import { model, markRaw } from '@w-sue/schema-core-reactive'
import { TabPaneProps } from '../sue-types'
import {
  useField,
  ReactFC,
  observer,
  useFieldSchema,
  RecursionField,
} from '@w-sue/schema-view-react'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
export interface IFormTab {
  activeKey: string
  setActiveKey(key: string): void
}

export interface IFormTabProps extends TabsProps {
  formTab?: IFormTab
}

export interface IFormTabPaneProps extends TabPaneProps {
  key: string | number
}

interface IFeedbackBadgeProps {
  name: SchemaKey
  tab: React.ReactNode
}

type ComposedFormTab = React.FC<React.PropsWithChildren<IFormTabProps>> & {
  TabPane: React.FC<React.PropsWithChildren<IFormTabPaneProps>>
  createFormTab: (defaultActiveKey?: string) => IFormTab
}

const useTabs = () => {
  const tabsField = useField()
  const schema = useFieldSchema()
  const tabs: { name: SchemaKey; props: any; schema: Schema }[] = []
  schema.mapProperties((schema, name) => {
    const field = tabsField.query(tabsField.address.concat(name)).take()
    if (field?.display === 'none' || field?.display === 'hidden') return
    if (schema['x-component']?.indexOf('TabPane') > -1) {
      tabs.push({
        name,
        props: {
          key: schema?.['x-component-props']?.key || name,
          ...schema?.['x-component-props'],
        },
        schema,
      })
    }
  })
  return tabs
}

const FeedbackBadge: ReactFC<IFeedbackBadgeProps> = observer((props) => {
  const field = useField()
  const errors = field.form.queryFeedbacks({
    type: 'error',
    address: `${field.address.concat(props.name)}.*`,
  })
  if (errors.length) {
    return (
      <Badge size="small" className="errors-badge" count={errors.length}>
        {props.tab}
      </Badge>
    )
  }
  return <Fragment>{props.tab}</Fragment>
})

const createFormTab = (defaultActiveKey?: string) => {
  const formTab = model({
    activeKey: defaultActiveKey,
    setActiveKey(key: string) {
      formTab.activeKey = key
    },
  })
  return markRaw(formTab)
}

export const FormTab: ComposedFormTab = observer(
  ({ formTab, ...props }: IFormTabProps) => {
    const tabs = useTabs()
    const fallbackTab = useMemo(() => createFormTab(), [])
    const _formTab = formTab ?? fallbackTab
    const prefixCls = usePrefixCls('schema-tab', props)
    const activeKey = props.activeKey ?? _formTab?.activeKey

    return (
      <Tabs
        {...props}
        className={cls(prefixCls, props.className)}
        activeKey={activeKey}
        onChange={(key) => {
          props.onChange?.(key)
          _formTab?.setActiveKey?.(key)
        }}
        items={tabs.map(({ props: paneProps, schema, name }, key) => ({
          key: String(paneProps.key ?? key),
          forceRender: true,
          label: <FeedbackBadge name={name} tab={paneProps.tab} />,
          children: <RecursionField schema={schema} name={name} />,
        }))}
      />
    )
  }
) as unknown as ComposedFormTab

const TabPane: React.FC<React.PropsWithChildren<IFormTabPaneProps>> = ({
  children,
}) => {
  return <Fragment>{children}</Fragment>
}

FormTab.TabPane = TabPane
FormTab.createFormTab = createFormTab

export default FormTab
