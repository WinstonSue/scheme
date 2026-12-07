import { Field } from '@w-sue/schema-core'
import React from 'react'
import { useField } from '@w-sue/schema-view-react'
import { displayValue, optionLabel, maskOTP } from './value'

export const ValuePreview: React.FC<any> = ({ value, className, style }) => (
  <span className={className} style={style}>
    {displayValue(value)}
  </span>
)

export const OptionPreview: React.FC<any> = ({
  value,
  options,
  className,
  style,
}) => {
  const field = useField<Field>()
  return (
    <span className={className} style={style}>
      {optionLabel(value, field?.dataSource ?? options)}
    </span>
  )
}

export const OTPPreview: React.FC<any> = ({
  value,
  mask,
  className,
  style,
}) => (
  <span className={className} style={style}>
    {displayValue(maskOTP(value, mask))}
  </span>
)
