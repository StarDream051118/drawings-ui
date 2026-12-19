<script setup lang="ts">
import { ref } from 'vue'
import { DwSlider } from '@star-dream051118/drawings-ui'

const value = ref(0)
</script>

<template>
  <div class="row1">
    <DwSlider
      v-model="value"
      :min="0"
      :max="0"
      :step="1"
      disabled
      aria-label="禁用示例"
      style="max-width: 420px"
    />
  </div>
</template>
