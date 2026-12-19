# Checkbox 复选框

复选框用于在一组选项里独立勾选某一项。样式采用 Minecraft Java 风格的方形复选框：选中态是绿色填充的方形色块加内外高光，而不是对勾图标。

## 基础用法

每个复选框独立绑定一个布尔值，用默认插槽写标签文字；点击方块或文字都可以切换。

<checkbox-demos-basic />

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DwCheckbox } from '@star-dream051118/drawings-ui'

const autoRotate = ref(false)
const showEntity = ref(true)
</script>

<template>
  <DwCheckbox v-model="autoRotate">自动旋转</DwCheckbox>
  <DwCheckbox v-model="showEntity">显示实体</DwCheckbox>
</template>
```

::: tip
不传插槽时只渲染复选框本身；标签文字做单行省略。`class` / `style` 留在最外层 `<label>` 上，`name`、`id`、`aria-*` 等属性会透传给内部的 `<input type="checkbox">`。
:::

## 交互状态

### `disabled`

禁用时 `opacity` 变 0.4，光标变成 `not-allowed`，不响应点击、键盘切换，也不播放音效。

<checkbox-demos-disabled />

```vue
<template>
  <DwCheckbox v-model="disabledModel" disabled>未选中（禁用）</DwCheckbox>
  <DwCheckbox :model-value="true" disabled>已选中（禁用）</DwCheckbox>
</template>
```

## 复选框组

`DwCheckboxGroup` 用数组 `v-model` 管理一组复选框；每个 `DwCheckbox` 写唯一的 `value`（`string | number`），组内不再使用子项自己的 `v-model`。

<checkbox-demos-group />

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DwCheckbox, DwCheckboxGroup } from '@star-dream051118/drawings-ui'

const checked = ref(['entity', 'ruler'])
</script>

<template>
  <DwCheckboxGroup v-model="checked">
    <DwCheckbox value="rotate">自动旋转</DwCheckbox>
    <DwCheckbox value="entity">显示实体</DwCheckbox>
    <DwCheckbox value="ruler">显示标尺</DwCheckbox>
    <DwCheckbox value="intro">入场动画</DwCheckbox>
  </DwCheckboxGroup>
</template>
```

::: tip
组内出现以下任一情况时会在控制台输出 `[DrawingsUI]` 警告并**整组不渲染**：

- 组里没有任何 `DwCheckbox`（包括子项全被 `v-if` 隐藏）
- 出现非 `DwCheckbox` 的子元素（包括在外面包一层 `<div>`）
- 子项缺少 `value`
- 子项的 `value` 重复

`value` 变化时以当前渲染的子项为准，因此不要用 `<template>` 之外的元素包裹子项。子项若自己写了 `v-model`，会被忽略并给出警告，由 group 统一托管选中状态。
:::

## 键盘操作

- `Tab` 聚焦到复选框，`Space` 切换选中状态
- 聚焦时显示 2px 白色描边（`--dw-color-border-active`）
- 点击 `<label>` 文本与点击方块等效

## 音效

与 Button 相同，按下（鼠标左键 / 触摸）或 `Space` 切换时播放点击音效，可通过 `sound` prop 关闭：

```vue
<template>
  <DwCheckbox :sound="false">无音效</DwCheckbox>
</template>
```

```ts
import { useSound } from '@star-dream051118/drawings-ui'

useSound().setEnabled(false)
```

组内的音效由 `DwCheckboxGroup` 与子项共同决定：两边都开启才播放（取「与」）；整组 `disabled` 时子项也禁用，同时不会播放音效。

## API

### DwCheckbox Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| `modelValue` | 独立模式的选中状态，支持 `v-model`；组内忽略 | `boolean` | `false` |
| `value` | 组内唯一标识；独立模式忽略 | `string \| number` | — |
| `disabled` | 是否禁用；组内与 `DwCheckboxGroup` 的 `disabled` 取「或」 | `boolean` | `false` |
| `sound` | 是否播放音效；组内与 `DwCheckboxGroup` 的 `sound` 取「与」 | `boolean` | `true` |

### DwCheckbox Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| `update:modelValue` | 独立模式选中状态变化 | `boolean` |
| `change` | 独立模式切换完成；组内不发，由 `DwCheckboxGroup` 的 `change` 承担 | `boolean` |

### DwCheckbox Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 标签文字（可空） |

### DwCheckboxGroup Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| `modelValue` | 选中的 value 数组，支持 `v-model` | `(string \| number)[]` | `[]` |
| `disabled` | 是否整组禁用 | `boolean` | `false` |
| `sound` | 是否播放音效 | `boolean` | `true` |

### DwCheckboxGroup Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| `update:modelValue` | 选中数组变化 | `(string \| number)[]` |
| `change` | 用户切换完成 | `(string \| number)[]` |

### DwCheckboxGroup Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 只能放 `DwCheckbox`，每个都必须带唯一的 `value` |

## 设计 Token

| Token | 说明 |
|-------|------|
| `--dw-checkbox-size` | 复选框边长（默认 `14px`） |
| `--dw-color-control-bg` | 未选中底色 |
| `--dw-color-bg-primary` | 选中填充色 |
| `--dw-color-border` | 描边色 |
| `--dw-color-border-active` | 聚焦描边色 |
| `--dw-color-text` | 标签文字颜色 |
| `--dw-control-border-width` | 描边宽度（默认 `2px`） |
| `--dw-control-disabled-opacity` | 禁用透明度（默认 `0.4`） |
| `--dw-spacing-xs` | 复选框与标签的间距（默认 `4px`） |
| `--dw-spacing-sm` | 组内复选框之间的间距（默认 `8px`） |
| `--dw-font-size-sm` | 标签字号（默认 `12px`） |
