import React, { Fragment } from 'react'
import { define, observable, action, markRaw, model } from '@w-sue/schema-core-reactive'
import cls from 'classnames'
import { Form, VoidField, isFormValidateError } from '@w-sue/schema-core'
import {
  connect,
  useField,
  observer,
  useFieldSchema,
  RecursionField,
} from '@w-sue/schema-view-react'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
import { usePrefixCls } from '../__builtins__'

export interface IFormStep {
  connect: (steps: SchemaStep[], field: VoidField) => void
  current: number
  allowNext: boolean
  allowBack: boolean
  setCurrent(key: number): void
  submit: Form['submit']
  next(): Promise<boolean>
  back(): Promise<boolean>
}

export interface IStepProps {
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  status?: string
  [key: string]: any
}

export interface IFormStepProps {
  formStep?: IFormStep
  className?: string
  current?: number
  style?: React.CSSProperties
}

type ComposedFormStep = React.FC<React.PropsWithChildren<IFormStepProps>> & {
  StepPane: React.FC<React.PropsWithChildren<IStepProps>>
  createFormStep: (defaultCurrent?: number) => IFormStep
}

type SchemaStep = {
  name: SchemaKey
  props: any
  schema: Schema
}

type FormStepEnv = {
  form: Form
  field: VoidField
  steps: SchemaStep[]
}

const parseSteps = (schema: Schema) => {
  const steps: SchemaStep[] = []
  schema.mapProperties((schema, name) => {
    if (schema['x-component']?.indexOf('StepPane') > -1) {
      steps.push({
        name,
        props: schema['x-component-props'],
        schema,
      })
    }
  })
  return steps
}

const createFormStep = (defaultCurrent = 0): IFormStep => {
  const env: FormStepEnv = define(
    {
      form: null,
      field: null,
      steps: [],
    },
    {
      form: observable.ref,
      field: observable.ref,
      steps: observable.shallow,
    }
  )

  const setDisplay = action.bound((target: number) => {
    const currentStep = env.steps[target]
    if (!currentStep) return
    env.steps.forEach(({ name }) => {
      env.form.query(`${env.field.address}.${name}`).take((field) => {
        if (name === currentStep.name) {
          field.setDisplay('visible')
        } else {
          field.setDisplay('hidden')
        }
      })
    })
  })

  const clamp = (key: number) => {
    if (!env.steps.length) return 0
    return Math.min(Math.max(key, 0), env.steps.length - 1)
  }

  const next = action.bound(() => {
    if (formStep.allowNext) {
      formStep.setCurrent(formStep.current + 1)
    }
  })

  const back = action.bound(() => {
    if (formStep.allowBack) {
      formStep.setCurrent(formStep.current - 1)
    }
  })

  const formStep: IFormStep = model({
    connect(steps, field) {
      env.steps = steps
      env.form = field?.form
      env.field = field
    },
    current: defaultCurrent,
    setCurrent(key: number) {
      const nextIndex = clamp(key)
      setDisplay(nextIndex)
      formStep.current = nextIndex
    },
    get allowNext() {
      return formStep.current < env.steps.length - 1
    },
    get allowBack() {
      return formStep.current > 0
    },
    async next() {
      try {
        await env.form.validate()
      } catch (error) {
        if (!isFormValidateError(error)) {
          throw error
        }
      }
      if (env.form.valid && formStep.allowNext) {
        next()
        return true
      }
      return false
    },
    async back() {
      if (!formStep.allowBack) return false
      back()
      return true
    },
    async submit(onSubmit) {
      return env.form?.submit?.(onSubmit)
    },
  })
  return markRaw(formStep)
}

export const FormStep = connect(
  observer(({ formStep, className, ...props }: IFormStepProps) => {
    const field = useField<VoidField>()
    const prefixCls = usePrefixCls('schema-step')
    const schema = useFieldSchema()
    const steps = parseSteps(schema)
    const current = props.current ?? formStep?.current ?? 0
    const bounded = steps.length
      ? Math.min(Math.max(current, 0), steps.length - 1)
      : 0
    formStep?.connect?.(steps, field)
    return (
      <div className={cls(prefixCls, className)}>
        <ol className={`${prefixCls}-nav`} style={{ marginBottom: 10, ...props.style }}>
          {steps.map(({ props: stepProps }, key) => (
            <li
              key={key}
              className={cls(`${prefixCls}-item`, {
                [`${prefixCls}-item-active`]: key === bounded,
              })}
            >
              <span className={`${prefixCls}-item-index`}>{key + 1}</span>
              <span className={`${prefixCls}-item-title`}>{stepProps?.title}</span>
            </li>
          ))}
        </ol>
        {steps.map(({ name, schema }, key) => {
          if (key !== bounded) return
          return <RecursionField key={key} name={name} schema={schema} />
        })}
      </div>
    )
  })
) as unknown as ComposedFormStep

const StepPane: React.FC<React.PropsWithChildren<IStepProps>> = ({
  children,
}) => {
  return <Fragment>{children}</Fragment>
}

FormStep.StepPane = StepPane
FormStep.createFormStep = createFormStep

export default FormStep
