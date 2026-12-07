import { defineComponent, PropType } from 'vue'
import { define, observable, action, markRaw, model } from '@w-sue/schema-core-reactive'
import { Form, VoidField, isFormValidateError } from '@w-sue/schema-core'
import { connect, useField, useFieldSchema, RecursionField } from '@w-sue/schema-view-vue'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
import cls from 'classnames'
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

export interface IFormStepProps {
  formStep?: IFormStep
  current?: number
  className?: string
  style?: Record<string, any>
  [key: string]: any
}

type SchemaStep = {
  name: SchemaKey
  props: any
  schema: Schema
}

type FormStepEnv = {
  form: Form | null
  field: VoidField | null
  steps: SchemaStep[]
}

const parseSteps = (schema: Schema) => {
  const steps: SchemaStep[] = []
  schema.mapProperties((s: Schema, name: SchemaKey) => {
    if (s['x-component']?.indexOf('StepPane') > -1) {
      steps.push({
        name,
        props: s['x-component-props'],
        schema: s,
      })
    }
  })
  return steps
}

export const createFormStep = (defaultCurrent = 0): IFormStep => {
  const env: FormStepEnv = define(
    { form: null, field: null, steps: [] },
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
      env.form?.query(`${env.field?.address}.${name}`).take((field: any) => {
        field.setDisplay(name === currentStep.name ? 'visible' : 'hidden')
      })
    })
  })

  const clamp = (key: number) => {
    if (!env.steps.length) return 0
    return Math.min(Math.max(key, 0), env.steps.length - 1)
  }

  const formStep = model({
    connect(steps: SchemaStep[], field: VoidField) {
      env.steps = steps
      env.form = field?.form as Form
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
        await env.form?.validate()
      } catch (error) {
        if (!isFormValidateError(error)) throw error
      }
      if (env.form?.valid && formStep.allowNext) {
        formStep.setCurrent(formStep.current + 1)
        return true
      }
      return false
    },
    async back() {
      if (!formStep.allowBack) return false
      formStep.setCurrent(formStep.current - 1)
      return true
    },
    async submit(onSubmit: any) {
      return env.form?.submit?.(onSubmit)
    },
  }) as IFormStep
  return markRaw(formStep)
}

export const FormStep = connect(
  defineComponent({
    name: 'FormStep',
    props: {
      formStep: Object as PropType<IFormStep>,
      current: Number,
      className: String,
      style: Object as PropType<Record<string, any>>,
    },
    setup(props) {
      const field = useField<VoidField>()
      const schema = useFieldSchema()

      return () => {
        const prefixCls = usePrefixCls('schema-step', props as { prefixCls?: string })
        const steps = parseSteps(schema.value)
        const current = props.current ?? props.formStep?.current ?? 0
        const bounded = steps.length
          ? Math.min(Math.max(current, 0), steps.length - 1)
          : 0
        props.formStep?.connect?.(steps, field.value)

        const stepItems = steps.map(({ props: stepProps }) => ({
          title: stepProps?.title,
          description: stepProps?.description,
          icon: stepProps?.icon,
          status: stepProps?.status,
        }))

        return (
          <div class={cls(prefixCls, props.className)}>
            <ol class={`${prefixCls}-nav`} style={{ marginBottom: 10, ...props.style }}>
              {stepItems.map((step, key) => (
                <li
                  key={key}
                  class={cls(`${prefixCls}-item`, {
                    [`${prefixCls}-item-active`]: key === bounded,
                  })}
                >
                  <span class={`${prefixCls}-item-index`}>{key + 1}</span>
                  <span class={`${prefixCls}-item-title`}>{step.title}</span>
                </li>
              ))}
            </ol>
            {steps.map(({ name, schema: s }, key) => {
              if (key !== bounded) return null
              return <RecursionField key={key} name={name} schema={s} />
            })}
          </div>
        )
      }
    },
  })
) as any

const StepPane = defineComponent({
  name: 'StepPane',
  setup(_props, { slots }) {
    return () => <>{slots.default?.()}</>
  },
})

;(FormStep as any).StepPane = StepPane
;(FormStep as any).createFormStep = createFormStep

export default FormStep
