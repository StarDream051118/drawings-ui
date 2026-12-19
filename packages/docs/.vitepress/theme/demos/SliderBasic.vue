<script setup lang="ts">
import { ref } from 'vue'
import { DwSlider } from '@star-dream051118/drawings-ui'

const value = ref(30)
</script>

<template>
  <div class="row1">
    <DwSlider v-model="value" aria-label="基础滑动条" style="max-width: 420px" />
  </div>
</template>
