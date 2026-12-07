import React from 'react'
import { ComponentTreeWidget } from '@designable/react'
import { designableComponents } from './designableComponents'

export const Content = () => (
  <ComponentTreeWidget components={designableComponents} />
)
