<script setup lang="ts">
import { ref } from 'vue'
import { DwCheckbox, DwCheckboxGroup } from '@star-dream051118/drawings-ui'

const checked = ref(['entity', 'ruler'])
</script>

<template>
  <div class="row1">
    <DwCheckboxGroup v-model="checked">
      <DwCheckbox value="rotate">自动旋转</DwCheckbox>
      <DwCheckbox value="entity">显示实体</DwCheckbox>
      <DwCheckbox value="ruler">显示标尺</DwCheckbox>
      <DwCheckbox value="intro">入场动画</DwCheckbox>
    </DwCheckboxGroup>
  </div>
</template>
