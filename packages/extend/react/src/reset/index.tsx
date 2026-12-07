import React from 'react'
import { Button } from '@w-sue/design-web-react'
import { ButtonProps } from '@w-sue/design-web-react'
import { IFieldResetOptions, IFormFeedback, isForm } from '@w-sue/schema-core'
import { useParentForm } from '@w-sue/schema-view-react'

export interface IResetProps extends IFieldResetOptions, ButtonProps {
  onClick?: (e: React.MouseEvent<Element, MouseEvent>) => any
  onResetValidateSuccess?: (payload: any) => void
  onResetValidateFailed?: (feedbacks: IFormFeedback[]) => void
}

export const Reset: React.FC<React.PropsWithChildren<IResetProps>> = ({
  forceClear,
  validate,
  onResetValidateSuccess,
  onResetValidateFailed,
  ...props
}) => {
  const parent = useParentForm()
  return (
    <Button
      {...props}
      onClick={(e) => {
        if (props.onClick) {
          if (props.onClick(e) === false) return
        }
        const options: IFieldResetOptions = { forceClear, validate }
        const resetPromise = isForm(parent)
          ? parent.reset('*', options)
          : parent.reset(options)
        resetPromise
          .then(onResetValidateSuccess)
          .catch(onResetValidateFailed)
      }}
    >
      {props.children}
    </Button>
  )
}

export default Reset
