import React, { Fragment } from 'react'
import { isFn } from '@w-sue/schema-core-shared'
import { observer } from '../reactive-react'
import { useForm } from '../hooks'
import type { ReactFC } from '../reactive-react'
import { IFormSpyProps } from '../types'

export const FormConsumer: ReactFC<IFormSpyProps> = observer((props) => {
  const children = isFn(props.children) ? props.children(useForm()) : null
  return <Fragment>{children}</Fragment>
})

FormConsumer.displayName = 'FormConsumer'
