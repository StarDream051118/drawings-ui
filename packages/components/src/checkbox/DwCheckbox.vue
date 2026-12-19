<script setup lang="ts">
import { computed, inject, useAttrs } from 'vue'
import { useSound } from '../composables/useSound'
import { CHECKBOX_GROUP, type CheckboxValue } from './context'

defineOptions({ name: 'DwCheckbox', inheritAttrs: false })

interface Props {
  /** 组内唯一标识；独立模式不使用 */
  value?: CheckboxValue
  disabled?: boolean
  sound?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  sound: true,
})

// 独立模式：v-model 绑定 boolean 选中状态；组内由 DwCheckboxGroup 托管
const model = defineModel<boolean>({ default: false })
const emit = defineEmits<{ (e: 'change', value: boolean): void }>()

const group = inject(CHECKBOX_GROUP, null)

const resolvedDisabled = computed(() => props.disabled || (group?.disabled.value ?? false))
const resolvedSound = computed(() => props.sound && (group?.sound.value ?? true))
const checked = computed(() => {
  if (!group) return model.value
  return props.value !== undefined && group.values.value.includes(props.value)
})

const { playClick } = useSound()

function onChange(event: Event) {
  if (resolvedDisabled.value) return
  const next = (event.target as HTMLInputElement).checked

  if (group) {
    if (props.value !== undefined) group.toggle(props.value)
    return
  }

  model.value = next
  emit('change', next)
}

function onPointerDown(event: PointerEvent) {
  if (resolvedDisabled.value || !resolvedSound.value) return
  playClick(event)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== ' ' && event.key !== 'Spacebar') return
  if (event.repeat) return
  if (resolvedDisabled.value || !resolvedSound.value) return
  playClick()
}

// class / style 留在根 label 上，其余属性（name、id、aria-*、form 等）交给原生 input
const attrs = useAttrs()
const rootClass = computed(() => attrs.class)
const rootStyle = computed(() => attrs.style)
const inputAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs
  return rest
})
</script>

<template>
  <label
    class="dw-checkbox"
    :class="[rootClass, resolvedDisabled && 'dw-checkbox--disabled']"
    :style="rootStyle"
    @pointerdown="onPointerDown"
  >
    <input
      v-bind="inputAttrs"
      type="checkbox"
      class="dw-checkbox__input"
      :checked="checked"
      :disabled="resolvedDisabled"
      @change="onChange"
      @keydown="onKeydown"
    >
    <span v-if="$slots.default" class="dw-checkbox__label"><slot /></span>
  </label>
</template>

<style src="./checkbox.scss" />
