# 我的博客

基于 **Next.js (App Router) + Cloudflare D1 + Cloudflare R2** 的个人博客。

- 分类：生活 / 情感 / 技术 / 感悟 / 美景
- 文章搜索（标题、摘要、正文、分类）
- Tiptap 富文本编辑器（支持图片上传至 R2）
- Giscus 评论
- 简洁主题，风格参考 [NotionNext](https://github.com/xiaotuza67-wq/NotionNext)

## 技术栈

| 能力 | 实现 |
| --- | --- |
| 框架 | Next.js 14 (App Router, TypeScript) |
| 数据库 | Cloudflare D1 (SQLite) |
| 对象存储 | Cloudflare R2（图片） |
| 部署 | Cloudflare Workers（[OpenNext](https://opennext.js.org/cloudflare) `@opennextjs/cloudflare`） |
| 富文本 | Tiptap |
| 评论 | Giscus |

## 本地开发

> 需要 Node 18+ 与 Wrangler 3.99+。本项目用 **OpenNext** 部署到 Cloudflare Workers（不依赖 Vercel CLI，Windows 友好）。

1. 安装依赖

   ```bash
   npm install
   ```

2. 配置 `.dev.vars`（已提供模板，供 `wrangler dev` 运行时读取）

   ```ini
   ADMIN_PASSWORD=你的后台密码
   R2_PUBLIC_URL=https://<your-bucket>.r2.dev   # R2 公开访问地址
   ```

   Giscus 的 `NEXT_PUBLIC_GISCUS_*` 需要在 **构建时** 内联，请放到 `.env.local`（Next.js 读取）：

   ```ini
   NEXT_PUBLIC_GISCUS_REPO=owner/repo
   NEXT_PUBLIC_GISCUS_REPO_ID=xxxxxxxx
   NEXT_PUBLIC_GISCUS_CATEGORY=General
   NEXT_PUBLIC_GISCUS_CATEGORY_ID=xxxxxxxx
   ```

3. 初始化 D1 表（数据库已配置为 `nbplus`）

   ```bash
   npm run db:execute                       # 本地建表
   npm run db:execute:remote                # 线上建表
   ```

4. R2 桶已配置为 `bulk`，请在 Cloudflare 控制台为其开启 **Public access（公开访问）**，并把公开地址填到 `wrangler.jsonc` 的 `vars.R2_PUBLIC_URL` 与 `.dev.vars` 的 `R2_PUBLIC_URL`。

5. 本地预览（含 D1 / R2 绑定）

   ```bash
   npm run cf:build      # npx @opennextjs/cloudflare build
   npm run preview       # wrangler dev
   ```

   或仅做 UI 开发（不含 Cloudflare 绑定）：

   ```bash
   npm run dev
   ```

## 部署到 Cloudflare Workers

```bash
npm run cf:build        # 构建出 .open-next/
npm run deploy          # wrangler deploy
```

部署前请设置：

- `wrangler.jsonc` 中 `vars.R2_PUBLIC_URL`（R2 公开地址）
- `ADMIN_PASSWORD` 作为 Secret（不会被提交）：
  ```bash
  npx wrangler secret put ADMIN_PASSWORD
  ```
- `NEXT_PUBLIC_GISCUS_*`（构建时内联，需在 CI / 本地构建环境中以环境变量提供）
- `R2_PUBLIC_URL`
- `NEXT_PUBLIC_GISCUS_*`

## 使用

- 前台首页：`/`
- 分类页：`/category/<slug>`
- 文章页：`/posts/<slug>`
- 搜索：`/search?q=关键词`
- 后台：`/admin`（首次输入 `ADMIN_PASSWORD` 登录）

## 目录结构

```
app/
  page.tsx                  首页
  category/[slug]/          分类
  posts/[slug]/             文章详情（含 Giscus）
  search/                   搜索
  admin/                    后台（登录 / 列表 / 新建 / 编辑）
  api/                      posts / search / upload / login
components/                 Header / Footer / PostCard / TiptapEditor / GiscusComments / PostForm / SearchBar
lib/                        db / r2 / env / auth / types / slug
migrations/                 D1 建表 SQL
```
