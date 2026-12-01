import { defineConfig } from 'vitepress'
import { contents } from './contents.ts'
import mdPangu from './pangu.ts'
import pangu from 'pangu'

export default defineConfig({
  title: '同济学生手册',
  description: '非官方同济大学学生手册电子化网站',
  lang: 'zh-CN',
  cleanUrls: true,
  head: [
    ['meta', { name: 'darkreader-lock' }],
    ['meta', { name: 'color-scheme', content: 'dark light' }],
  ],
  themeConfig: {
    search: { provider: 'local' },
    outline: { level: [2, 3], label: '本页大纲' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/Linho1219/tongji-handbook' }],
    editLink: {
      pattern: 'https://github.com/Linho1219/tongji-handbook/blob/main/docs/:path?plain=1',
      text: '在 GitHub 上查看此页',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '项目目录',
    notFound: {
      quote: '仓库中找不到这个页面，其可能已被移动或删除。',
      linkText: '返回首页',
      linkLabel: '返回首页',
    },
    footer: {
      message:
        '本站内容基于 2026 年 8 月版《同济大学学生手册》整理，版权归原作者所有，任何事项请以校方原版为准',
    },
    sidebar: contents.map((item) => ({
      text: pangu.spaceText(
        item
          .replace(/^(?:同济大学)?(?:学生|本科生)?/, '')
          .replace(/（/g, '(')
          .replace(/）/g, ')'),
      ),
      link: `/contents/${item}`,
    })),
  },
  markdown: {
    config: (md) => {
      md.use(mdPangu)
    },
  },
})
