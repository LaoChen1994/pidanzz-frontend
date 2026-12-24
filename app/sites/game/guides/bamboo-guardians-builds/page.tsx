import type { Metadata } from 'next';
import Link from 'next/link';
import '../../game.css';
import { SeoJsonLd } from '../../components/SeoJsonLd';
import { GAME_URLS } from '../../components/game-data';

const SITE_URL = 'https://game.pidanzz.com';
const PAGE_URL = `${SITE_URL}${GAME_URLS.pandaGuide}`;

export const metadata: Metadata = {
  title: '《竹林无双》2026 最全通关攻略：三大神兵觉醒公式、武馆加点与无双狂潮速刷指南',
  description:
    '2026 最新《竹林无双》实战通关攻略：盘龙青竹/万叶归宗/不动如山三大神兵觉醒公式速查表、竹林武馆 6 大永久秘技加点顺序、5 阶连斩与 8 秒无双狂热技巧、三大模式高效刷灵竹魄与第 10 波腐竹巨灵 Boss 躲招指南。',
  keywords: [
    '竹林无双攻略',
    '竹林无双神兵觉醒公式',
    '竹林武馆加点',
    '盘龙青竹',
    '万叶归宗',
    '不动如山',
    '腐竹巨灵Boss怎么打',
    '无双狂热连斩技巧',
    '灵竹魄怎么刷',
    '免费网页肉鸽游戏攻略',
    'Bamboo Guardians builds guide',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'article',
    url: PAGE_URL,
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    locale: 'zh_CN',
    publishedTime: '2026-04-01T00:00:00+08:00',
    modifiedTime: '2026-04-15T00:00:00+08:00',
    title: '《竹林无双》2026 最全通关攻略：三大神兵觉醒公式、武馆加点与无双狂潮速刷指南',
    description:
      '一图看懂三大神兵觉醒公式、竹林武馆必点秘技优先级、8 秒无双狂热爆发节奏与腐竹巨灵 Boss 无伤躲招技巧，看完全免费点开即玩！',
    images: [
      {
        url: '/sites/game/panda-shot-boss.webp',
        width: 1280,
        height: 800,
        alt: '《竹林无双》第 10 波腐竹巨灵 Boss 实战攻略截图',
      },
      {
        url: '/sites/game/panda-combat-live.webp',
        width: 1280,
        height: 800,
        alt: '《竹林无双》无双狂热连斩与高清 2D 潮玩战斗画面',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '《竹林无双》2026 最全通关攻略：神兵觉醒公式 & 武馆加点指南',
    description:
      '盘龙青竹/万叶归宗/不动如山觉醒配方 + 武馆加点优先级 + 腐竹巨灵 Boss 破招全攻略！',
    images: ['/sites/game/panda-shot-boss.webp'],
  },
};

const guideJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: '《竹林无双》2026 最全通关攻略：三大神兵觉醒公式、武馆加点与无双狂潮速刷指南',
      description:
        '涵盖《竹林无双》三大神兵觉醒配方、竹林武馆 6 大永久天赋优先级、5 阶连斩与 8 秒无双狂热实战技巧、三大模式刷灵竹魄路线与第 10 波腐竹巨灵 Boss 躲招攻略。',
      image: [
        `${SITE_URL}/sites/game/panda-shot-boss.webp`,
        `${SITE_URL}/sites/game/panda-combat-live.webp`,
      ],
      datePublished: '2026-04-01T00:00:00+08:00',
      dateModified: '2026-04-15T00:00:00+08:00',
      inLanguage: 'zh-CN',
      author: {
        '@type': 'Organization',
        name: 'PIDANZZ STUDIO',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: '皮蛋游戏厅 · PIDANZZ PLAY',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': PAGE_URL,
      },
      about: {
        '@type': 'VideoGame',
        name: '竹林无双',
        alternateName: 'Bamboo Guardians',
        url: `${SITE_URL}${GAME_URLS.pandaPage}`,
      },
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: '如何快速在《竹林无双》合成觉醒神兵并通关第 10 波腐竹巨灵 Boss',
      description: '四步掌握武馆开荒加点、神兵觉醒合成、无双狂热连斩与第 10 波 Boss 躲招。',
      totalTime: 'PT10M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: '竹林武馆优先点出三大核心永久天赋',
          text: '开荒期优先升级「灵竹磁韵」「健体筑基」「内力精进」，显著提升经验拾取半径、容错血量与前期清怪速度。',
          url: `${PAGE_URL}#dojo`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: '升级专属武器至 Lv.5 并锁定对应觉醒宝物',
          text: '山岚买「武道腰带」合成盘龙青竹，青团买「风羽」合成万叶归宗，石墨买「镇岳石」合成不动如山；铜钱不足时先点锁定留到下一波购买。',
          url: `${PAGE_URL}#awakening`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: '绕圈聚怪保持 5 阶连斩，吃满 8 秒无双狂热爆发',
          text: '沿太极石阵外圈拉怪保证连斩不断档，触发 8 秒无双狂热后贴近精英群输出并配合 SPACE 无敌闪避穿怪续节奏。',
          url: `${PAGE_URL}#frenzy`,
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: '第 9 波购入保命宝物并躲避腐竹巨灵预警圈',
          text: '战前优先拿下「不倒翁护符」或「竹露丸」；第 10 波垂直走位避开根刺预警，半血后留好 SPACE 无敌闪避穿过扩散冲击波即可通关。',
          url: `${PAGE_URL}#boss`,
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '皮蛋游戏厅首页',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '竹林无双官方专题',
          item: `${SITE_URL}${GAME_URLS.pandaPage}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '2026 最全通关攻略',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const AWAKENING_RECIPES = [
  {
    hero: '山岚（新手开荒首选）',
    weapon: '青竹杖 Lv.5',
    relic: '武道腰带',
    evolved: '【盘龙青竹】',
    effect: '每第 4 下挥杖触发超大范围 180° 青龙旋风并高频吸血，贴脸站撸永动机',
    combo: '食神饭盒 + 旋转竹刃 + 横扫千军 + 疾风连式',
  },
  {
    hero: '青团（极速风筝刷分）',
    weapon: '飞叶镖 Lv.5',
    relic: '风羽',
    evolved: '【万叶归宗】',
    effect: '自动追踪分裂飞叶暴雨覆盖全屏，移动速度越快越容易无伤拉扯 Boss',
    combo: '双生竹 + 竹弩机关 + 碧玉眼罩 + 竹叶连射',
  },
  {
    hero: '石墨（铁壁核爆反杀）',
    weapon: '铁竹盾 Lv.5',
    relic: '镇岳石',
    evolved: '【不动如山】',
    effect: '8 秒护盾生成与破盾瞬间爆发大范围震荡波，贴怪反伤清屏零操作压力',
    combo: '太极玉 + 倒刺背甲 + 铁护腕 + 食铁之体',
  },
] as const;

const DOJO_TALENTS = [
  {
    tier: 'T0 必点',
    name: '灵竹磁韵',
    role: '大幅扩大灵竹与铜钱吸附半径',
    reason: '新手第一优先！不用冒着掉血风险冲进怪堆捡经验，吃满每一波灵竹更快拉出等级与装备差距。',
  },
  {
    tier: 'T0 必点',
    name: '健体筑基',
    role: '永久提升最大生命上限',
    reason: '直接拉高前 5 波与第 10 波腐竹巨灵的容错底线，搭配山岚旋风吸血或食神饭盒收益成倍放大。',
  },
  {
    tier: 'T0 必点',
    name: '内力精进',
    role: '全局百分比攻击伤害提升',
    reason: '保证前期秒怪不卡波，轻松把连斩叠上 5 阶并稳定触发 8 秒无双狂热清场节奏。',
  },
  {
    tier: 'T1 进阶',
    name: '疾步轻功',
    role: '常驻移速与闪避手感优化',
    reason: '躲避红狐直线冲刺、绕太极石阵聚怪以及 Boss 战横移出紫红预警圈的关键机动天赋。',
  },
  {
    tier: 'T1 进阶',
    name: '聚财有道',
    role: '提高每波铜钱掉落与商店刷新效率',
    reason: '战间竹林补给店更快买齐觉醒宝物与 24 件套核心遗物，大幅缩短成型波次。',
  },
  {
    tier: 'T2 毕业',
    name: '铁布护体 / 破军暴心',
    role: '常驻减伤护甲与暴击爆发加成',
    reason: '中后期冲击高难挑战模式、刷满 12 项江湖功勋与极速击杀腐竹巨灵的收官加点。',
  },
] as const;

export default function BambooGuardiansGuidePage() {
  return (
    <div className="game-site-root" data-realm="panda" data-lang="zh">
      <SeoJsonLd data={guideJsonLd} />

      <div className="realm-stage" aria-hidden="true">
        <div className="realm-glow realm-glow-jade" />
        <div className="realm-glow realm-glow-solar" />
        <div className="realm-grid" />
        <div className="realm-vignette" />
      </div>

      <header className="site-nav">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Link href={GAME_URLS.home} className="back-link">
              ← 游戏大厅
            </Link>
            <Link href={GAME_URLS.pandaPage} className="back-link">
              竹林无双专题
            </Link>
          </div>

          <nav className="nav-links" aria-label="攻略目录导航">
            <a href="#awakening">觉醒公式</a>
            <a href="#dojo">武馆加点</a>
            <a href="#frenzy">无双狂热</a>
            <a href="#modes">速刷灵竹魄</a>
            <a href="#boss">腐竹巨灵 Boss</a>
          </nav>

          <div className="nav-controls">
            <a
              href={GAME_URLS.pandaPlay}
              className="btn-launch btn-jade"
              style={{ minHeight: 38, padding: '6px 16px', fontSize: 14 }}
            >
              立即免费进入竹林开砍 →
            </a>
          </div>
        </div>
      </header>

      <main className="section">
        <article className="guide-article">
          {/* Breadcrumb & Hero Header */}
          <header className="guide-article-hero">
            <nav aria-label="面包屑导航" className="guide-breadcrumb">
              <Link href={GAME_URLS.home}>皮蛋游戏厅</Link>
              <span aria-hidden="true"> / </span>
              <Link href={GAME_URLS.pandaPage}>竹林无双官方专题</Link>
              <span aria-hidden="true"> / </span>
              <span>2026 最全通关攻略</span>
            </nav>

            <div className="guide-badges">
              <span className="realm-badge badge-jade">2026 实测攻略 · 高清 2D 潮玩肉鸽</span>
              <span className="hot-chip">免费免下载 · 单局 5–10 分钟</span>
            </div>

            <h1>《竹林无双》2026 最全通关攻略：三大神兵觉醒公式、武馆加点与无双狂潮速刷指南</h1>

            <p className="guide-lead">
              刚进入《竹林无双》总在第 7–10 波被怪群围死，或者凑不出金色传说觉醒神兵？这篇 2026
              实战通关攻略把<strong>三大神兵觉醒配方</strong>、<strong>竹林武馆 6 大永久秘技优先级</strong>、
              <strong>5 阶连斩与 8 秒无双狂热节奏</strong>、<strong>三大模式高效刷灵竹魄</strong>以及
              <strong>第 10 波腐竹巨灵 Boss 躲招要点</strong>一次讲透，照着配装第一局就能丝滑通关！
            </p>

            <div className="detail-cta-row">
              <a href={GAME_URLS.pandaPlay} className="btn-launch btn-jade">
                <span>立即免费进入竹林开砍</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <Link href={GAME_URLS.pandaPage} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center' }}>
                返回《竹林无双》专题 & 看实机视频
              </Link>
            </div>

            <nav className="guide-toc" aria-label="本文章节速览">
              <strong>目录速览</strong>
              <ol>
                <li><a href="#awakening">三大神兵觉醒公式速查表（盘龙青竹 / 万叶归宗 / 不动如山）</a></li>
                <li><a href="#dojo">竹林武馆 6 大永久秘技加点优先级</a></li>
                <li><a href="#frenzy">5 阶连斩与 8 秒无双狂热实战技巧</a></li>
                <li><a href="#modes">三大模式如何高效刷灵竹魄 & 解锁 12 项江湖功勋</a></li>
                <li><a href="#boss">第 10 波腐竹巨灵 Boss 躲招与战前保命要点</a></li>
              </ol>
            </nav>
          </header>

          {/* Section 1 */}
          <section id="awakening" className="guide-section">
            <h2>1. 三大神兵觉醒公式速查表（盘龙青竹 / 万叶归宗 / 不动如山）</h2>
            <p>
              在《竹林无双》中，战力质变的分水岭就是触发<strong>金光神兵觉醒</strong>：把当前侠客的专属武器升至
              <strong> Lv.5</strong>，并在竹林补给店买到对应的唯一觉醒宝物，即可立刻进化为传说形态，输出和清屏范围直接翻倍。
            </p>

            <div className="guide-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>熊猫侠客</th>
                    <th>专属武器（Lv.5）</th>
                    <th>必买觉醒宝物</th>
                    <th>觉醒传说神兵</th>
                    <th>核心质变 & 毕业搭配</th>
                  </tr>
                </thead>
                <tbody>
                  {AWAKENING_RECIPES.map((row) => (
                    <tr key={row.evolved}>
                      <td><strong>{row.hero}</strong></td>
                      <td>{row.weapon}</td>
                      <td><strong>{row.relic}</strong></td>
                      <td><strong>{row.evolved}</strong></td>
                      <td>
                        {row.effect}
                        <br />
                        <small>推荐搭配：{row.combo}</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <blockquote className="guide-callout">
              <strong>商店速成必学技巧：</strong>每波升级三选一的首次刷新免费；战间进入竹林补给店，只要刷出对应觉醒宝物（武道腰带
              / 风羽 / 镇岳石）但铜钱不够，<strong>立刻点击「锁定」</strong>留到下一波购买。不合流派的副武器和宝物可直接点出售返还
              <strong> 60% 铜钱</strong>，别舍不得卖！
            </blockquote>
          </section>

          {/* Section 2 */}
          <section id="dojo" className="guide-section">
            <h2>2. 竹林武馆 6 大永久秘技加点优先级（新手必点三件套）</h2>
            <p>
              每局结算收获的<strong>灵竹魄</strong>可以在主界面「竹林武馆」永久强化全角色基础属性。新手前期资源有限，强烈建议严格按照
              <strong>「灵竹磁韵 → 健体筑基 → 内力精进」</strong>的顺序先拉高性价比，不要平均乱点。
            </p>

            <div className="guide-grid">
              {DOJO_TALENTS.map((talent) => (
                <article key={talent.name} className="guide-card">
                  <div className="guide-head">
                    <span className="guide-tag">{talent.tier}</span>
                    <span className="guide-hero">{talent.role}</span>
                  </div>
                  <h3>{talent.name}</h3>
                  <p className="guide-how">{talent.reason}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Mid-Article Conversion Band */}
          <div className="bento-card bento-cta-card guide-cta-band">
            <div>
              <h3>公式和加点都记住了？进竹林 3 秒开砍马上验证！</h3>
              <p>免费免下载、无广告弹窗，电脑键盘与手机横屏都能即刻开局，自动保存你的武馆天赋与功勋进度。</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.pandaPlay} className="btn-launch btn-jade">
                立即免费进入竹林开砍 →
              </a>
            </div>
          </div>

          {/* Section 3 */}
          <section id="frenzy" className="guide-section">
            <h2>3. 5 阶连斩与 8 秒无双狂热实战技巧</h2>
            <p>
              想要打出满屏暴击数字、把 10 波通关时间压进 6 分钟以内，核心在于吃透<strong> 5 阶连斩递增</strong>与
              <strong> 8 秒无双狂热</strong>的滚雪球机制：
            </p>
            <ul>
              <li>
                <strong>大圆弧聚怪不断连斩：</strong>围绕地图中央太极石阵逆时针或顺时针大圈移动，把零散妖兽聚成紧凑怪潮，保证每次自动挥招都能无缝衔接击杀，迅速将连斩叠满 5 阶。
              </li>
              <li>
                <strong>8 秒无双狂热燃起八角金焰反打精英群：</strong>连斩冲上高段位爆发 8 秒无双狂热，脚下燃起八角金焰气场，攻速与伤害全面飙升！此时别回头捡掉落物（每波结束自带<strong>波末全屏磁吸</strong>），直接向前追怪并配合{' '}
                <kbd>SPACE</kbd> 无敌闪避穿怪续节奏。
              </li>
              <li>
                <strong>配合「灵竹磁韵」瞬间连升 2 级：</strong>狂热结束前顺路兜一圈把满地灵竹吸干净，往往能连续触发升级三选一刷新全屏状态，直接滚起整局雪球。
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="modes" className="guide-section">
            <h2>4. 三大模式如何高效刷灵竹魄 & 解锁 12 项江湖功勋</h2>
            <p>
              《竹林无双》提供三大节奏各异的挑战模式，选对阶段对应的模式和侠客，刷灵竹魄和全收集 12 项江湖功勋的效率能直接翻倍：
            </p>
            <div className="guide-grid">
              <article className="guide-card">
                <div className="guide-head">
                  <span className="guide-tag">阶段一 · 开荒稳赚</span>
                  <span className="guide-hero">推荐：山岚</span>
                </div>
                <h3>标准十波模式</h3>
                <div className="guide-formula">目标：稳通 10 波 + 凑齐首把觉醒神兵</div>
                <p className="guide-how">
                  武馆前 3 局优先打标准模式，用山岚【盘龙青竹】旋风吸血零失误通关，单局 5–8 分钟稳定带回灵竹魄并顺手解锁「初入江湖」「神兵出世」等基础功勋。
                </p>
              </article>

              <article className="guide-card">
                <div className="guide-head">
                  <span className="guide-tag">阶段二 · +35% 灵竹魄</span>
                  <span className="guide-hero">推荐：青团</span>
                </div>
                <h3>无双狂潮模式（+35%）</h3>
                <div className="guide-formula">目标：高频触发 8 秒狂热 + 极速刷灵竹魄</div>
                <p className="guide-how">
                  点出 3 级「灵竹磁韵 + 内力精进」后转战无双狂潮（+35% 灵竹魄加成），青团【万叶归宗】配双生竹与竹弩机关，全程满屏追踪飞叶收割并吃满每波悬赏挑战，单位时间灵竹魄收益极高。
                </p>
              </article>

              <article className="guide-card">
                <div className="guide-head">
                  <span className="guide-tag">阶段三 · +60% 灵竹魄</span>
                  <span className="guide-hero">推荐：石墨</span>
                </div>
                <h3>宗师修罗模式（+60%）</h3>
                <div className="guide-formula">目标：最高倍率刷魄 + 12 项江湖功勋全满</div>
                <p className="guide-how">
                  面对宗师修罗（+60% 灵竹魄加成）的高伤精英与密集弹幕时，石墨【不动如山】搭配「太极玉 + 倒刺背甲 + 食铁之体」容错最高，护盾生成与破裂双向炸场，稳拿最高倍率奖励与终极功勋。
                </p>
              </article>
            </div>
          </section>

          {/* Section 5 */}
          <section id="boss" className="guide-section">
            <h2>5. 第 10 波腐竹巨灵 Boss 躲招与战前保命要点</h2>
            <p>
              第 10 波终极 Boss「腐竹巨灵」拥有霸气卷轴登场与双阶段变身机制，只要掌握预警规律并做好第 9 波战前补给，新手也能轻松无伤通关：
            </p>

            <div className="boss-tips-box">
              <h3>☠️ 腐竹巨灵实战拆解 · 三步稳过第 10 波</h3>
              <div className="boss-tips-grid">
                <div className="boss-tip-item">
                  <strong>一阶段：盘根守势（垂直横移）</strong>
                  <p>
                    地面亮起紫红长条或圆圈预警时切忌贪刀，直接朝预警线的<strong>垂直方向横移两步</strong>即可无伤躲开腐化根刺，保持中距离持续自动输出。
                  </p>
                </div>
                <div className="boss-tip-item">
                  <strong>二阶段：腐化蔓延（闪避穿波）</strong>
                  <p>
                    半血变身后 Boss 会释放扩散冲击波并召唤杂兵。务必留好 <kbd>SPACE</kbd> 无敌闪避<strong>直接穿过冲击波</strong>，优先顺手清掉杂兵防止被卡死走位。
                  </p>
                </div>
                <div className="boss-tip-item">
                  <strong>第 9 波商店保命神器</strong>
                  <p>
                    第 9 波进店若刷出<strong>「不倒翁护符（免死一次）」</strong>、<strong>「竹露丸」</strong>或<strong>「食神饭盒」</strong>，哪怕卖掉非核心副武器也要立刻买下！
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Conversion Dock */}
          <footer className="bento-card bento-cta-card guide-cta-band" style={{ marginTop: 32 }}>
            <div>
              <h3>全套通关秘籍已就绪，现在就上场暴打腐竹巨灵！</h3>
              <p>点开 3 秒直达《竹林无双》高清 2D 潮玩战场，或前往《最后信标》体验 3D 机甲塔防与 44 米天基光柱。</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.pandaPlay} className="btn-launch btn-jade">
                立即免费进入竹林开砍 →
              </a>
              <Link
                href={GAME_URLS.beaconGuide}
                className="btn-ghost"
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                看《最后信标》2026 终极攻略
              </Link>
            </div>
          </footer>
        </article>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ PLAY</strong>
            <span>皮蛋游戏厅 · game.pidanzz.com · 免费免下载精品网页肉鸽攻略站</span>
          </div>
          <div className="footer-links">
            <Link href={GAME_URLS.home}>游戏大厅</Link>
            <Link href={GAME_URLS.pandaPage}>竹林无双专题</Link>
            <Link href={GAME_URLS.beaconPage}>最后信标专题</Link>
            <Link href={GAME_URLS.beaconGuide}>最后信标终极攻略</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
