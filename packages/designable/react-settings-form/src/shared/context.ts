import { createContext } from 'react'
import type React from 'react'
import { ISettingFormProps } from '../types'

export const SettingsFormContext: React.Context<ISettingFormProps> =
  createContext<ISettingFormProps>(null)
