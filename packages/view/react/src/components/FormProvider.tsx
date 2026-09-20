import React from 'react'
import { useAttach } from '../hooks/useAttach'
import { FormContext, ContextCleaner } from '../shared'
import type { ReactFC } from '../reactive-react'
import { IProviderProps } from '../types'

export const FormProvider: ReactFC<IProviderProps> = (props) => {
  const form = useAttach(props.form)
  return (
    <ContextCleaner>
      <FormContext.Provider value={form}>{props.children}</FormContext.Provider>
    </ContextCleaner>
  )
}

FormProvider.displayName = 'FormProvider'
