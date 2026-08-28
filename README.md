# Sympo: 基于Astro的轻量极简风静态网站生成器

基于[Astro](https://github.com/withastro/astro)的个人项目，旨在练习前端能力，以及搭建一个完整的轻量博客框架

不断开发完善中

# 使用

在项目根目录下创建_posts目录用于存放所有的.md文章。所有的.md中须包含以下frontmatter

```md
---
title: "250929"
date: 2025-09-30 00:16:20
tags: ["diary", "log"]
description: "概括与描述"
---
```

完成内容创作后运行

```sh
npm run dev
```

预览网站

运行

```sh
npm run build
```

在根目录下产生dist，可将其部署到生产环境

# 我的个人网站

访问 [BlueBits](https://sydx.dpdns.org) 查看该项目的运行实例
