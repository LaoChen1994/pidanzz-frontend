import Link from 'next/link';
import './matrix.css';
import { SITES } from '../lib/sites';

export default function StudioHubPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#050a0d] text-[#f3f0e6]">
      {/* Ambient Dual Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-emerald-500/20 blur-[130px]" />
        <div className="absolute -right-24 top-12 h-[540px] w-[540px] rounded-full bg-amber-500/15 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[140px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-amber-200/10 bg-[#060c10]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber-300/40 bg-gradient-to-br from-emerald-500/25 to-amber-500/20 font-mono text-sm font-black text-amber-200">
              PZ
            </span>
            <div>
              <p className="font-mono text-sm font-bold tracking-[0.2em] text-amber-200">
                PIDANZZ FRONTEND
              </p>
              <p className="text-xs text-slate-400">
                Next.js App Router · 多站点官网矩阵
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/sites/game"
              className="rounded-full border border-emerald-400/45 bg-emerald-500/15 px-4 py-1.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
            >
              预览 game.pidanzz.com →
            </Link>
            <a
              href="https://github.com/LaoChen1994/pidanzz-frontend"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-200 transition hover:border-amber-300/50"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <section className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs tracking-[0.26em] text-emerald-300/90">
            MULTI-SITE NEXT.JS ARCHITECTURE // CLOUDFLARE WORKERS
          </p>
          <h1 className="mt-3 bg-gradient-to-r from-amber-100 via-emerald-200 to-sky-300 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl">
            皮蛋工坊 · 官方站点矩阵
          </h1>
          <p className="mt-4 text-base text-slate-300">
            一套 Next.js App Router 代码库，按域名自动路由至不同项目官网，零冷启动部署于 Cloudflare 全球边缘网络。
          </p>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {SITES.map((site) => {
            const isLive = site.status === 'live';
            const ringClass =
              site.accent === 'jade'
                ? 'border-emerald-400/35 hover:border-amber-300/75'
                : site.accent === 'solar'
                  ? 'border-sky-400/25 hover:border-sky-300/60'
                  : 'border-violet-400/25 hover:border-violet-300/60';
            return (
              <article
                key={site.slug}
                className={`flex flex-col justify-between rounded-2xl border bg-[#0a1319]/90 p-6 shadow-2xl transition hover:-translate-y-1 ${ringClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-xs font-semibold text-slate-300">
                      {site.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                        isLive
                          ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                          : 'border border-slate-500/30 bg-slate-500/10 text-slate-400'
                      }`}
                    >
                      <i
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLive ? 'bg-emerald-400' : 'bg-slate-400'
                        }`}
                      />
                      {isLive ? 'LIVE' : 'PLANNED'}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-xs tracking-wider text-amber-300/90">
                    {site.domain}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-amber-50">{site.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{site.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  {isLive ? (
                    <>
                      <Link
                        href={site.route}
                        style={{ color: '#091318' }}
                        className="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-200 px-4 py-2.5 text-sm font-extrabold transition hover:brightness-105"
                      >
                        进入官网预览 →
                      </Link>
                      {site.externalUrl && (
                        <a
                          href={site.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-amber-300/50"
                        >
                          线上域名
                        </a>
                      )}
                    </>
                  ) : (
                    <a
                      href={site.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/30"
                    >
                      查看项目仓库 →
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <section className="mt-12 rounded-2xl border border-amber-300/20 bg-[#0a1319]/85 p-6">
          <h3 className="font-mono text-xs tracking-[0.2em] text-amber-300">
            HOW TO ADD A NEW SITE // 3 分钟接入新官网
          </h3>
          <ol className="mt-3 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <li className="rounded-xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-amber-100">1. 新建站点目录</strong>
              在 <code className="text-emerald-300">app/sites/&lt;slug&gt;/page.tsx</code> 编写独立官网页面与专属视觉样式。
            </li>
            <li className="rounded-xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-amber-100">2. 注册域名映射</strong>
              在 <code className="text-emerald-300">lib/sites.ts</code> 与 <code className="text-emerald-300">worker.js</code> 添加域名映射，边缘自动按 Host 精准分发。
            </li>
            <li className="rounded-xl border border-white/10 bg-black/25 p-4">
              <strong className="block text-amber-100">3. 一键发版 CF</strong>
              运行 <code className="text-emerald-300">pnpm run build && pnpm run deploy</code> 即可推送至 Cloudflare Workers 全球边缘节点。
            </li>
          </ol>
        </section>
      </main>
    </div>
  );
}
