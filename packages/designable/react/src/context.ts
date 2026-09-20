import { createContext, type Context } from 'react'
import { TreeNode, Engine } from '@designable/core'
import {
  IDesignerLayoutContext,
  IWorkspaceContext,
  IDesignerComponents,
} from './types'

export const DesignerComponentsContext: Context<IDesignerComponents> =
  createContext<IDesignerComponents>({})

export const DesignerLayoutContext: Context<IDesignerLayoutContext | null> =
  createContext<IDesignerLayoutContext | null>(null)

export const DesignerEngineContext: Context<Engine | null> =
  createContext<Engine | null>(null)

export const TreeNodeContext: Context<TreeNode | null> =
  createContext<TreeNode | null>(null)

export const WorkspaceContext: Context<IWorkspaceContext | null> =
  createContext<IWorkspaceContext | null>(null)
