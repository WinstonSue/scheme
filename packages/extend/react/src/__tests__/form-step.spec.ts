import { FormStep } from '../form-step'

test('createFormStep clamps the current index and reports navigation results', async () => {
  const formStep = FormStep.createFormStep(0)
  expect(formStep.current).toEqual(0)
  expect(await formStep.back()).toEqual(false)
  formStep.setCurrent(8)
  expect(formStep.current).toEqual(0)
})
