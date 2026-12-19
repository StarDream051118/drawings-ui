# Switch 开关

开关用于在两个互斥状态之间切换。内部保留原生 checkbox，并加上 `role="switch"`；轨道 40×20，灰色渐变滑块，开启时轨道变绿、滑块右移。

## 基础用法

`v-model` 绑定布尔值，用默认插槽写标签文字；点击轨道或文字都可以切换。

<switch-demos-basic />

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DwSwitch } from '@star-dream051118/drawings-ui'

const layerByLayer = ref(false)
</script>

<template>
  <DwSwitch v-model="layerByLayer">逐层显示</DwSwitch>
</template>
```

::: tip
不传插槽时只渲染开关本身。`class` / `style` 留在最外层 `<label>` 上，`name`、`id`、`aria-*` 等属性会透传给内部的 `<input type="checkbox" role="switch">`。
:::

## 交互状态

### `disabled`

禁用时轨道 `opacity` 变 0.4，光标变成 `not-allowed`，不响应点击、键盘切换，也不播放音效。

<switch-demos-disabled />

```vue
<template>
  <DwSwitch v-model="disabledModel" disabled>未开启（禁用）</DwSwitch>
  <DwSwitch :model-value="true" disabled>已开启（禁用）</DwSwitch>
</template>
```

## 键盘与无障碍

- 隐藏的原生 checkbox 保留键盘可达：`Tab` 聚焦，`Space` 切换
- `role="switch"`，`aria-checked` 始终与选中状态同步
- 聚焦时轨道显示 2px 白色描边（`--dw-color-border-active`）
- 点击 `<label>` 文本与点击轨道等效

## 音效

与 Button 相同，按下（鼠标左键 / 触摸）或 `Space` 切换时播放点击音效，可通过 `sound` prop 关闭：

```vue
<template>
  <DwSwitch :sound="false">无音效</DwSwitch>
</template>
```

```ts
import { useSound } from '@star-dream051118/drawings-ui'

useSound().setEnabled(false)
```

## API

### DwSwitch Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| `modelValue` | 当前是否开启，支持 `v-model` | `boolean` | `false` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `sound` | 是否播放音效 | `boolean` | `true` |

### DwSwitch Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| `update:modelValue` | 开关状态变化 | `boolean` |
| `change` | 用户切换完成 | `boolean` |

### DwSwitch Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 标签文字（可空） |

## 设计 Token

| Token | 说明 |
|-------|------|
| `--dw-switch-width` | 轨道宽度（默认 `40px`） |
| `--dw-switch-height` | 轨道高度（默认 `20px`） |
| `--dw-switch-thumb-size` | 滑块边长（默认 `12px`） |
| `--dw-switch-gap` | 轨道与标签的间距（默认 `10px`） |
| `--dw-color-control-bg` | 未开启时的轨道底色 |
| `--dw-color-bg-primary` | 开启时的轨道底色 |
| `--dw-color-control-thumb-from` / `--dw-color-control-thumb-to` | 滑块渐变上 / 下端 |
| `--dw-color-border` | 描边色 |
| `--dw-color-border-active` | hover / 聚焦描边色 |
| `--dw-color-text` | 标签文字颜色 |
| `--dw-control-border-width` | 描边宽度（默认 `2px`） |
| `--dw-control-inset` | 滑块与轨道的内边距（默认 `2px`） |
| `--dw-control-disabled-opacity` | 禁用透明度（默认 `0.4`） |
| `--dw-transition-fast` | 过渡时长（默认 `0.1s`） |
| `--dw-font-size-sm` | 标签字号（默认 `12px`） |
