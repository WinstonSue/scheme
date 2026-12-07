import React from 'react'
import { isFn, isStr, FormPath, each, isValid } from '@w-sue/schema-core-shared'
import { isVoidField } from '@w-sue/schema-core-engine'
import { observer, Observer } from '../reactive-react'
import {
  JSXComponent,
  IComponentMapper,
  IStateMapper,
  ComponentPropsOf,
} from '../types'
import { useField } from '../hooks'
import hoistNonReactStatics from 'hoist-non-react-statics'

export function mapProps<T extends JSXComponent>(
  ...args: IStateMapper<ComponentPropsOf<T>>[]
) {
  return (target: T) => {
    return observer(
      (props: any) => {
        const field = useField()
        const results = args.reduce(
          (props, mapper) => {
            if (isFn(mapper)) {
              props = Object.assign(props, mapper(props, field))
            } else {
              each(mapper, (to, extract) => {
                const extractValue = FormPath.getIn(field, extract)
                const targetValue = isStr(to) ? to : (extract as any)
                const originalValue = FormPath.getIn(props, targetValue)
                if (extract === 'value') {
                  if (to !== extract) {
                    delete props.value
                  }
                }
                if (isValid(originalValue) && !isValid(extractValue)) return
                FormPath.setIn(props, targetValue, extractValue)
              })
            }
            return props
          },
          { ...props }
        )
        return React.createElement(target as React.ElementType, results)
      },
      {
        forwardRef: true,
      }
    )
  }
}

export function mapReadPretty<T extends JSXComponent, C extends JSXComponent>(
  component: C,
  readPrettyProps?: ComponentPropsOf<C>
) {
  return (target: T) => {
    return observer(
      (props) => {
        const field = useField()
        if (!isVoidField(field) && field?.pattern === 'readPretty') {
          return React.createElement(component as React.ElementType, {
            ...readPrettyProps,
            ...props,
          })
        }
        return React.createElement(target as React.ElementType, props)
      },
      {
        forwardRef: true,
      }
    )
  }
}

export function connect<T extends JSXComponent>(
  target: T,
  ...args: IComponentMapper<T>[]
) {
  const Target = args.reduce((target, mapper) => {
    return mapper(target)
  }, target)

  const Destination = React.forwardRef((props: any, ref: any) => {
    return React.createElement(Target as React.ElementType, { ...props, ref })
  })

  if (target) hoistNonReactStatics(Destination, target as any)

  return Destination
}
