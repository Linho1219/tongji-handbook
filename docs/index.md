---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: 同济大学学生手册
  tagline: 非官方的同济大学学生手册电子化网站
  actions:
    - theme: alt
      text: 校方发布版本
      link: https://jwc.tongji.edu.cn/_s462/xssc/main.psp
    - theme: alt
      text: GitHub 仓库
      link: https://github.com/Linho1219/tongji-handbook
---

## 目录

<ul>
  <li v-for="item in contents">
    <a :href="`/contents/${item}`">{{ item }}</a>
  </li>
</ul>

<script setup>
import { contents } from './.vitepress/contents'
</script>
