import type { Metadata } from 'next';
import '../game.css';
import { SeoJsonLd } from '../components/SeoJsonLd';
import { GAME_URLS } from '../components/game-data';

const SITE_URL = 'https://game.pidanzz.com';

export const metadata: Metadata = {
  title: {
    absolute: '暗影纪元：遗忘圣域 — 免费 3D 写实暗黑开放世界刷宝 ARPG | 皮蛋游戏厅',
  },
  description:
    '零下载直开 3D 写实 PBR 暗黑奇幻 ARPG《暗影纪元：遗忘圣域》！狂战士、烈焰法师、暗影召唤师三职业 27 节点技能树，4 大开放生态区与三大世界首领，内置采药垂钓炼金、15 项成就殿堂与云端多角色账号同步。',
  keywords: [
    '暗影纪元',
    '遗忘圣域',
    '暗黑网页游戏',
    '传奇风格开放世界',
    '免费3D网页ARPG',
    '打怪爆装备',
    '技能树',
    '采药钓鱼炼金',
    '皮蛋游戏厅',
  ],
  alternates: {
    canonical: `${SITE_URL}${GAME_URLS.shadowPage}`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}${GAME_URLS.shadowPage}`,
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    title: '暗影纪元：遗忘圣域 — 3D 写实暗黑开放世界 ARPG 免费畅玩',
    description:
      '三职业 27 节点技能树、三大写实世界首领、暗金套装光柱掉落、采药垂钓炼金与云端账号同步，点击 3 秒踏入遗忘圣域！',
    images: [
      {
        url: '/sites/game/shadow-realm-cover.webp',
        width: 1280,
        height: 800,
        alt: '暗影纪元：遗忘圣域深渊领主迪亚波罗 3D 实机画面',
      },
    ],
  },
};

const shadowJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: '暗影纪元：遗忘圣域',
  alternateName: 'Shadow Realm: Forgotten Sanctuary',
  url: `${SITE_URL}${GAME_URLS.shadowPage}`,
  image: `${SITE_URL}/sites/game/shadow-realm-cover.webp`,
  description:
    '免费免下载的 3D 写实 PBR 暗黑奇幻开放世界刷宝 ARPG：三大职业、27 节点分支技能树、四大无缝地图、采药钓鱼炼金与云端多角色存档。',
  genre: ['Action RPG', 'Open World', 'Dark Fantasy', '暗黑刷宝'],
  gamePlatform: ['Web Browser', 'WebGL', 'Desktop Web'],
  operatingSystem: 'Web Browser',
  applicationCategory: 'Game',
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: GAME_URLS.shadowPlay,
  },
};

const CLASSES = [
  {
    name: '狂战士 · 裂魂战神',
    role: '近战爆发 · 旋风吸血 · 冲撞控场',
    desc: '挥舞巨剑劈出半月斩与烈火剑法，野蛮冲撞突进控场，开启旋风斩在怪群中疯狂吸血割草；三大技能分支「赤月剑道 / 钢铁壁垒 / 风暴战神」。',
    skills: ['半月斩', '野蛮冲撞', '烈火剑法', '旋风斩'],
  },
  {
    name: '烈焰法师 · 奥术毁灭者',
    role: '全屏元素 · 冰火雷三修 · 陨石清场',
    desc: '掌控爆裂火球、冰霜新星、连锁雷电术与毁天灭地流星火雨；三大技能分支「炽炎毁灭 / 极寒掌控 / 雷霆圣尊」，高爆发远距压制一切首领。',
    skills: ['爆裂火球', '冰霜新星', '雷电术', '流星火雨'],
  },
  {
    name: '暗影召唤师 · 冥界契约者',
    role: '亡灵大军 · 蚀骨毒雾 · 炎魔降临',
    desc: '召唤骷髅守卫与熔岩炎魔协同作战，配合灵魂箭矢与蚀骨毒雾持续腐蚀，自带回血共鸣与暗影震爆，刷图打 Boss 极其安逸！',
    skills: ['灵魂箭矢', '亡灵契约', '蚀骨毒雾', '炎魔降临'],
  },
];

const GALLERY = [
  {
    img: '/sites/game/shadow-realm-cover.webp',
    title: '赤月熔岩魔窟 · 深渊领主迪亚波罗',
    desc: '手持黑铁狱火巨剑的写实恶魔首领、升腾火山火星与三点轮廓光实机画面',
  },
  {
    img: '/sites/game/shadow-realm-town.webp',
    title: '勇者庇护城 · 哥特建筑群与传送广场',
    desc: '重做的哥特大教堂花窗、露木铁匠铺、炼金高塔、暗月旅店与翡翠池钓鱼码头',
  },
  {
    img: '/sites/game/shadow-realm-lich.webp',
    title: '幽冥矿洞深处 · 白骨领主李奥瑞克',
    desc: '全武装写实铠甲巫妖首领、诅咒黑骑士与幽蓝亡灵法阵决战',
  },
  {
    img: '/sites/game/shadow-realm-treant.webp',
    title: '翡翠古林 · 腐朽古树王首领战',
    desc: '实拍 PBR 苔藓石阵、萤光孢子浮尘与巨型枯木古树首领',
  },
  {
    img: '/sites/game/shadow-realm-alchemy.webp',
    title: '生活百业 · 采药 / 垂钓 / 炼金工坊',
    desc: '野外采集 4 大灵草、翡翠池垂钓赤月龙鱼、炼制 6 种战备秘药与寻宝鲜汤',
  },
];

export default function AbyssChroniclePage() {
  return (
    <>
      <SeoJsonLd data={shadowJsonLd} />
      <div className="game-site-root" data-realm="shadow" data-lang="zh" data-page="detail">
        <div className="realm-stage" aria-hidden="true">
          <div className="realm-glow realm-glow-crimson" />
          <div className="realm-glow realm-glow-solar" />
          <div className="realm-grid" />
          <div className="realm-vignette" />
        </div>

        <header className="site-nav">
          <div className="nav-inner">
            <a href={GAME_URLS.home} className="back-link">
              ← 返回皮蛋游戏厅
            </a>
            <nav className="nav-links" aria-label="暗影纪元专题导航">
              <a href="#classes">三大职业</a>
              <a href="#systems">核心玩法</a>
              <a href="#gallery">实机截图</a>
            </nav>
            <div className="nav-controls">
              <a href={GAME_URLS.shadowPlay} className="btn-launch btn-crimson" style={{ padding: '8px 16px', fontSize: 13 }}>
                立即免费开玩 →
              </a>
            </div>
          </div>
        </header>

        <main className="shadow-detail-main">
          <section className="shadow-hero">
            <div className="shadow-hero-copy">
              <div className="card-top-badges" style={{ position: 'static', marginBottom: 14 }}>
                <span className="realm-badge badge-crimson">3D 写实暗黑 ARPG · 无缝开放世界</span>
                <span className="hot-chip">🆕 云端账号同步 · 免费免下载</span>
              </div>
              <h1 className="shadow-hero-title">暗影纪元：遗忘圣域</h1>
              <p className="shadow-hero-sub">
                浏览器 3 秒直开 3D 写实 PBR 暗黑刷宝大作！三职业 27 节点技能树、4 大无缝开放生态区、3 尊写实世界首领、采药垂钓炼金、15 项成就殿堂与 8 章史诗主线，更支持免费云端账号同步、多角色共享仓库、拍卖行与全服行会！
              </p>
              <div className="card-actions" style={{ marginTop: 22, maxWidth: 520 }}>
                <a href={GAME_URLS.shadowPlay} className="btn-launch btn-crimson">
                  <span>立即踏入遗忘圣域</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href={GAME_URLS.home} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  查看全部 3 款热游
                </a>
              </div>
            </div>
            <div className="shadow-hero-media">
              <img
                src="/sites/game/shadow-realm-cover.webp"
                alt="暗影纪元：遗忘圣域深渊领主 3D 实机截图"
                width={1280}
                height={800}
              />
            </div>
          </section>

          <section id="classes" className="section">
            <div className="section-head">
              <p className="section-kicker">THREE ICONIC CLASSES // 三大职业 · 27 节点分支技能树</p>
              <h2>自由搭配流派构筑，支持流派码一键抄作业</h2>
            </div>
            <div className="shadow-cards-3">
              {CLASSES.map((cls) => (
                <article key={cls.name} className="shadow-feature-card">
                  <h3>{cls.name}</h3>
                  <p className="shadow-role-tag">{cls.role}</p>
                  <p className="shadow-card-text">{cls.desc}</p>
                  <div className="card-pills" style={{ marginTop: 12 }}>
                    {cls.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="systems" className="section">
            <div className="section-head">
              <p className="section-kicker">DEEP ENDGAME & LIFE SKILLS // 刷宝 · 生活 · 联机全闭环</p>
              <h2>不止打怪爆装备，更是一座活着的中世纪奇幻圣域</h2>
            </div>
            <div className="shadow-cards-3">
              <article className="shadow-feature-card">
                <h3>⚔️ 暗金神装 & 无尽深渊秘境</h3>
                <p className="shadow-card-text">
                  白/蓝/黄/紫/传奇暗金五阶掉落光柱，铁匠强化、词条洗练、符文宝石镶嵌、卡奈魔盒传奇萃取、三阶圣翼锻造，以及无限冲层的深渊秘境与 5 波恶魔广场！
                </p>
              </article>
              <article className="shadow-feature-card">
                <h3>🌿 采药 · 垂钓 · 炼金工坊 [L]</h3>
                <p className="shadow-card-text">
                  野外 12 处发光草药丛（月光草/翡翠灵苔/幽冥鬼兰/赤炎龙血草）+ 圣域翡翠池码头垂钓（可钓赤月龙鱼与沉没钱袋），炼制 6 种战备合剂与寻宝鲜汤！
                </p>
              </article>
              <article className="shadow-feature-card">
                <h3>🏆 成就殿堂 [U] & 8 章主线与云端联机</h3>
                <p className="shadow-card-text">
                  15 项分类成就与 5 个生活支线委托领传奇装备称号；支持云端账号同步（本地 3 秒缓存 + 云端 60 秒智能对账）、4 角色槽、24 格共享仓库、全服排行榜、拍卖行与行会！
                </p>
              </article>
            </div>
          </section>

          <section id="gallery" className="section">
            <div className="section-head">
              <p className="section-kicker">IN-GAME SCREENSHOTS // 全程无修 3D 实机截图</p>
              <h2>所见即所得 · 浏览器 3 秒即享 3D 写实暗黑画质</h2>
            </div>
            <div className="shadow-gallery-grid">
              {GALLERY.map((shot) => (
                <figure key={shot.title} className="shadow-shot-card">
                  <img src={shot.img} alt={shot.title} loading="lazy" decoding="async" width={1280} height={800} />
                  <figcaption>
                    <strong>{shot.title}</strong>
                    <span>{shot.desc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <div className="bento-card bento-wide bento-cta-card" style={{ margin: '24px auto 48px', maxWidth: 1200 }}>
            <div>
              <h3>准备踏入遗忘圣域了吗？</h3>
              <p>免下载零广告，支持游客秒玩或免费注册云端通行证，电脑手机随时开刷！</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.shadowPlay} className="btn-launch btn-crimson">
                立即踏入遗忘圣域 →
              </a>
              <a href={GAME_URLS.home} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                返回皮蛋游戏厅
              </a>
            </div>
          </div>
        </main>

        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <strong>PIDANZZ PLAY</strong>
              <span>皮蛋游戏厅 · game.pidanzz.com · 免费爽玩 3D 暗黑 ARPG 与精品肉鸽</span>
            </div>
            <div className="footer-links">
              <a href={GAME_URLS.home}>游戏大厅首页</a>
              <a href={GAME_URLS.shadowPlay}>直接玩暗影纪元</a>
              <a href={GAME_URLS.pandaPage}>竹林无双专题</a>
              <a href={GAME_URLS.beaconPage}>最后信标专题</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
