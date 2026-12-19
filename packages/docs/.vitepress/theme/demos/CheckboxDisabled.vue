<script setup lang="ts">
import { ref } from 'vue'
import { DwCheckbox } from '@star-dream051118/drawings-ui'

const disabledModel = ref(false)
</script>

<template>
  <div class="row1">
    <DwCheckbox v-model="disabledModel" disabled>未选中（禁用）</DwCheckbox>
    <DwCheckbox :model-value="true" disabled>已选中（禁用）</DwCheckbox>
  </div>
</template>
