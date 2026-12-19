# Slider 滑动条

滑动条用于在一个数值范围内连续或按步进选择。它是对原生 `<input type="range">` 的样式封装：12px 高的深色凹槽轨道、灰色渐变滑块，悬停时滑块描边变白（与 Button 的 hover 效果一致）；拖动、触摸与键盘行为全部交给原生 input。

## 基础用法

<slider-demos-basic />

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DwSlider } from '@star-dream051118/drawings-ui'

const value = ref(30)
</script>

<template>
  <DwSlider v-model="value" aria-label="基础滑动条" />
</template>
```

`min` 默认 0，`max` 默认 100，`step` 默认 1。`class`、`style`、`aria-label` 等属性会原样落在原生 input 上。

## 刻度

`ticks` 开启后按 `(max - min) / step` 画刻度；只有段数为正整数时才绘制，否则不画刻度也不警告。刻度用轨道背景渐变实现，不额外增加 DOM 节点。

<slider-demos-ticks />

```vue
<script setup lang="ts">
import { ref } from 'vue'

const threeLayers = ref(1)
const fiveLayers = ref(2)
</script>

<template>
  <!-- 3 层：max = 3 - 1 = 2 -->
  <DwSlider v-model="threeLayers" :min="0" :max="2" :step="1" ticks aria-label="3 层示例" />
  <!-- 5 层：max = 5 - 1 = 4 -->
  <DwSlider v-model="fiveLayers" :min="0" :max="4" :step="1" ticks aria-label="5 层示例" />
</template>
```

::: tip
可选层数为 N 时，`max = N - 1`、`step = 1`、`ticks`；1 层（`max` 与 `min` 相等）不会画刻度。

组件会把段数写入实例变量 `--dw-slider-steps` 供刻度背景使用；刻度按 WebKit 的 `--dw-slider-thumb-width` 对齐（Firefox 滑块较窄，刻度位置可能略有偏差，与参考样式一致）。
:::

## 交互状态

### `disabled`

禁用时 `opacity` 变 0.4，光标变成 `not-allowed`，不响应拖动、键盘操作，也不播放音效。

<slider-demos-disabled />

```vue
<template>
  <DwSlider v-model="value" :min="0" :max="0" :step="1" disabled aria-label="禁用示例" />
</template>
```

## 键盘操作

原生 range 的键盘行为：

- `←` / `→` / `↑` / `↓` 步进或步退，`Home` / `End` 跳到最小 / 最大值，`PageUp` / `PageDown` 按页步进
- 聚焦时显示 2px 白色描边（`--dw-color-border-active`）
- 鼠标悬停在滑块上时描边变白

## 音效

按下开始拖动时播放一次点击音效；键盘操作时每次步进播放一次。程序化修改 `v-model` 不播放音效。

```vue
<template>
  <DwSlider v-model="value" :sound="false" />
</template>
```

```ts
import { useSound } from '@star-dream051118/drawings-ui'

useSound().setEnabled(false)
```

## API

### DwSlider Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| `modelValue` | 当前数值，支持 `v-model`；拖动过程中持续更新 | `number` | —（显示 `min`） |
| `min` | 最小值 | `number` | `0` |
| `max` | 最大值 | `number` | `100` |
| `step` | 步长，必须为正数 | `number` | `1` |
| `ticks` | 是否显示刻度 | `boolean` | `false` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `sound` | 是否播放音效 | `boolean` | `true` |

### DwSlider Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| `update:modelValue` | 值变化（拖动中实时触发） | `number` |
| `change` | 用户确认值（松手 / 键盘操作对应的原生 change） | `number` |

### DwSlider Slots

无。

::: tip
`modelValue` 越界时不会自动改值，只是原生 input 会把显示值夹在 `[min, max]` 内；请保证绑定值在范围内。
:::

## 设计 Token

| Token | 说明 |
|-------|------|
| `--dw-slider-height` | 轨道高度（默认 `12px`） |
| `--dw-slider-thumb-width` | WebKit 滑块宽度，同时用于刻度对齐（默认 `14px`） |
| `--dw-slider-thumb-height` | WebKit 滑块高度（默认 `22px`） |
| `--dw-slider-thumb-width-firefox` | Firefox 滑块宽度（默认 `10px`） |
| `--dw-slider-thumb-height-firefox` | Firefox 滑块高度（默认 `18px`） |
| `--dw-slider-tick-height` | 刻度高度（默认 `4px`） |
| `--dw-color-control-bg` | 轨道底色 |
| `--dw-color-control-line` | 轨道内描边与刻度颜色 |
| `--dw-color-control-thumb-from` / `--dw-color-control-thumb-to` | 滑块渐变上 / 下端 |
| `--dw-color-border` | 描边色 |
| `--dw-color-border-active` | hover / 聚焦描边色 |
| `--dw-control-border-width` | 描边宽度（默认 `2px`） |
| `--dw-control-disabled-opacity` | 禁用透明度（默认 `0.4`） |
