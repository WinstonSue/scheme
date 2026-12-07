import React, { useContext } from 'react'
import { lazyMerge } from '@w-sue/schema-core-shared'
import { SchemaExpressionScopeContext } from '../shared'
import type { ReactFC } from '../reactive-react'
import { IExpressionScopeProps } from '../types'

export const ExpressionScope: ReactFC<IExpressionScopeProps> = (props) => {
  const scope = useContext(SchemaExpressionScopeContext)
  return (
    <SchemaExpressionScopeContext.Provider
      value={lazyMerge(scope, props.value)}
    >
      {props.children}
    </SchemaExpressionScopeContext.Provider>
  )
}
