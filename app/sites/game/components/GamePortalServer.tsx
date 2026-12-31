import { LiteVideoFacade } from './LiteVideoFacade';
import {
  GAME_CATALOG,
  GAME_URLS,
  LATEST_UPDATES,
  PORTAL_FAQS,
  VIDEOS,
} from './game-data';

export const PORTAL_ZH_COPY = {
  brandSub: '皮蛋游戏厅 · 免费精品页游',
  navUpdates: '更新',
  navTrailers: '宣传片',
  navShadow: '暗影纪元',
  navPanda: '竹林无双',
  navBeacon: '最后信标',
  navFaq: 'FAQ',
  navLive: '免费免下载 · 点开直接玩',
  shareBtn: '分享给好友',
  heroKicker: 'PIDANZZ GAME HALL // 免费 3D 暗黑 ARPG · 动作肉鸽 · 机甲塔防',
  heroTitle1: '点开即开爽',
  heroTitle2: '不用下载、没有弹窗的精品网页游戏厅',
  heroLead:
    '想闯荡 3D 暗黑开放世界打怪爆暗金神装、采药钓鱼炼金，还是想 5 分钟爽砍十波妖潮、白天造塔夜晚开重甲机甲轰天基大炮？挑一款喜欢的，3 秒直达战场！',
  filterAll: '🔥 全部热游 (3)',
  filterArpg: '⚔️ 开放世界 ARPG',
  filterAction: '🎋 国风割草肉鸽',
  filterMecha: '🤖 3D 机甲塔防',
  updatesKicker: "WHAT'S NEW // 最新版本重磅更新",
  updatesTitle: '三作重磅上新与大更新 · 玩法全面进化',
  updatesGuideCta: '看版本攻略',
  updatesDetailCta: '进专题页 →',
  guidesKicker: 'PRO STRATEGY ARCHIVE // 大神深度攻略站',
  guidesTitle: '不想走弯路？两份毕业通关攻略直接抄作业',
  guidePandaBadge: '竹林无双 · 深度图文攻略',
  guidePandaTitle: '三大侠客毕业构筑、觉醒神兵公式与 3 模式无伤速通指南',
  guidePandaPills: ['山岚 / 青团 / 石墨', '觉醒神兵合成表', '道场与狂热冲分'],
  guidePandaCta: '查看《竹林无双》完整攻略',
  guideBeaconBadge: '最后信标 · 深度图文攻略',
  guideBeaconTitle: '八大炮塔黄金布防、四件套共鸣配装与三大领主通关攻略',
  guideBeaconPills: ['4 大机甲配装', '星核密室速刷路线', '无尽余烬高波防线'],
  guideBeaconCta: '查看《最后信标》完整攻略',
  trailerKicker: 'GAMEPLAY TRAILERS // 实机演示先看爽不爽',
  trailerTitle: '精彩实机宣传片 · 先睹为快',
  trailerPandaTitle: '《竹林无双》实机混剪宣传片',
  trailerPandaDesc: '三大熊猫侠客轮番割草、神兵觉醒与第 10 波腐竹巨灵 Boss 决战实拍',
  trailerBeaconTitle: '《最后信标：地球余烬》3D 实机宣传片',
  trailerBeaconDesc: '曙光前哨基建、360° 机甲换装、天基恒星裂解炮秒杀领主高燃镜头',
  trailerPandaBadge: '▶ 点击播放 · 0:12 高清 2D 实机',
  trailerBeaconBadge: '▶ 点击播放 · 3D 机甲天基光柱实机',
  openSpecial: '看教学与通关攻略 →',
  perksKicker: 'PLAYER FIRST // 专为摸鱼与爽刷党打造',
  perksTitle: '为什么玩家点开就不想关掉？',
  perks: [
    { icon: '🎁', title: '100% 免费零套路', desc: '没有强制广告弹窗，不逼氪不卖数值，打开就能体验全部侠客、机甲与神装。' },
    { icon: '⚡', title: '免安装 3 秒开局', desc: '不用等几十 G 客户端下载，电脑浏览器与手机横屏都能秒进战场，随时爽玩 5–10 分钟。' },
    { icon: '🔥', title: '百种流派越玩越上头', desc: '宝物叠层、传说神兵觉醒、机甲四件套共鸣、每日高难试炼，每一局都是全新套路！' },
    { icon: '🏆', title: '自动保存战绩与勋章', desc: '最高通关波次、击破纪录、解锁的战地勋章与配装预设都会自动留存，随时刷破个人极限。' },
  ],
  faqKicker: 'PLAYER FAQ // 玩家常见问题',
  faqTitle: '开玩前想知道的，都在这里',
  ctaTitle: '准备好了吗？现在就挑一个世界开刷！',
  ctaDesc: '刷宝打 Boss 选《暗影纪元：遗忘圣域》，极速割草选《竹林无双》，造塔放天基大炮选《最后信标》。',
  ctaPlayShadow: '立即开玩 · 暗影纪元',
  ctaPlayPanda: '立即开玩 · 竹林无双',
  ctaPlayBeacon: '立即开玩 · 最后信标',
  footerCopy: '皮蛋游戏厅 · game.pidanzz.com · 愿你每一局都爽到停不下来',
  footerShadowPage: '暗影纪元专题',
  footerShadowPlay: '直接玩暗影纪元',
  footerPandaPage: '竹林无双专题',
  footerPandaGuide: '竹林无双深度攻略',
  footerBeaconPage: '最后信标专题',
  footerBeaconGuide: '最后信标深度攻略',
  footerPandaPlay: '直接玩竹林无双',
  footerBeaconPlay: '直接玩最后信标',
} as const;

const CARD_IMAGE_MAP: Readonly<Record<string, string>> = {
  '/sites/game/shadow-realm-cover.webp': '/sites/game/shadow-realm-cover-card.webp',
  '/sites/game/panda-bg.webp': '/sites/game/panda-bg-card.webp',
  '/sites/game/panda-shanlan.webp': '/sites/game/panda-shanlan-card.webp',
  '/sites/game/beacon-shot-cinema.webp': '/sites/game/beacon-shot-cinema-card.webp',
};

export function GamePortalServer() {
  const t = PORTAL_ZH_COPY;

  return (
    <div className="game-site-root" data-realm="dual" data-lang="zh" data-page="portal">
      <div className="realm-stage" aria-hidden="true">
        <canvas className="realm-canvas" />
        <div className="realm-glow realm-glow-jade" />
        <div className="realm-glow realm-glow-solar" />
        <div className="realm-grid" />
        <div className="realm-vignette" />
      </div>

      <header className="site-nav">
        <div className="nav-inner">
          <a href="#top" className="brand" aria-label="皮蛋游戏厅首页">
            <span className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" />
                <circle cx="20" cy="20" r="5.5" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>PIDANZZ PLAY</strong>
              <small data-i18n="brandSub">{t.brandSub}</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="主导航">
            <a href="#updates" data-i18n="navUpdates">{t.navUpdates}</a>
            <a href={GAME_URLS.shadowPage} data-i18n="navShadow">{t.navShadow}</a>
            <a href={GAME_URLS.pandaPage} data-i18n="navPanda">{t.navPanda}</a>
            <a href={GAME_URLS.beaconPage} data-i18n="navBeacon">{t.navBeacon}</a>
            <a href="#trailers" data-i18n="navTrailers">{t.navTrailers}</a>
            <a href="#faq" data-i18n="navFaq">{t.navFaq}</a>
          </nav>

          <div className="nav-controls">
            <span className="live-pill">
              <i className="live-dot" aria-hidden="true" />
              <span data-i18n="navLive">{t.navLive}</span>
            </span>
            <button type="button" className="share-btn share-btn-nav" data-share-btn="">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
              </svg>
              <span data-i18n="shareBtn">{t.shareBtn}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-pressed="false"
              aria-label="切换氛围微音效"
              data-audio-toggle=""
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" data-audio-icon="off">
                <path d="M11 5 6 9H3v6h3l5 4V5zM22 9l-6 6M16 9l6 6" />
              </svg>
              <svg viewBox="0 0 24 24" aria-hidden="true" data-audio-icon="on" style={{ display: 'none' }}>
                <path d="M11 5 6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            </button>
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" aria-pressed="true" data-lang-btn="zh">
                中文
              </button>
              <button type="button" aria-pressed="false" data-lang-btn="en">
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <section id="games" className="hero">
          <div className="hero-intro">
            <p className="hero-kicker" data-i18n="heroKicker">{t.heroKicker}</p>
            <h1 className="hero-title">
              <span className="title-line-1" data-i18n="heroTitle1">{t.heroTitle1}</span>
              <span className="title-line-2" data-i18n="heroTitle2">{t.heroTitle2}</span>
            </h1>
            <p className="hero-lead" data-i18n="heroLead">{t.heroLead}</p>
          </div>

          <div className="genre-bar" role="tablist" aria-label="游戏类型筛选">
            {(
              [
                ['all', t.filterAll, 'dual', 'filterAll'],
                ['open-world-arpg', t.filterArpg, 'shadow', 'filterArpg'],
                ['action-roguelite', t.filterAction, 'panda', 'filterAction'],
                ['mecha-td', t.filterMecha, 'beacon', 'filterMecha'],
              ] as const
            ).map(([key, label, targetRealm, i18nKey]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={key === 'all'}
                className={`genre-pill${key === 'all' ? ' active' : ''}`}
                data-genre-tab={key}
                data-target-realm={targetRealm}
                data-i18n={i18nKey}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="portal-grid" data-portal-grid="">
            {GAME_CATALOG.map((game) => {
              const copy = game.zh;
              const isPanda = game.id === 'panda';
              const isShadow = game.id === 'shadow';
              const coverSrc = CARD_IMAGE_MAP[game.coverImg] ?? game.coverImg;
              const cutoutSrc = game.cutoutImg ? (CARD_IMAGE_MAP[game.cutoutImg] ?? game.cutoutImg) : undefined;
              const cardThemeClass = isShadow ? 'portal-shadow' : isPanda ? 'portal-panda' : 'portal-beacon';
              const badgeThemeClass = isShadow ? 'badge-crimson' : isPanda ? 'badge-jade' : 'badge-solar';
              const btnThemeClass = isShadow ? 'btn-crimson' : isPanda ? 'btn-jade' : 'btn-solar';
              const subColor = isShadow ? '#fca5a5' : isPanda ? '#a7f3d0' : '#fde68a';
              return (
                <article
                  key={game.id}
                  className={`portal-card ${cardThemeClass}`}
                  data-game-card={game.id}
                  data-genre={game.genre}
                  data-realm-hover={game.id}
                >
                  <div className="card-spotlight" aria-hidden="true" />
                  <div className="card-media">
                    <img
                      src={coverSrc}
                      alt={copy.name}
                      className={`card-bg${isPanda ? '' : ' card-bg-beacon'}`}
                      fetchPriority="high"
                      decoding="async"
                      width={680}
                      height={isPanda ? 383 : 425}
                      data-i18n-alt={`catalog.${game.id}.name`}
                    />
                    <div className={`card-media-grad${isPanda ? '' : ' card-media-grad-beacon'}`} />
                    {cutoutSrc && (
                      <img
                        src={cutoutSrc}
                        alt={copy.name}
                        className="card-hero-cutout"
                        fetchPriority="high"
                        decoding="async"
                        width={256}
                        height={256}
                        data-i18n-alt={`catalog.${game.id}.name`}
                      />
                    )}
                    <div className="card-top-badges">
                      <span
                        className={`realm-badge ${badgeThemeClass}`}
                        data-i18n={`catalog.${game.id}.genreLabel`}
                      >
                        {copy.genreLabel}
                      </span>
                      <span className="hot-chip" data-i18n={`catalog.${game.id}.hotTag`}>
                        {copy.hotTag}
                      </span>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="card-heading">
                      {isShadow ? (
                        <span className="card-seal card-seal-crimson" aria-hidden="true">暗</span>
                      ) : isPanda ? (
                        <span className="card-seal" aria-hidden="true">竹</span>
                      ) : (
                        <span className="card-seal card-seal-solar" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 5l4 2.5v5L12 17l-4-2.5v-5L12 7z" />
                          </svg>
                        </span>
                      )}
                      <div>
                        <h2 data-i18n={`catalog.${game.id}.name`}>{copy.name}</h2>
                        <p
                          className="card-en"
                          style={{
                            fontFamily: 'var(--font-ui)',
                            letterSpacing: '0.02em',
                            color: subColor,
                          }}
                          data-i18n={`catalog.${game.id}.sub`}
                        >
                          {copy.sub}
                        </p>
                      </div>
                    </div>

                    <p className="card-desc" data-i18n={`catalog.${game.id}.hook`}>{copy.hook}</p>

                    <div className="card-pills">
                      {copy.pills.map((pill, i) => (
                        <span key={pill} data-i18n={`catalog.${game.id}.pills.${i}`}>{pill}</span>
                      ))}
                    </div>

                    <ul className="card-metrics">
                      {copy.metrics.map(([val, label], i) => (
                        <li key={label}>
                          <strong data-i18n={`catalog.${game.id}.metrics.${i}.0`}>{val}</strong>
                          <span data-i18n={`catalog.${game.id}.metrics.${i}.1`}>{label}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="card-actions">
                      <a href={game.playUrl} className={`btn-launch ${btnThemeClass}`}>
                        <span data-i18n={`catalog.${game.id}.playCta`}>{copy.playCta}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </a>
                      <a
                        href={game.detailUrl}
                        className="btn-ghost"
                        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        data-i18n={`catalog.${game.id}.detailCta`}
                      >
                        {copy.detailCta}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="updates" className="section">
          <div className="section-head">
            <p className="section-kicker" data-i18n="updatesKicker">{t.updatesKicker}</p>
            <h2 data-i18n="updatesTitle">{t.updatesTitle}</h2>
          </div>

          <div className="updates-grid">
            {LATEST_UPDATES.map((update) => {
              const isPanda = update.game === 'panda';
              const isShadow = update.game === 'shadow';
              const copy = update.zh;
              const uCardCls = isShadow ? 'update-card-shadow' : isPanda ? 'update-card-panda' : 'update-card-beacon';
              const uTagCls = isShadow ? 'update-tag-crimson' : isPanda ? 'update-tag-jade' : 'update-tag-solar';
              const uBtnCls = isShadow ? 'btn-crimson' : isPanda ? 'btn-jade' : 'btn-solar';
              const uOutlineCls = isShadow ? 'btn-crimson-outline' : isPanda ? 'btn-jade-outline' : 'btn-solar-outline';
              return (
                <article
                  key={update.id}
                  className={`update-card ${uCardCls}`}
                  data-realm-hover={update.game}
                >
                  <div className="update-card-head">
                    <span
                      className={`update-tag ${uTagCls}`}
                      data-i18n={`updates.${update.id}.tag`}
                    >
                      {copy.tag}
                    </span>
                    <div className="update-meta-chips">
                      <span className="version-badge">{update.version}</span>
                      <time className="update-date" dateTime={update.date}>
                        {update.date}
                      </time>
                    </div>
                  </div>

                  <h3 data-i18n={`updates.${update.id}.title`}>{copy.title}</h3>

                  <ul className="update-highlights">
                    {copy.highlights.map((item, i) => (
                      <li key={item} data-i18n={`updates.${update.id}.highlights.${i}`}>{item}</li>
                    ))}
                  </ul>

                  <div className="update-actions">
                    <a
                      href={update.playUrl}
                      className={`btn-launch ${uBtnCls}`}
                    >
                      <span data-i18n={`updates.${update.id}.cta`}>{copy.cta}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                    {update.guideUrl && (
                      <a href={update.guideUrl} className="btn-ghost update-guide-btn" data-i18n="updatesGuideCta">
                        {t.updatesGuideCta}
                      </a>
                    )}
                    <a
                      href={update.detailUrl}
                      className={`btn-inline ${uOutlineCls}`}
                      data-i18n="updatesDetailCta"
                    >
                      {t.updatesDetailCta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="guides-hub" className="section section-compact">
          <div className="section-head">
            <p className="section-kicker" data-i18n="guidesKicker">{t.guidesKicker}</p>
            <h2 data-i18n="guidesTitle">{t.guidesTitle}</h2>
          </div>

          <div className="guides-strip">
            <a href={GAME_URLS.pandaGuide} className="guide-link-card guide-link-panda">
              <div className="guide-link-top">
                <span className="realm-badge badge-jade" data-i18n="guidePandaBadge">{t.guidePandaBadge}</span>
                <span className="guide-link-arrow" aria-hidden="true">→</span>
              </div>
              <h3 data-i18n="guidePandaTitle">{t.guidePandaTitle}</h3>
              <div className="guide-link-pills">
                {t.guidePandaPills.map((pill, i) => (
                  <span key={pill} data-i18n={`guidePandaPills.${i}`}>{pill}</span>
                ))}
              </div>
              <span className="guide-link-cta" data-i18n="guidePandaCta">{t.guidePandaCta} →</span>
            </a>

            <a href={GAME_URLS.beaconGuide} className="guide-link-card guide-link-beacon">
              <div className="guide-link-top">
                <span className="realm-badge badge-solar" data-i18n="guideBeaconBadge">{t.guideBeaconBadge}</span>
                <span className="guide-link-arrow" aria-hidden="true">→</span>
              </div>
              <h3 data-i18n="guideBeaconTitle">{t.guideBeaconTitle}</h3>
              <div className="guide-link-pills">
                {t.guideBeaconPills.map((pill, i) => (
                  <span key={pill} data-i18n={`guideBeaconPills.${i}`}>{pill}</span>
                ))}
              </div>
              <span className="guide-link-cta" data-i18n="guideBeaconCta">{t.guideBeaconCta} →</span>
            </a>
          </div>
        </section>

        <section id="trailers" className="section">
          <div className="section-head">
            <p className="section-kicker" data-i18n="trailerKicker">{t.trailerKicker}</p>
            <h2 data-i18n="trailerTitle">{t.trailerTitle}</h2>
          </div>

          <div className="trailer-grid">
            <article className="trailer-card">
              <div className="trailer-video-wrap">
                <LiteVideoFacade
                  src={VIDEOS.panda.src}
                  poster={VIDEOS.panda.poster}
                  title={t.trailerPandaTitle}
                  badge={t.trailerPandaBadge}
                  badgeI18nKey="trailerPandaBadge"
                  titleI18nKey="trailerPandaTitle"
                />
              </div>
              <div className="trailer-meta">
                <div>
                  <h3 data-i18n="trailerPandaTitle">{t.trailerPandaTitle}</h3>
                  <p data-i18n="trailerPandaDesc">{t.trailerPandaDesc}</p>
                </div>
                <a href={GAME_URLS.pandaPage} className="btn-inline btn-jade-outline" data-i18n="openSpecial">
                  {t.openSpecial}
                </a>
              </div>
            </article>

            <article className="trailer-card">
              <div className="trailer-video-wrap">
                <LiteVideoFacade
                  src={VIDEOS.beacon.src}
                  poster={VIDEOS.beacon.poster}
                  title={t.trailerBeaconTitle}
                  badge={t.trailerBeaconBadge}
                  badgeI18nKey="trailerBeaconBadge"
                  titleI18nKey="trailerBeaconTitle"
                />
              </div>
              <div className="trailer-meta">
                <div>
                  <h3 data-i18n="trailerBeaconTitle">{t.trailerBeaconTitle}</h3>
                  <p data-i18n="trailerBeaconDesc">{t.trailerBeaconDesc}</p>
                </div>
                <a href={GAME_URLS.beaconPage} className="btn-inline btn-solar-outline" data-i18n="openSpecial">
                  {t.openSpecial}
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <p className="section-kicker" data-i18n="perksKicker">{t.perksKicker}</p>
            <h2 data-i18n="perksTitle">{t.perksTitle}</h2>
          </div>

          <div className="perks-grid">
            {t.perks.map((perk, i) => (
              <article key={perk.title} className="perk-card">
                <span className="perk-icon" aria-hidden="true">{perk.icon}</span>
                <h3 data-i18n={`perks.${i}.title`}>{perk.title}</h3>
                <p data-i18n={`perks.${i}.desc`}>{perk.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section">
          <div className="section-head">
            <p className="section-kicker" data-i18n="faqKicker">{t.faqKicker}</p>
            <h2 data-i18n="faqTitle">{t.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {PORTAL_FAQS.map((item, idx) => (
              <details key={item.qZh} className="faq-item" open={idx === 0}>
                <summary>
                  <span data-i18n={`faqs.${idx}.q`}>{item.qZh}</span>
                  <i className="faq-chevron" aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p data-i18n={`faqs.${idx}.a`}>{item.aZh}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="bento-card bento-wide bento-cta-card" style={{ marginTop: 32 }}>
            <div>
              <h3 data-i18n="ctaTitle">{t.ctaTitle}</h3>
              <p data-i18n="ctaDesc">{t.ctaDesc}</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.shadowPlay} className="btn-launch btn-crimson" data-i18n="ctaPlayShadow">
                {t.ctaPlayShadow}
              </a>
              <a href={GAME_URLS.pandaPlay} className="btn-launch btn-jade" data-i18n="ctaPlayPanda">
                {t.ctaPlayPanda}
              </a>
              <a href={GAME_URLS.beaconPlay} className="btn-launch btn-solar" data-i18n="ctaPlayBeacon">
                {t.ctaPlayBeacon}
              </a>
              <button type="button" className="share-btn share-btn-cta" data-share-btn="">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
                </svg>
                <span data-i18n="shareBtn">{t.shareBtn}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ PLAY</strong>
            <span data-i18n="footerCopy">{t.footerCopy}</span>
          </div>
          <div className="footer-links">
            <a href={GAME_URLS.shadowPage} data-i18n="footerShadowPage">{t.footerShadowPage}</a>
            <a href={GAME_URLS.shadowPlay} data-i18n="footerShadowPlay">{t.footerShadowPlay}</a>
            <a href={GAME_URLS.pandaPage} data-i18n="footerPandaPage">{t.footerPandaPage}</a>
            <a href={GAME_URLS.pandaGuide} data-i18n="footerPandaGuide">{t.footerPandaGuide}</a>
            <a href={GAME_URLS.beaconPage} data-i18n="footerBeaconPage">{t.footerBeaconPage}</a>
            <a href={GAME_URLS.beaconGuide} data-i18n="footerBeaconGuide">{t.footerBeaconGuide}</a>
            <a href={GAME_URLS.pandaPlay} data-i18n="footerPandaPlay">{t.footerPandaPlay}</a>
            <a href={GAME_URLS.beaconPlay} data-i18n="footerBeaconPlay">{t.footerBeaconPlay}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
