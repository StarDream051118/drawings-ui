<script setup lang="ts">
import { ref } from 'vue'
import { DwSwitch } from '@star-dream051118/drawings-ui'

const layerByLayer = ref(false)
const showEntities = ref(true)
</script>

<template>
  <div class="row1">
    <DwSwitch v-model="layerByLayer">逐层显示</DwSwitch>
    <DwSwitch v-model="showEntities">显示实体</DwSwitch>
  </div>
</template>
