import type { Metadata } from 'next';
import Link from 'next/link';
import '../../game.css';
import { SeoJsonLd } from '../../components/SeoJsonLd';
import { GAME_URLS } from '../../components/game-data';

const SITE_URL = 'https://game.pidanzz.com';
const PAGE_URL = `${SITE_URL}${GAME_URLS.beaconGuide}`;

export const metadata: Metadata = {
  title: '《最后信标：地球余烬》2026 终极攻略：8 大炮塔黄金布防、四件套毕业配装与无尽余烬冲波指南',
  description:
    '2026 最新《最后信标：地球余烬》深度攻略：昼夜循环与按 B 一键围防 8 大炮塔三圈阵位、四大机甲定位与戴森星穹四件套毕业配装、星核密室奇袭与今日星穹试炼速通、三大领主破招与 44 米天基光柱释放时机、无尽余烬协议冲高波秘籍。',
  keywords: [
    '最后信标攻略',
    '最后信标地球余烬攻略',
    '3D机甲塔防布防指南',
    '戴森星穹四件套',
    '曜阳零号配装',
    '无尽余烬协议攻略',
    '今日星穹试炼速通',
    '星核密室怎么打',
    '44米天基光柱释放时机',
    '虚空君主第15波攻略',
    'Last Beacon tower defense guide',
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
    title: '《最后信标：地球余烬》2026 终极攻略：8 大炮塔黄金布防、四件套毕业配装与无尽余烬冲波指南',
    description:
      '从白天一键围防蓝图、星核密室白嫖神装，到戴森星穹四件套共鸣、44 米天基光柱秒杀虚空君主与无尽余烬冲波技巧一篇搞定！',
    images: [
      {
        url: '/sites/game/beacon-shot-superlaser.webp',
        width: 1280,
        height: 800,
        alt: '《最后信标：地球余烬》44 米天基恒星裂解炮清屏实机攻略截图',
      },
      {
        url: '/sites/game/beacon-shot-armory.webp',
        width: 1280,
        height: 800,
        alt: '《最后信标：地球余烬》360° 3D 机甲装备库与四件套共鸣展示',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '《最后信标：地球余烬》2026 终极攻略：8 大炮塔布防 & 四件套毕业配装',
    description:
      '8 大炮塔黄金三圈阵位 + 曜阳零号戴森星穹四件套 + 44 米天基光柱秒杀领主 + 无尽余烬冲波秘籍！',
    images: ['/sites/game/beacon-shot-superlaser.webp'],
  },
};

const guideJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: '《最后信标：地球余烬》2026 终极攻略：8 大炮塔黄金布防、四件套毕业配装与无尽余烬冲波指南',
      description:
        '详解《最后信标：地球余烬》昼夜循环节奏、8 大炮塔一键围防三圈阵位、四大机甲四件套毕业共鸣、星核密室奇袭与今日星穹试炼速通、三大巨型领主破招以及无尽余烬协议冲高波技巧。',
      image: [
        `${SITE_URL}/sites/game/beacon-shot-superlaser.webp`,
        `${SITE_URL}/sites/game/beacon-shot-armory.webp`,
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
        name: '最后信标：地球余烬',
        alternateName: 'Last Beacon: Ashes of Terra',
        url: `${SITE_URL}${GAME_URLS.beaconPage}`,
      },
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: '如何在《最后信标：地球余烬》搭建黄金防线并打穿无尽余烬高波次',
      description: '五步掌握昼夜发育、一键围防蓝图、星核密室夺宝、四件套共鸣与 44 米天基光柱破招。',
      totalTime: 'PT15M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: '白天采矿占塔，按 B 一键部署戴森围防蓝图',
          text: '利用白天无虫潮窗口采矿并占领废土能源中继塔，回到曙光前哨按 B 键秒铺外中内三圈 8 大炮塔黄金防线。',
          url: `${PAGE_URL}#blueprint`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: '白天奇袭古星核密室白嫖 3D 传说神装',
          text: '前往外围发光黑色方尖碑踩亮符文圈击败 2 名精英守卫，获取海量晶核、免费三选一与实体 3D 装备空投。',
          url: `${PAGE_URL}#vaults`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: '按 I 打开 3D 装备库凑齐四件套共鸣并升星 +3',
          text: '优先为曜阳零号凑齐戴森星穹 4 件套（或泰坦重甲守城套 / 女武神虚空爆炸套），多余碎片先把主武器与核心挂件升到 +3。',
          url: `${PAGE_URL}#mechs`,
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: '抓住领主二阶段硬直窗口按 R 召唤 44 米天基光柱',
          text: '入口立好 2 座冰霜减速塔，等虚空君主或裂隙巨兽落地被减速的瞬间按下 R 键，用 44 米恒星裂解炮配合电磁轨道炮集火秒杀。',
          url: `${PAGE_URL}#bosses`,
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: '保持 25% 电力冗余冲击无尽余烬协议高波',
          text: '第 10 波后每波补充太阳能发电塔防过载，按 T 监控实时 DPS 榜把经济集中升满 Lv.3 电磁轨道炮与无人机机库。',
          url: `${PAGE_URL}#endless`,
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
          name: '最后信标：地球余烬官方专题',
          item: `${SITE_URL}${GAME_URLS.beaconPage}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '2026 终极攻略',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const TURRET_TIERS = [
  {
    ring: '外圈 · 承伤与控场',
    turrets: '合金防爆墙 Lv.3 + 冰霜减速塔',
    role: '卡死虫潮突进路线并给领主全程挂上高额减速，给后排轨道炮与天基光柱制造完美输出窗口',
    tip: '所有路口优先放 2 座冰霜减速塔，防爆墙掉血记得白天修满',
  },
  {
    ring: '中圈 · 群体清杂火力',
    turrets: '连锁闪电塔 Lv.3 + 等离子迫击炮 Lv.3 + 脉冲机枪塔',
    role: '高频电弧弹射清理海量小虫，迫击炮大范围破甲压低精英与领主护盾',
    tip: '冰霜减速 + 连锁闪电是性价比最高的清潮组合，前期就能稳守前 6 波',
  },
  {
    ring: '内圈 · 远程斩杀与供能',
    turrets: '电磁轨道炮 Lv.3 + 无人机机库 Lv.3 + 太阳能发电塔',
    role: '超远贯通射线点杀巨型 Boss，巡航无人机全图补漏，太阳能塔稳住超载电力不掉链子',
    tip: '务必保持至少 25% 电力冗余，切忌盲目造塔导致电网过载降速',
  },
] as const;

const MECH_BUILDS = [
  {
    tag: '终极挂机清屏 · 版本答案',
    mech: '曜阳零号 SOLARIS-0',
    title: '戴森星穹 4 件套 · 天基电网流',
    core: '【戴森星穹 4 件套】+ 太阳穿透炮 + 戴森全能光环',
    detail:
      '每 12 秒天上自动落下一发金色轨道炮！搭配 E 键金色增幅塔与满级电磁轨道炮、无人机机库，即便拉满 6 条星穹试炼高危词缀也能一路平推。',
  },
  {
    tag: '新手首通最稳 · 滚雪球之王',
    mech: '回声七号 ECHO-7',
    title: '极速基建 · 轨道炮海流',
    core: '造塔省钱天赋 + E 全塔超频维修 + 电磁轨道炮海',
    detail:
      '第一局无脑首选！前期比其他机甲更快铺出完整三圈防线，夜晚虫潮压境时直接按 E 全图维修并给炮塔超频，零失误拿下第 10 波首通。',
  },
  {
    tag: '无尽 15 波+ 铁桶阵核心',
    mech: '泰坦十号 TITAN-X',
    title: '重甲守城 4 件套 · 穹顶堡垒流',
    core: '【重甲守城 4 件套】+ 黄金吸血圣甲 + 合金防爆墙阵列',
    detail:
      '极限血量与护盾双拉满！巨型领主释放跳砸或全屏冲击波时，泰坦顶在防线最前方按 E 展开堡垒护盾穹顶，替炮塔和信标吃下全部致命伤害。',
  },
  {
    tag: '三秒秒杀领主 · 密室速刷王',
    mech: '女武神九号 VALKYRIE-9',
    title: '虚空爆炸 4 件套 · 暴击核爆流',
    core: '【虚空爆炸 4 件套】+ 虚空双发重炮 + 自动轨道激光',
    detail:
      '极致移速让你一个白天扫光 2 座星核密室和外围中继塔！夜晚靠冰霜塔黏住 Boss，贴脸开 Q 幻影齐射无缝接 R 天基光柱，直接三秒蒸发领主血条。',
  },
] as const;

export default function LastBeaconGuidePage() {
  return (
    <div className="game-site-root" data-realm="beacon" data-lang="zh">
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
            <Link href={GAME_URLS.beaconPage} className="back-link">
              最后信标专题
            </Link>
          </div>

          <nav className="nav-links" aria-label="攻略目录导航">
            <a href="#blueprint">8 大炮塔布防</a>
            <a href="#mechs">四件套配装</a>
            <a href="#vaults">密室与试炼</a>
            <a href="#bosses">领主与光柱</a>
            <a href="#endless">无尽余烬</a>
          </nav>

          <div className="nav-controls">
            <a
              href={GAME_URLS.beaconPlay}
              className="btn-launch btn-solar"
              style={{ minHeight: 38, padding: '6px 16px', fontSize: 14 }}
            >
              立即部署曙光前哨 →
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
              <Link href={GAME_URLS.beaconPage}>最后信标：地球余烬专题</Link>
              <span aria-hidden="true"> / </span>
              <span>2026 终极攻略</span>
            </nav>

            <div className="guide-badges">
              <span className="realm-badge badge-solar">2026 终极版 · 3D 机甲塔防肉鸽</span>
              <span className="hot-chip">免费免下载 · 44 米天基光柱</span>
            </div>

            <h1>《最后信标：地球余烬》2026 终极攻略：8 大炮塔黄金布防、四件套毕业配装与无尽余烬冲波指南</h1>

            <p className="guide-lead">
              白天不知道先采矿还是造塔？夜晚总被虫潮撕破防线、不知道 R 键 44 米天基光柱何时交最赚？这份 2026
              指挥官终极攻略全面拆解<strong>昼夜循环与按 B 一键围防蓝图</strong>、<strong>8 大炮塔三圈黄金布阵</strong>、
              <strong>四大机甲四件套毕业共鸣</strong>、<strong>星核密室与今日星穹试炼速通</strong>，助你一路打穿第 15 波虚空君主与无尽余烬协议！
            </p>

            <div className="detail-cta-row">
              <a href={GAME_URLS.beaconPlay} className="btn-launch btn-solar">
                <span>立即部署曙光前哨</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <Link href={GAME_URLS.beaconPage} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center' }}>
                返回《最后信标》专题 & 看 3D 实机宣传片
              </Link>
            </div>

            <nav className="guide-toc" aria-label="本文章节速览">
              <strong>目录速览</strong>
              <ol>
                <li><a href="#blueprint">昼夜循环与一键围防蓝图速成（8 大炮塔三圈布阵）</a></li>
                <li><a href="#mechs">四大机甲定位与四件套毕业共鸣配装</a></li>
                <li><a href="#vaults">星核密室奇袭与今日星穹试炼速通</a></li>
                <li><a href="#bosses">三大巨型领主二阶段破招与 44 米天基光柱释放时机</a></li>
                <li><a href="#endless">无尽余烬协议冲高波秘籍</a></li>
              </ol>
            </nav>
          </header>

          {/* Section 1 */}
          <section id="blueprint" className="guide-section">
            <h2>1. 昼夜循环与一键围防蓝图速成（8 大炮塔黄金三圈阵位）</h2>
            <p>
              《最后信标：地球余烬》的核心节奏是<strong>「白天疯狂掠夺基建、夜晚死守反杀」</strong>。白天没有大规模虫潮，第一时间冲出前哨敲矿石攒废料与晶核；回到曙光前哨不用一座座慢慢摆，直接按下{' '}
              <kbd>B</kbd> 键（一键戴森围防蓝图），1 秒自动按黄金环形阵位铺好 6 座核心炮塔与电网，之后再按 1–8 键补齐满级 8 大炮塔三圈阵型：
            </p>

            <div className="guide-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>防线层级</th>
                    <th>核心炮塔组合</th>
                    <th>战术分工</th>
                    <th>老玩家布防要点</th>
                  </tr>
                </thead>
                <tbody>
                  {TURRET_TIERS.map((tier) => (
                    <tr key={tier.ring}>
                      <td><strong>{tier.ring}</strong></td>
                      <td><strong>{tier.turrets}</strong></td>
                      <td>{tier.role}</td>
                      <td><small>{tier.tip}</small></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2 */}
          <section id="mechs" className="guide-section">
            <h2>2. 四大机甲定位与四件套毕业共鸣（曜阳零号 / 回声 / 泰坦 / 女武神）</h2>
            <p>
              按 <kbd>I</kbd> 随时打开 360° 实时 3D 机甲装备库，凑齐同一套装 4 件即可激活改变玩法的<strong>四件套共鸣特效</strong>。多余装备碎片优先点「升星强化 +3」（属性最高翻{' '}
              <strong>1.75 倍</strong>），并把开荒、试炼、无尽三套配装存进预设槽位一键切换。
            </p>

            <div className="guide-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              {MECH_BUILDS.map((b) => (
                <article key={b.mech} className="guide-card">
                  <div className="guide-head">
                    <span className="guide-tag">{b.tag}</span>
                    <span className="guide-hero">{b.mech}</span>
                  </div>
                  <h3>{b.title}</h3>
                  <div className="guide-formula">{b.core}</div>
                  <p className="guide-how">{b.detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Mid-Article Conversion Band */}
          <div className="bento-card bento-cta-card guide-cta-band">
            <div>
              <h3>黄金三圈防线与四件套配装都掌握了？马上空降实战！</h3>
              <p>零下载浏览器直接跑高清 3D WebGL 战场，按 B 一键造塔、按 R 召唤 44 米天基光柱爽感拉满。</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.beaconPlay} className="btn-launch btn-solar">
                立即部署曙光前哨 →
              </a>
            </div>
          </div>

          {/* Section 3 */}
          <section id="vaults" className="guide-section">
            <h2>3. 星核密室奇袭与今日星穹试炼速通</h2>
            <ul>
              <li>
                <strong>白天必抢古星核密室：</strong>打开地图锁定废土外围发光的黑色方尖碑，带机甲踩亮地面符文圈并速杀 2 名精英守卫，密室破壁直接爆出海量晶核、免费三选一与<strong>实体 3D 传说装备空投</strong>，比纯挖矿快 3 倍！
              </li>
              <li>
                <strong>顺手占领外围能源中继塔与重炮堡：</strong>废土外围的中继塔占领后可永久白嫖高额电力上限，直接省下多座太阳能塔的建筑预算，让电磁轨道炮提前 2 波满编。
              </li>
              <li>
                <strong>今日星穹试炼每日必打：</strong>主界面进入「今日星穹试炼」挑战当日固定种子，首通必送{' '}
                <strong>+120 时空碎片</strong>与限定战地勋章！碎片全部优先喂给主力四件套的主武器与背部挂件升到 +3，战力立刻质变。
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="bosses" className="guide-section">
            <h2>4. 三大巨型领主二阶段破招与 44 米天基光柱释放时机</h2>
            <p>
              当上方戴森方舟环充能完毕，按下 <kbd>R</kbd> 键即可召唤贯穿天际的 <strong>44 米天基恒星裂解炮</strong>。千万别在普通小怪波随便浪费，严格对齐三大巨型领主的二阶段硬直窗口才能一击蒸发：
            </p>

            <div className="boss-tips-box">
              <h3>☠️ 三大巨型领主破招要诀 & 天基光柱黄金窗口</h3>
              <div className="boss-tips-grid">
                <div className="boss-tip-item">
                  <strong>巨型近战领主 · 裂隙巨兽</strong>
                  <p>
                    二阶段狂暴后高频跳砸震地与直线冲锋。入口提前架 2 座冰霜减速塔黏住它，红圈亮起立刻 <kbd>SPACE</kbd> 侧向冲刺，趁它冲锋撞墙硬直的 2 秒内按 <kbd>R</kbd> 天基光柱照头轰下。
                  </p>
                </div>
                <div className="boss-tip-item">
                  <strong>星蚀暗影领主（高机动弹幕）</strong>
                  <p>
                    二阶段会召唤暗影虫潮并横扫高热射线。先用中圈连锁闪电塔清干净杂兵，泰坦按 <kbd>E</kbd> 开穹顶挡伤害或女武神绕背，等暗影射线收招硬直后交 Q+R 双爆发带走。
                  </p>
                </div>
                <div className="boss-tip-item">
                  <strong>终极虚空领主 · 虚空君主（第 15 波）</strong>
                  <p>
                    最容易空大的星蚀级领主！它会瞬移突袭并降下星陨风暴——<strong>务必等它瞬移落地并踩进冰霜减速圈的 0.5 秒窗口</strong>再按 <kbd>R</kbd> 召下 44 米光柱，配合轨道炮集火瞬间融化。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section id="endless" className="guide-section">
            <h2>5. 无尽余烬协议冲高波秘籍（突破第 15 波之后）</h2>
            <p>
              通关标准 10 波并击破第 15 波虚空君主后，真正的终极舞台是<strong>「无尽余烬协议」</strong>。想把个人纪录推向 20 波、30 波以上，记住这 4 条高波铁律：
            </p>
            <ol>
              <li>
                <strong>电力冗余永远 ≥ 25%：</strong>高波次虫潮若撞毁外围能源塔极易触发电网过载降速，每波结束前先确认供电余量再扩建电磁轨道炮。
              </li>
              <li>
                <strong>按 <kbd>T</kbd> 盯紧实时 DPS 伤害榜：</strong>随时排查输出掉队的炮塔与枪械，及时把前期过渡塔换成满级 Lv.3 电磁轨道炮、等离子迫击炮与无人机机库。
              </li>
              <li>
                <strong>冰雷双控不断档 + 及时修墙：</strong>无尽高波小怪移速与血量暴涨，纯靠堆输出很容易漏怪，保持外圈合金防爆墙 Lv.3 与双冰霜塔 100% 在线才是存活根本。
              </li>
              <li>
                <strong>毕业首选曜阳零号或泰坦十号：</strong>曜阳零号【戴森星穹 4 件套】12 秒一次的自动天基打击与全图增幅能稳定清掉海量精英；操作党则可用泰坦【重甲守城 4 件套】硬抗高波 Boss 冲脸。
              </li>
            </ol>
          </section>

          {/* Bottom Conversion Dock */}
          <footer className="bento-card bento-cta-card guide-cta-band" style={{ marginTop: 32 }}>
            <div>
              <h3>指挥官，防线蓝图与四件套方案已就绪，请立刻出击！</h3>
              <p>点开 3 秒免费进入《最后信标：地球余烬》3D 战场，也别忘了试试另一款超解压国风割草肉鸽《竹林无双》。</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.beaconPlay} className="btn-launch btn-solar">
                立即部署曙光前哨 →
              </a>
              <Link
                href={GAME_URLS.pandaGuide}
                className="btn-ghost"
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                看《竹林无双》2026 通关攻略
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
            <Link href={GAME_URLS.beaconPage}>最后信标专题</Link>
            <Link href={GAME_URLS.pandaPage}>竹林无双专题</Link>
            <Link href={GAME_URLS.pandaGuide}>竹林无双通关攻略</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
