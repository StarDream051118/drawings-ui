<script setup lang="ts">
import { ref } from 'vue'
import { DwSlider } from '@star-dream051118/drawings-ui'

const threeLayers = ref(1)
const fiveLayers = ref(2)
</script>

<template>
  <div class="row2">
    <div class="slider-demo-item">
      <p class="slider-demo-label">3 层示例（2 个刻度间隔）</p>
      <DwSlider v-model="threeLayers" :min="0" :max="2" :step="1" ticks aria-label="3 层示例" />
    </div>
    <div class="slider-demo-item">
      <p class="slider-demo-label">5 层示例（4 个刻度间隔）</p>
      <DwSlider v-model="fiveLayers" :min="0" :max="4" :step="1" ticks aria-label="5 层示例" />
    </div>
  </div>
</template>

<style scoped>
.slider-demo-label {
  margin: 0 0 8px;
  color: var(--dw-color-text-diabled);
  font-size: 12px;
}
</style>
