export interface SiteEntry {
  slug: string;
  domain: string;
  route: string;
  name: string;
  enName: string;
  category: string;
  status: 'live' | 'planned';
  summary: string;
  accent: 'jade' | 'solar' | 'violet';
  externalUrl?: string;
  repoUrl?: string;
}

/**
 * PIDANZZ 多站点官网注册表
 * 新增站点只需：
 * 1. 在此处添加一条 SiteEntry（含 domain 与 route）
 * 2. 在 app/sites/<slug>/page.tsx 新建对应页面
 * 3. 在 Cloudflare 绑定自定义域名或 Service Binding 并执行 pnpm run deploy
 */
export const SITES: readonly SiteEntry[] = [
  {
    slug: 'game',
    domain: 'game.pidanzz.com',
    route: '/sites/game',
    name: '皮蛋游戏厅 · 精品网页肉鸽合集',
    enName: 'PIDANZZ PLAY',
    category: '旗舰游戏大厅',
    status: 'live',
    summary:
      '按游戏类型畅选《竹林无双》（国风割草肉鸽）与《最后信标：地球余烬》（3D 机甲塔防），含独立专题页、实机宣传片、新手教学与大神攻略。',
    accent: 'jade',
    externalUrl: 'https://game.pidanzz.com/',
    repoUrl: 'https://github.com/LaoChen1994/kongfu-panda',
  },
  {
    slug: 'ui',
    domain: 'ui.pidanzz.com',
    route: '/sites/ui',
    name: 'PD Shad UI 组件库官网',
    enName: 'PD SHAD UI',
    category: '开源设计系统',
    status: 'planned',
    summary:
      '基于 Radix UI 与 Tailwind CSS 构建的高性能 React UI 组件库展示站与交互文档（预留位）。',
    accent: 'solar',
    repoUrl: 'https://github.com/LaoChen1994/pd-shad-ui',
  },
  {
    slug: 'editor',
    domain: 'editor.pidanzz.com',
    route: '/sites/editor',
    name: 'PD Markdown Editor SDK',
    enName: 'PD MARKDOWN',
    category: '富文本 / 开发者工具',
    status: 'planned',
    summary:
      '支持 React / Vue 3 / Vanilla JS 的 CodeMirror 6 + Mermaid + KaTeX 现代编辑器官网（预留位）。',
    accent: 'violet',
    repoUrl: 'https://github.com/LaoChen1994/pd-markdown-editor',
  },
] as const;

export const HOST_TO_SITE_ROUTE: Readonly<Record<string, string>> = {
  'game.pidanzz.com': '/sites/game',
};

export function resolveSiteRouteByHost(hostHeader: string | null): string | null {
  if (!hostHeader) return null;
  const host = hostHeader.split(':')[0].toLowerCase().trim();
  return HOST_TO_SITE_ROUTE[host] ?? null;
}
