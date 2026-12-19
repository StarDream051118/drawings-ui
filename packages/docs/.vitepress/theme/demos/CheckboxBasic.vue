<script setup lang="ts">
import { ref } from 'vue'
import { DwCheckbox } from '@star-dream051118/drawings-ui'

const autoRotate = ref(false)
const showEntity = ref(true)
const showRuler = ref(false)
const introAnimation = ref(false)
</script>

<template>
  <div class="row1">
    <DwCheckbox v-model="autoRotate">自动旋转</DwCheckbox>
    <DwCheckbox v-model="showEntity">显示实体</DwCheckbox>
    <DwCheckbox v-model="showRuler">显示标尺</DwCheckbox>
    <DwCheckbox v-model="introAnimation">入场动画</DwCheckbox>
  </div>
</template>
