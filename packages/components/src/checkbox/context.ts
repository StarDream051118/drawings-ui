import type { ComputedRef, InjectionKey, Ref } from 'vue'

export type CheckboxValue = string | number

export interface CheckboxGroupContext {
  /** 当前选中的 value 数组 */
  values: Ref<CheckboxValue[]>
  disabled: ComputedRef<boolean>
  sound: ComputedRef<boolean>
  toggle(value: CheckboxValue): void
}

export const CHECKBOX_GROUP: InjectionKey<CheckboxGroupContext> = Symbol('dw-checkbox-group')
