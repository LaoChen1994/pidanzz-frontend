# pidanzz-frontend

**皮蛋工坊（PIDANZZ STUDIO）多站点官方门户前端仓库** — 基于 **Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS v4 + Cloudflare Workers 边缘静态路由** 构建，统一托管 `*.pidanzz.com` 旗下各个产品的独立官网。

## 架构特点

- **单仓多站点 Host 路由（`worker.js` + `lib/sites.ts`）**：
  - 所有官网页面由 Next.js App Router 构建期静态预渲染（`output: 'export'` → `out/`），全球边缘零冷启动秒开。
  - `worker.js` 在 Cloudflare 边缘按 `Host` 自动分发：访问 `game.pidanzz.com` 时直接无跳转返回 `/sites/game/`（《竹林无双》×《最后信标：地球余烬》双宇宙游戏官网）；访问默认域或本地 `http://127.0.0.1:8787/` 时展示 PIDANZZ 官方站点矩阵总览。
- **零侵入接入现有游戏**：
  - `game.pidanzz.com` 由边缘网关通过 Cloudflare Service Binding 转发 `/` 与 Next.js 静态资源到 `pidanzz-frontend`，同时无损保留 `/panda/` 与 `/wasteland-survival/` 两个游戏子路径。

## 目录结构

```text
pidanzz-frontend/
├── worker.js                     # Cloudflare Workers 边缘按 Host 多站点路由
├── lib/sites.ts                  # 全站点域名、元数据与路由注册表
├── app/
│   ├── layout.tsx                # 全局根布局
│   ├── globals.css               # 全局基础样式与 Tailwind v4
│   ├── page.tsx                  # PIDANZZ 官方站点矩阵总览
│   └── sites/
│       └── game/                 # game.pidanzz.com 游戏官网
│           ├── page.tsx
│           ├── game.css
│           └── components/
├── public/sites/game/            # 官网优化后的 WebP 展示素材
├── next.config.ts                # Next.js 静态导出配置
└── wrangler.jsonc                # Cloudflare Workers 部署配置
```

## 快速开发与部署

```bash
# 安装依赖（Node 22+ & pnpm 10）
pnpm install

# 本地 Next.js 开发
pnpm run dev

# 生产构建与类型检查
pnpm run build && pnpm run typecheck

# 本地启动 Cloudflare Workers 模拟多站点路由
pnpm run start

# 一键部署到 Cloudflare Workers
pnpm run deploy
```

## 3 分钟新增一个官网

1. 在 `app/sites/<slug>/page.tsx` 创建独立官网页面，静态素材放到 `public/sites/<slug>/`。
2. 在 `lib/sites.ts` 与 `worker.js` 的 `HOST_TO_SITE` 添加 `<slug>.pidanzz.com -> /sites/<slug>`。
3. 在 Cloudflare 绑定自定义域名（或 Service Binding），执行 `pnpm run deploy`。
