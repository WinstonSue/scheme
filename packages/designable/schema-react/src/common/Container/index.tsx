import React from 'react'
import { observer } from '@w-sue/schema-view-react'
import { DroppableWidget } from '@designable/react'
import './styles.less'

export const Container: React.FC<React.PropsWithChildren<{}>> = observer(
  (props) => {
  return <DroppableWidget>{props.children}</DroppableWidget>
  }
)

export const withContainer = (Target: React.JSXElementConstructor<any>) => {
  return (props: any) => {
    return (
      <DroppableWidget>
        <Target {...props} />
      </DroppableWidget>
    )
  }
}
