<script setup lang="ts">
import { computed } from 'vue'
import { useSound } from '../composables/useSound'

defineOptions({ name: 'DwSlider' })

interface Props {
  min?: number
  max?: number
  step?: number
  /** 是否在轨道内画刻度；只有 (max - min) / step 为正整数时才生效 */
  ticks?: boolean
  disabled?: boolean
  sound?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  step: 1,
  ticks: false,
  disabled: false,
  sound: true,
})

const model = defineModel<number>()
const emit = defineEmits<{ (e: 'change', value: number): void }>()

// 没传 v-model 时显示 min
const value = computed(() => model.value ?? props.min)

const tickIntervals = computed(() => {
  if (!Number.isFinite(props.min) || !Number.isFinite(props.max) || !Number.isFinite(props.step)) return null
  if (props.step <= 0 || props.max <= props.min) return null

  const intervals = (props.max - props.min) / props.step
  if (!Number.isFinite(intervals) || !Number.isInteger(intervals) || intervals <= 0) return null

  return intervals
})

const showTicks = computed(() => props.ticks && tickIntervals.value !== null)

const rootStyle = computed(() => {
  if (!showTicks.value) return undefined
  return { '--dw-slider-steps': String(tickIntervals.value) }
})

const { playClick } = useSound()

function onInput(event: Event) {
  model.value = Number((event.target as HTMLInputElement).value)
}

function onChange(event: Event) {
  emit('change', Number((event.target as HTMLInputElement).value))
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled || !props.sound) return
  playClick(event)
}

const SOUND_KEYS = new Set([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
])

function onKeydown(event: KeyboardEvent) {
  if (!SOUND_KEYS.has(event.key)) return
  if (props.disabled || !props.sound) return
  playClick()
}
</script>

<template>
  <input
    type="range"
    class="dw-slider"
    :class="{ 'dw-slider--ticks': showTicks }"
    :style="rootStyle"
    :value="value"
    :min="min"
    :max="max"
    :step="step"
    :disabled="disabled"
    @input="onInput"
    @change="onChange"
    @pointerdown="onPointerDown"
    @keydown="onKeydown"
  >
</template>

<style src="./slider.scss" />
