# 滑动条参考样式

本目录是 Drawings 站点渲染器侧栏“分层显示”当前使用的滑动条样式，作为后续迁入 DrawingsUI 的静态参考，**不参与 `packages/components` 的构建与发布**。

## 文件

- `slider.css`：滑动条样式，对应站点 `.renderer-range`，包含悬停描边、禁用、焦点和断点刻度。
- `preview.html`：可直接在浏览器打开的静态预览，展示 3 层、5 层与禁用的 1 层示例。

## 来源

- `drawings/src/features/renderer/styles/renderer.scss`
- 对应组件：`drawings/src/features/renderer/components/LayerControls.vue`

## 使用要点

```html
<input
  class="renderer-range renderer-range--ticks"
  type="range"
  min="0"
  max="2"
  step="1"
  value="1"
  style="--renderer-range-steps: 2"
  aria-label="显示到的最高层"
/>
```

- 可选层数为 `N` 时，`max = N - 1`，`--renderer-range-steps` 也等于 `N - 1`。
- 加上 `.renderer-range--ticks` 才会在滑槽内绘制断点刻度；1 层（禁用）时不要加这个类，也不要设置刻度步数。
- 鼠标悬停在滑动条上时，滑块描边变为白色（`--font-color-primary`），与 DrawingsUI Button 的 hover 效果一致。
- 站点实现里刻度步数是 Vue 通过内联样式写入的，迁移到 UI 库时应由组件 prop（例如 `steps` / `max`）自动生成。
- WebKit 滑块为 14×22px，Firefox 滑块为 10×18px；断点刻度目前按 WebKit 的 14px 宽度对齐。

## 依赖的站点变量

CSS 保留站点变量名并附带当前值的 fallback，单独打开 `preview.html` 即可查看：

| 变量 | 当前值 |
| --- | --- |
| `--font-color-primary` | `#ffffff` |
| `--background-color-secondary` | `#1f1f1f` |
| `--background-color-quaternary` | `#787878` |
| `--renderer-range-thumb-width` | `14px` |
| `--renderer-range-tick-height` | `4px` |

实例级变量：`--renderer-range-steps`（刻度间隔数，等于可选层数减一）。

## 迁入 UI 库时的注意点

- 类名目前沿用站点实现；组件化时建议按 DrawingsUI 约定改为 `DwSlider` / `DwRange` 及对应前缀。
- 滑块悬停描边需要同时处理 `::-webkit-slider-thumb` 与 `::-moz-range-thumb`。
- 断点刻度基于背景渐变实现，不额外增加 DOM 节点；调整滑块宽度 token 时需要同步检查刻度对齐。
- 预览里为了独立展示定义了站点变量和页面背景；正式组件应改用 DrawingsUI 的 `--dw-*` Token。
