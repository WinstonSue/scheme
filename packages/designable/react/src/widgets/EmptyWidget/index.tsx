import React from 'react'
import { useTree, usePrefix } from '../../hooks'
import { observer } from '@w-sue/schema-view-react'
import { IconWidget } from '../IconWidget'
import { useDesigner } from '../../hooks'
import './styles.less'

export interface IEmptyWidgetProps {
  dragTipsDirection?: 'left' | 'right'
  children?: React.ReactNode
}

export const EmptyWidget: React.FC<IEmptyWidgetProps> = observer(
  ({ dragTipsDirection = 'left', children }) => {
  const tree = useTree()
  const prefix = usePrefix('empty')
  const designer = useDesigner()
  const renderEmpty = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="animations">
          <IconWidget
            infer={
              dragTipsDirection !== 'right'
                ? 'DragLeftSourceAnimation'
                : 'DragRightSourceAnimation'
            }
            size={240}
          />
          <IconWidget infer="BatchDragAnimation" size={240} />
        </div>
        <div className="hotkeys-list">
          <div>
            Selection <IconWidget infer="Command" /> + Click /{' '}
            <IconWidget infer="Shift" /> + Click /{' '}
            <IconWidget infer="Command" /> + A
          </div>
          <div>
            Copy <IconWidget infer="Command" /> + C / Paste{' '}
            <IconWidget infer="Command" /> + V
          </div>
          <div>
            Delete <IconWidget infer="Delete" />
          </div>
        </div>
      </div>
    )
  }
  if (!tree?.children?.length) {
    const dataId: Record<string, string> = {}
    if (designer && tree) {
      dataId[designer.props.nodeIdAttrName] = tree.id
    }
    return (
      <div className={prefix} {...dataId}>
        {children ? children : renderEmpty()}
      </div>
    )
  }
  return null
})
