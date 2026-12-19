<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useSound } from '../composables/useSound'

defineOptions({ name: 'DwSwitch', inheritAttrs: false })

interface Props {
  disabled?: boolean
  sound?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  sound: true,
})

const model = defineModel<boolean>({ default: false })
const emit = defineEmits<{ (e: 'change', value: boolean): void }>()

const { playClick } = useSound()

function onChange(event: Event) {
  if (props.disabled) return
  const next = (event.target as HTMLInputElement).checked
  model.value = next
  emit('change', next)
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled || !props.sound) return
  playClick(event)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== ' ' && event.key !== 'Spacebar') return
  if (event.repeat) return
  if (props.disabled || !props.sound) return
  playClick()
}

// class / style 留在根 label 上，其余属性（name、id、aria-* 等）交给原生 input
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
    class="dw-switch"
    :class="[rootClass, disabled && 'dw-switch--disabled']"
    :style="rootStyle"
    @pointerdown="onPointerDown"
  >
    <input
      v-bind="inputAttrs"
      type="checkbox"
      role="switch"
      class="dw-switch__input"
      :checked="model"
      :aria-checked="model ? 'true' : 'false'"
      :disabled="disabled"
      @change="onChange"
      @keydown="onKeydown"
    >
    <span class="dw-switch__track" aria-hidden="true">
      <span class="dw-switch__thumb" />
    </span>
    <span v-if="$slots.default" class="dw-switch__label"><slot /></span>
  </label>
</template>

<style src="./switch.scss" />
