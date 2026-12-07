import { IFormFeedback } from '../types'

export class FormValidateError extends Error implements ArrayLike<IFormFeedback> {
  name = 'FormValidateError'
  feedbacks: IFormFeedback[]
  errors: IFormFeedback[]
  [index: number]: IFormFeedback

  constructor(feedbacks: IFormFeedback[] = []) {
    super('The form validation failed')
    this.feedbacks = feedbacks
    this.errors = feedbacks
    feedbacks.forEach((item, index) => {
      this[index] = item
    })
    Object.setPrototypeOf(this, FormValidateError.prototype)
  }

  get length() {
    return this.feedbacks.length
  }

  map<T>(
    callback: (value: IFormFeedback, index: number, array: IFormFeedback[]) => T,
    thisArg?: any
  ) {
    return this.feedbacks.map(callback, thisArg)
  }

  forEach(
    callback: (value: IFormFeedback, index: number, array: IFormFeedback[]) => void,
    thisArg?: any
  ) {
    return this.feedbacks.forEach(callback, thisArg)
  }

  filter(
    callback: (
      value: IFormFeedback,
      index: number,
      array: IFormFeedback[]
    ) => unknown,
    thisArg?: any
  ) {
    return this.feedbacks.filter(callback, thisArg)
  }

  [Symbol.iterator]() {
    return this.feedbacks[Symbol.iterator]()
  }
}

export const isFormValidateError = (error: any): error is FormValidateError => {
  if (error instanceof FormValidateError) return true
  return Array.isArray(error)
}
