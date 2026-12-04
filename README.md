# Sympo: 基于Astro的轻量极简风静态网站生成器

基于[Astro](https://github.com/withastro/astro)的个人项目，旨在练习本人的前端能力，以及提供快速搭建完整轻量静态博客的方案

# 项目结构

使用 `sympo init` 初始化后的目录结构：

```sh
.
├── _config.yaml       # 站点配置
├── _posts/            # 文章
├── public/            # 静态素材
├── src/               # 页面、组件、样式
├── astro.config.mjs   # Astro 配置
├── tsconfig.json
├── package.json
├── .gitignore
├── .sympo.json        # Sympo 版本与文件指纹
└── dist/              # 构建产物
```

## src

基于 Astro 框架的源代码，用于构建页面等。

## _posts

以 markdown 格式存放所有的文章。

## public

网站使用的素材，包括头像，建议使用者自行修改。

## dist

构建后生成的静态页面，可用 nginx 部署到网络。

## _config.yaml

配置项，包括部署服务端信息和个人站点名称。

## .sympo.json

`sympo init` 生成的版本标记，记录当前 Sympo 版本和框架文件指纹，供 `sympo update` 判断哪些文件被本地修改过。这个文件需要提交到 git。

# 安装与初始化

```sh
npm install -g @sydx/sympo-cli
```

安装 [sympo-cli](https://github.com/SydX-pages/sympo-cli)。

```sh
sympo init
```

在当前目录初始化。

```sh
sympo init <target>
```

在目标目录初始化。

初始化时会询问站点名称，并可选填写部署信息，回答会写入 `_config.yaml`。

```sh
sympo init <target> --yes
```

使用默认值，跳过所有询问，适合脚本或 CI。加 `--verbose` 可以查看 npm 安装的详细输出。

初始化会生成 `_posts/`、`public/`、`src/`、`_config.yaml`、`astro.config.mjs`、`tsconfig.json`、`package.json`、`.gitignore` 和 `.sympo.json`，并自动执行 `npm install`。

# 使用

## 命令总览

| 命令                  | 说明                   |
| --------------------- | ---------------------- |
| `sympo init [target]` | 初始化博客             |
| `sympo new <title>`   | 新建文章               |
| `sympo build`         | 构建静态页面到 `dist/` |
| `sympo server`        | 启动开发服务器         |
| `sympo deploy`        | 部署 `dist/`           |
| `sympo update`        | 更新 Sympo 框架文件    |

使用 `sympo <command> --help` 查看命令的详细参数，`sympo --version` 查看 CLI 版本。

## 创建文章

纯文字文章：

```sh
sympo new "Hello"
```

在 `_posts/` 下创建 `Hello.md`。

带有静态资源的文章：

```sh
sympo new "Hello" --assets
```

在 `_posts/` 下同时创建 `Hello.md` 和用于存放图片等资源的 `Hello/` 目录。

## 构建静态页面

```sh
sympo build
```

在 `dist/` 下生成完整可部署的页面。

## 开发环境测试

```sh
sympo server
```

使用 Astro 开发模式启动 HTTP 服务器，默认地址是 `http://localhost:4321`。

额外参数会传给 Astro，例如：

```sh
sympo server --port 4321 --host
```

## 网站部署

```sh
sympo deploy
```

将 `dist/` 使用 `scp` 部署到服务端。服务端配置参见 `_config.yaml`。

```sh
sympo deploy --build
```

先执行 `sympo build`，再部署，避免部署旧的 `dist/`。

## 更新框架

```sh
sympo update --check
```

只检查 `@sydx/sympo` 是否有新版本。

```sh
sympo update
```

检查并询问是否更新。

```sh
sympo update --yes
```

跳过确认直接更新。

`update` 只更新框架文件（`src/`、`astro.config.mjs`、`tsconfig.json`），不会覆盖 `_posts/` 和 `public/`。如果某个文件你改过、新版也改过，新版会放在 `.sympo/merge/<版本>/` 下，需要手动合并。

由旧版 sympo-cli 创建的项目没有 `.sympo.json`。第一次更新前请先备份，并在项目根目录执行一次 `sympo init .` 来建立版本标记。

# 配置

`_config.yaml` 配置项，初始化时可以通过交互式询问填写，也可以之后手动修改。

1. server

   部署目标服务器的 ip 地址。

2. username

   部署目标服务器的用户名。

3. remote

   部署目标服务器上放置 `dist/` 的绝对路径。

4. title

   站点的名称。

# 关于页

请自行修改 `src/about.md`。

# 我的个人网站

访问 [BlueBits](https://www.sydx.net) 查看该项目的运行实例
