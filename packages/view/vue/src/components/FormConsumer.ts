import { defineComponent } from 'vue'
import type { DefineComponent } from 'vue'
import { observer } from '../reactive-vue'
import { useForm } from '../hooks'
import h from '../shared/h'

const FormConsumerInner = defineComponent({
    name: 'FormConsumer',
    inheritAttrs: false,
    setup(props, { slots }) {
      const formRef = useForm()
      return () => {
        // just like <Fragment>
        return h(
          'div',
          { style: { display: 'contents' } },
          {
            default: () =>
              slots.default?.({
                form: formRef.value,
              }),
          }
        )
      }
    },
  })

export default observer(FormConsumerInner, {
    // make sure observables updated <cannot be tracked by tests>
    scheduler: /* istanbul ignore next */ (update) =>
      Promise.resolve().then(update),
  }) as unknown as DefineComponent
