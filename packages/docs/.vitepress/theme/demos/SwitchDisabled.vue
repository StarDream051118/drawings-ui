<script setup lang="ts">
import { ref } from 'vue'
import { DwSwitch } from '@star-dream051118/drawings-ui'

const disabledModel = ref(false)
</script>

<template>
  <div class="row1">
    <DwSwitch v-model="disabledModel" disabled>未开启（禁用）</DwSwitch>
    <DwSwitch :model-value="true" disabled>已开启（禁用）</DwSwitch>
  </div>
</template>
