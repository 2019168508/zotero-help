import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Zotero Help",
  description: "Zotero 插件指南",
  
  // 1. 强制限定扫描目录为当前项目根目录
  srcDir: '.',
  
  // 2. 忽略无关文件（特别是 node_modules 和任何隐藏的系统缓存）
  srcExclude: [
    '**/node_modules/**',
    '**/.git/**',
    '**/SKILL.md' // 强制排除这个报错的文件名
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '插件指南', link: '/plugins/' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '介绍', link: '/' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/2019168508/zotero-help' }
    ]
  }
})