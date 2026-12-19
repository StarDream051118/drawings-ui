# 设计 Token

DrawingsUI 通过 CSS 自定义属性实现主题系统，你可以在运行时动态切换。

## 引入

- 引入组件样式 `@star-dream051118/drawings-ui/style.css` 时，Token 已一并包含，无需额外引入。
- 只想要变量、不引入组件样式时（例如在业务组件里复用配色），单独引入 `tokens.css`：

```ts
import '@star-dream051118/drawings-ui/tokens.css'
```

## 按钮颜色

### 默认按钮

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-bg` | `#6F6F6F` | 背景色 |
| `--dw-color-bg-active` | `#2C2C2C` | 按下背景色 |
| `--dw-color-bg-disabled` | `#2C2C2C` | 禁用背景色 |
| `--dw-color-text` | `#FFFFFF` | 文字颜色 |
| `--dw-color-text-diabled` | `#A0A0A0` | 禁用文字颜色 |
| `--dw-color-border` | `#000000` | 边框色 |
| `--dw-color-border-active` | `#FFFFFF` | hover / 选中描边色 |
| `--dw-color-hover-border` | `var(--dw-color-border-active)` | 旧名，保留兼容 |
| `--dw-text-color-shadow` | `1px 1px #3F3F3F` | 文字压印阴影 |
| `--dw-text-disabled-color-shadow` | `1px 1px #282828` | 禁用文字压印阴影 |
| `--dw-shadow-base` | `inset -3px 0 #00000038, inset 0 -6px #00000038, inset 3px 3px #FFFFFF66` | 按钮立体阴影 |

### Primary 按钮

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-bg-primary` | `#00AA00` | 背景色 |
| `--dw-color-bg-primary-active` | `#002A00` | 按下背景色 |
| `--dw-color-bg-primary-disabled` | `#002A00` | 禁用背景色 |

### Danger 按钮

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-bg-danger` | `#AA0000` | 背景色 |
| `--dw-color-bg-danger-active` | `#2A0000` | 按下背景色 |
| `--dw-color-bg-danger-disabled` | `#2A0000` | 禁用背景色 |

## 间距

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-spacing-base` | `3px` | 基础间距（Tabs 标签缝隙、Tooltip 纵向内边距等） |
| `--dw-spacing-xs` | `4px` | 超小间距 |
| `--dw-spacing-sm` | `8px` | 小间距 |
| `--dw-spacing-md` | `12px` | 中间距 |
| `--dw-spacing-lg` | `16px` | 大间距 |

## 宽度

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-width-md` | `150px` | medium 按钮宽度 |
| `--dw-width-xl` | `300px` | large 按钮宽度 |

## 字号

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-font-size-sm` | `12px` | 小号 |
| `--dw-font-size-base` | `16px` | 基础 |
| `--dw-font-size-lg` | `18px` | 大号 |

## TabStrip 页签栏

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-tabstrip-gap` | `6px` | 页签之间的缝隙 |
| `--dw-tabstrip-tab-width` | `300px` | 单个页签宽度（会被 `size` 覆盖） |
| `--dw-tabstrip-tab-height` | `40px` | 未选中页签高度 |
| `--dw-tabstrip-tab-height-selected` | `55px` | 选中页签高度 |
| `--dw-tabstrip-line-height` | `6px` | 描边线高度（3px 高光 + 3px 实色） |
| `--dw-tabstrip-border-width` | `3px` | 像素描边宽度（页签边框、断口内缩、内容区底边共用） |
| `--dw-tabstrip-blur` | `3px` | 背景模糊程度（会被 `bg-blur` 覆盖） |
| `--dw-color-tabstrip-bg` | `rgba(0, 0, 0, 0.9)` | 未选中页签底色 / 描边线实色 |
| `--dw-color-tabstrip-content` | `rgba(0, 0, 0, 0.3)` | 内容区与选中页签底色 |
| `--dw-color-tabstrip-highlight` | `rgba(255, 255, 255, 0.2)` | 高光描边色 |

## 字体

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-font-family` | `'mc-font', -apple-system, BlinkMacSystemFont, sans-serif` | 全局字体 |

## 文本选区

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-selection-bg` | `#FFFFFF` | 选中文字的背景色 |
| `--dw-color-selection-text` | `#201FFF` | 选中文字的颜色 |
| `--dw-text-selection-shadow` | `1px 1px #C7C7FF` | 选中文字的压印阴影 |

## Input 输入框

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-input-bg` | `#000000` | 输入框背景色 |
| `--dw-color-input-border` | `#A0A0A0` | 默认描边色 |
| `--dw-input-height` | `46px` | 输入框高度 |
| `--dw-color-input-placeholder-text` | `#545454` | 占位符文字颜色 |
| `--dw-color-input-placeholder-shadow-text` | `1px 1px #141414` | 占位符压印阴影 |

## Tooltip 悬浮提示

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-tooltip-bg` | `#0F000F` | 提示框背景 |
| `--dw-color-tooltip-text` | `#FFFFFF` | 提示文字颜色 |
| `--dw-color-tooltip-shadow` | `#23015A` | 像素描边颜色 |
| `--dw-tooltip-inset` | `2px` | 描边厚度 / 内缩尺寸 |
| `--dw-tooltip-border` | `calc(var(--dw-tooltip-inset) * -1)` | 外侧描边偏移，一般不用改 |
| `--dw-tooltip-shadow` | 组合好的 `box-shadow` | 完整描边阴影，可整体替换 |
| `--dw-tooltip-gap` | `25px` | 与光标的间距 |
| `--dw-tooltip-z-index` | `9999` | 层级 |

## 表单控件通用

Checkbox / CheckboxGroup / Switch / Slider 共用：

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-color-control-bg` | `#1f1f1f` | 复选框、开关轨道、滑动条轨道的底色 |
| `--dw-color-control-thumb-from` | `#9a9a9a` | 滑块渐变上端 |
| `--dw-color-control-thumb-to` | `#6f6f6f` | 滑块渐变下端 |
| `--dw-color-control-line` | `#787878` | 滑动条轨道内描边与刻度颜色 |
| `--dw-control-border-width` | `2px` | 表单控件描边宽度 |
| `--dw-control-inset` | `2px` | 开关滑块与轨道的内边距 |
| `--dw-control-disabled-opacity` | `0.4` | 禁用态透明度 |
| `--dw-transition-fast` | `0.1s` | 开关过渡时长 |

## Checkbox 复选框

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-checkbox-size` | `14px` | 复选框边长 |

## Switch 开关

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-switch-width` | `40px` | 轨道宽度 |
| `--dw-switch-height` | `20px` | 轨道高度 |
| `--dw-switch-thumb-size` | `12px` | 滑块边长（同时决定右移距离） |
| `--dw-switch-gap` | `10px` | 轨道与标签的间距 |

## Slider 滑动条

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dw-slider-height` | `12px` | 轨道高度 |
| `--dw-slider-thumb-width` | `14px` | WebKit 滑块宽度（也用于刻度对齐） |
| `--dw-slider-thumb-height` | `22px` | WebKit 滑块高度 |
| `--dw-slider-thumb-width-firefox` | `10px` | Firefox 滑块宽度 |
| `--dw-slider-thumb-height-firefox` | `18px` | Firefox 滑块高度 |
| `--dw-slider-tick-height` | `4px` | 刻度高度 |

## 使用示例

### 全局覆盖

```css
/* 在项目入口覆盖默认值 */
:root {
  --dw-color-bg: #333333;
  --dw-color-text: #FFFFFF;
}
```

### 暗色模式

```css
.dark {
  --dw-color-bg: #1a1a1a;
  --dw-color-text: #e0e0e0;
  --dw-color-border: #333333;
}
```

### 动态切换

```ts
// 运行时切换主题
document.documentElement.style.setProperty('--dw-color-bg', '#333333')
```
