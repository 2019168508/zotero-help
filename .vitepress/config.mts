import { defineConfig } from 'vitepress'

const SITE_URL = 'https://zotero.help'
const SITE_NAME = 'Zotero 研助'
const SITE_DESC =
  'Zotero 研助（zotero.help）分享 Zotero 使用经验、精选插件介绍与实测配置教程、常见报错与避坑排查指南，助你构建安静高效的科研文献工作流。'

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title | ${SITE_NAME}`,
  description: SITE_DESC,

  srcDir: '.',
  srcExclude: ['**/node_modules/**', '**/.git/**', '**/SKILL.md'],

  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#FAF9F6' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-cover.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-cover.svg` }]
  ],

  transformHead({ pageData }) {
    const cleanPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = cleanPath ? `${SITE_URL}/${cleanPath}` : `${SITE_URL}/`
    const pageTitle = pageData.title ? `${pageData.title} | ${SITE_NAME}` : SITE_NAME
    const pageDesc = pageData.description || SITE_DESC

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDesc }]
    ]
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: SITE_NAME,

    nav: [
      { text: '首页', link: '/' },
      { text: '使用指南', link: '/guide/', activeMatch: '^/guide/' },
      { text: 'Word 排版', link: '/word/', activeMatch: '^/word/' },
      { text: '插件教程', link: '/plugins/', activeMatch: '^/plugins/' },
      { text: '避坑排查', link: '/faq/', activeMatch: '^/faq/' }
    ],

    sidebar: {
      '/word/': [
        {
          text: 'Word 排版',
          items: [
            { text: '栏目总览', link: '/word/' },
            { text: 'Word 标尺上的四个缩进标记', link: '/word/paragraph-indent-markers' },
            { text: '用制表位排二歧检索表', link: '/word/dichotomous-key-tab-stops' }
          ]
        }
      ],
      '/guide/': [
        {
          text: 'Zotero 使用指南',
          items: [
            { text: '指南总览', link: '/guide/' },
            { text: '批量免费下载中文文献', link: '/guide/batch-import-chinese-papers' },
            { text: '写 SCI 可以引用中文文献吗', link: '/guide/cite-chinese-papers-in-sci' },
            { text: '百度网盘挂载附件做异地同步', link: '/guide/zotero-baidu-netdisk-attachments' },
            { text: '附件跨电脑同步原理', link: '/guide/zotero-linked-attachment-sync-principle' }
          ]
        }
      ],
      '/plugins/': [
        {
          text: '插件介绍与教程',
          items: [
            { text: '插件总览与选型', link: '/plugins/' }
          ]
        },
        {
          text: '站长自研插件',
          collapsed: false,
          items: [
            { text: '自研插件目录', link: '/plugins/originals/' },
            { text: 'Scitila 思提', link: '/plugins/originals/scitila' }
          ]
        }
      ],
      '/faq/': [
        {
          text: '常见问题与避坑',
          items: [
            { text: '报错排查总览', link: '/faq/' },
            { text: 'Antigravity 升级提示无法关闭', link: '/faq/antigravity-update-cannot-close' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索教程或插件',
            buttonAriaLabel: '搜索教程或插件'
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清空关键词',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换至浅色模式',
    darkModeSwitchTitle: '切换至深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/2019168508/zotero-help' }
    ],

    footer: {
      message: '基于真实科研场景沉淀的 Zotero 使用经验与插件文档',
      copyright: 'Copyright © 2026 Zotero 研助 (zotero.help)'
    }
  }
})
