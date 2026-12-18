# 复选框与开关参考样式

本目录是 Drawings 站点渲染器侧栏当前使用的复选框与开关样式，作为后续迁入 DrawingsUI 的静态参考，**不参与 `packages/components` 的构建与发布**。

## 文件

- `checkbox.css`：复选框样式，对应站点 `.renderer-check`（自动旋转 / 显示实体 / 显示标尺 / 入场动画，以及 litematic 子区域的显示与实体勾选）。
- `switch.css`：滑动开关样式，对应站点 `.renderer-switch`（分层「逐层显示」）。
- `preview.html`：可直接在浏览器打开的静态预览，包含未选中、选中、禁用状态。

## 来源

- `drawings/src/features/renderer/styles/renderer.scss`
- 开关上一轮加入的结构：
  - `label.renderer-switch`
  - `input.renderer-switch__input[type="checkbox"][role="switch"]`
  - `span.renderer-switch__track > span.renderer-switch__thumb`
  - `span.renderer-switch__label`

## 依赖的站点变量

CSS 保留站点变量名并附带当前值的 fallback，单独打开 `preview.html` 即可查看：

| 变量 | 当前值 |
| --- | --- |
| `--font-color-primary` | `#ffffff` |
| `--font-size-xsmall` | `12px` |
| `--gap-small` | `4px` |
| `--gap-base` | `10px` |
| `--background-color-secondary` | `#1f1f1f` |
| `--transition-time-fast` | `0.1s` |
| `--renderer-accent-color` | `#00aa00` |
| `--renderer-switch-width` | `40px` |
| `--renderer-switch-height` | `20px` |
| `--renderer-switch-thumb-size` | `12px` |

## 迁入 UI 库时的注意点

- 类名目前沿用站点实现；组件化时建议按 DrawingsUI 约定改为 `DwCheckbox` / `DwSwitch` 及对应前缀。
- 复选框选中态是绿色填充的方形色块加内外高光，不是对勾图标。
- 开关保留原生 checkbox + `role="switch"`，支持 Tab / Space；隐藏输入通过相邻选择器控制轨道和滑块。
- 开关滑块位移 `20px` 按当前 `40px` 轨道、`12px` 滑块、`2px` 内边距计算；调整尺寸 token 时需要同步位移。
- 预览里为了独立展示定义了站点变量和页面背景；正式组件应改用 DrawingsUI 的 `--dw-*` Token。
