import { reaction } from '@w-sue/schema-core-reactive'
import { cleanupObjectChildren } from '../shared/internals'
import type { JSXComponent, IFieldProps, FormPathPattern } from '../types'
import { Field } from './Field'
import { Form } from './Form'

export class ObjectField<
  Decorator extends JSXComponent = any,
  Component extends JSXComponent = any
> extends Field<Decorator, Component, any, Record<string, any>> {
  displayName = 'ObjectField'
  private additionalProperties: string[] = []
  constructor(
    address: FormPathPattern,
    props: IFieldProps<Decorator, Component>,
    form: Form,
    designable: boolean
  ) {
    super(address, props, form, designable)
    this.makeAutoCleanable()
  }

  protected makeAutoCleanable() {
    this.disposers.push(
      reaction(
        () => Object.keys(this.value || {}),
        (newKeys, oldKeys) => {
          const previousKeys = Array.isArray(oldKeys) ? oldKeys : []
          const removedKeys = previousKeys.filter((key) => !newKeys.includes(key))
          const staleAdditional = this.additionalProperties.filter((key) =>
            removedKeys.includes(key)
          )
          this.additionalProperties = this.additionalProperties.filter((key) =>
            newKeys.includes(key)
          )
          cleanupObjectChildren(this, staleAdditional)
        }
      )
    )
  }

  addProperty = (key: string, value: any) => {
    this.form.setValuesIn(this.path.concat(key), value)
    if (!this.additionalProperties.includes(key)) {
      this.additionalProperties.push(key)
    }
    return this.onInput(this.value)
  }

  removeProperty = (key: string) => {
    this.form.deleteValuesIn(this.path.concat(key))
    const index = this.additionalProperties.indexOf(key)
    if (index >= 0) {
      this.additionalProperties.splice(index, 1)
    }
    return this.onInput(this.value)
  }

  existProperty = (key: string) => {
    return this.form.existValuesIn(this.path.concat(key))
  }
}
