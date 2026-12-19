import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
// 组件源码在 packages/docs 之外，Vite 默认只监听 root，这里手动加进来才能热更新
const componentsSrc = resolve(__dirname, '../../components/src')

export default defineConfig({
  title: 'DrawingsUI',
  description: 'Vue 3 + SCSS 组件库',
  base: '/drawings-ui/',

  vite: {
    plugins: [
      {
        name: 'dw:watch-components',
        configureServer(server) {
          server.watcher.add(componentsSrc)
        },
      },
    ],
    resolve: {
      alias: {
        '@star-dream051118/drawings-ui': resolve(__dirname, '../../components/src'),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'DrawingsUI',

    nav: [
      { text: '文档', link: '/guide/getting-started' },
      { text: '组件', link: '/components/' },
    ],

    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '设计 Token', link: '/guide/design-tokens' },
          { text: '常见问题', link: '/guide/faq' },
        ],
      },
      {
        text: '基础组件',
        items: [
          { text: '组件总览', link: '/components/' },
          { text: 'Button 按钮', link: '/components/button' },
          { text: 'Input 输入框', link: '/components/input' },
          { text: 'Checkbox 复选框', link: '/components/checkbox' },
          { text: 'Switch 开关', link: '/components/switch' },
          { text: 'Slider 滑动条', link: '/components/slider' },
          { text: 'Tooltip 悬浮提示', link: '/components/tooltip' },
          { text: 'Tabs 标签栏', link: '/components/tabs' },
          { text: 'TabStrip 页签栏', link: '/components/tab-strip' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/StarDream051118/drawings-ui' },
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 DrawingsUI',
    },

    outline: {
      level: [2, 3],
      label: '页面导航',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
  },
})
