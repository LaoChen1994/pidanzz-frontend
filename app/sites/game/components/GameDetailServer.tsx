import { LiteVideoFacade } from './LiteVideoFacade';
import {
  ALL_GALLERY_SHOTS,
  BEACON_BUILD_GUIDES,
  BEACON_FAQS,
  BEACON_TUTORIAL_STEPS,
  BEACON_UNITS,
  GAME_URLS,
  PANDA_BUILD_GUIDES,
  PANDA_FAQS,
  PANDA_TUTORIAL_STEPS,
  PANDA_UNITS,
  VIDEOS,
} from './game-data';

interface Props {
  game: 'panda' | 'beacon';
}

export function GameDetailServer({ game }: Props) {
  const isPanda = game === 'panda';
  const shots = ALL_GALLERY_SHOTS.filter((s) => s.game === game);
  const activeShot = shots[0];
  const pandaUnit = PANDA_UNITS[0];
  const beaconUnit = BEACON_UNITS[0];
  const tutorials = isPanda ? PANDA_TUTORIAL_STEPS : BEACON_TUTORIAL_STEPS;
  const guides = isPanda ? PANDA_BUILD_GUIDES : BEACON_BUILD_GUIDES;
  const faqs = isPanda ? PANDA_FAQS : BEACON_FAQS;
  const playUrl = isPanda ? GAME_URLS.pandaPlay : GAME_URLS.beaconPlay;
  const guideUrl = isPanda ? GAME_URLS.pandaGuide : GAME_URLS.beaconGuide;
  const video = isPanda ? VIDEOS.panda : VIDEOS.beacon;

  const rosterState = isPanda
    ? PANDA_UNITS.map((u) => ({
        id: u.id,
        img: u.img,
        labelZh: u.labelZh,
        labelEn: u.labelEn,
        stats: u.stats,
        zh: u.zh,
        en: u.en,
      }))
    : BEACON_UNITS.map((u) => ({
        id: u.id,
        img: u.img,
        labelZh: u.labelZh,
        labelEn: u.labelEn,
        stats: u.stats,
        zh: { name: u.zh.name, role: u.zh.role, motto: u.zh.motto, desc: u.zh.desc, evolve: u.zh.kit },
        en: { name: u.en.name, role: u.en.role, motto: u.en.motto, desc: u.en.desc, evolve: u.en.kit },
      }));

  const galleryState = shots.map((s) => ({
    img: s.img,
    tagZh: s.tagZh,
    tagEn: s.tagEn,
    titleZh: s.titleZh,
    titleEn: s.titleEn,
    descZh: s.descZh,
    descEn: s.descEn,
  }));

  return (
    <div className="game-site-root" data-realm={game} data-lang="zh" data-page={`detail-${game}`}>
      <div className="realm-stage" aria-hidden="true">
        <div className="realm-glow realm-glow-jade" />
        <div className="realm-glow realm-glow-solar" />
        <div className="realm-grid" />
        <div className="realm-vignette" />
      </div>

      <header className="site-nav">
        <div className="nav-inner">
          <a href={GAME_URLS.home} className="back-link" data-i18n="backHome">
            ← 返回游戏大厅
          </a>

          <nav className="nav-links" aria-label="专题页导航">
            <a href="#roster" data-i18n="navRoster">{isPanda ? '侠客流派' : '四大机甲'}</a>
            <a href="#tutorial" data-i18n="navTutorial">新手教学</a>
            <a href="#guides" data-i18n="navGuides">大神攻略</a>
            <a href="#gallery" data-i18n="navGallery">实机画廊</a>
            <a href="#faq" data-i18n="navFaq">常见问题</a>
          </nav>

          <div className="nav-controls">
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" aria-pressed="true" data-lang-btn="zh">中文</button>
              <button type="button" aria-pressed="false" data-lang-btn="en">EN</button>
            </div>
            <a
              href={playUrl}
              className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}
              style={{ minHeight: 38, padding: '6px 16px', fontSize: 14 }}
              data-i18n="navPlay"
            >
              {isPanda ? '立即开玩' : '部署前哨'}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="detail-hero">
          <div className={`detail-hero-box ${isPanda ? '' : 'detail-hero-beacon'}`}>
            <img
              src={isPanda ? '/sites/game/panda-bg.webp' : '/sites/game/beacon-shot-cinema.webp'}
              alt=""
              className="detail-hero-bg"
              fetchPriority="high"
              decoding="async"
            />
            <div className="detail-hero-grid">
              <div className="detail-hero-copy">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <span className={`realm-badge ${isPanda ? 'badge-jade' : 'badge-solar'}`} data-i18n="heroBadge">
                    {isPanda ? '国风动作肉鸽 · 割草爽游' : '3D 机甲塔防 · 废土生存肉鸽'}
                  </span>
                  <span className="hot-chip" data-i18n="heroHot">
                    🎁 免费免下载 · 点开即玩
                  </span>
                </div>

                <h1 data-i18n="heroTitle">{isPanda ? '竹林无双' : '最后信标：地球余烬'}</h1>

                <p className="detail-tagline" data-i18n="heroTagline">
                  {isPanda
                    ? '一杖横扫千军，十波妖潮爽到停不下来！'
                    : '白天基建狂魔，黑夜机甲割草，一发天基光柱清屏！'}
                </p>

                <p className="detail-lead" data-i18n="heroLead">
                  {isPanda
                    ? '扮演山岚、青团、石墨三位功夫熊猫侠客，在腐化竹林中迎战十波妖潮。自动出招手感拉满，空格无敌闪避穿怪，搭配 24 件奇门宝物与 5 门通用兵器，满级觉醒神兵暴打腐竹巨灵！'
                    : '白日深入废土奇袭古星核密室、一键铺满八大工业炮塔防线；黑夜驾驶四大钢铁机甲迎战无尽虫潮，凑齐四件套神装共鸣，满能召唤 44 米天基恒星裂解炮轰杀巨型领主！'}
                </p>

                <div className="detail-cta-row">
                  <a href={playUrl} className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}>
                    <span data-i18n="heroPlayCta">
                      {isPanda ? '立即免费进入竹林开砍' : '立即空降曙光前哨开战'}
                    </span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <a
                    href={guideUrl}
                    className="btn-ghost"
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                    data-i18n="heroGuideCta"
                  >
                    查看完整通关攻略 →
                  </a>
                  <button type="button" className="share-btn share-btn-hero" data-share-btn="">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
                    </svg>
                    <span data-i18n="shareChallenge">分享给好友挑战最高波次</span>
                  </button>
                </div>
              </div>

              <div className="trailer-video-wrap" style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.65)' }}>
                <LiteVideoFacade
                  src={video.src}
                  poster={video.poster}
                  title={isPanda ? '《竹林无双》实机宣传片' : '《最后信标：地球余烬》3D 实机宣传片'}
                  badge={isPanda ? '▶ 点击播放 · 0:12 高清 2D 实机' : '▶ 点击播放 · 3D 机甲天基光柱实机'}
                  badgeI18nKey="videoBadge"
                  eagerPoster
                />
              </div>
            </div>
          </div>
        </section>

        <section id="roster" className="section">
          <div className="section-head">
            <p className="section-kicker">
              {isPanda ? 'CHOOSE YOUR PANDA // 三大熊猫侠客' : 'CHOOSE YOUR MECH // 四大钢铁机甲'}
            </p>
            <h2 data-i18n="rosterTitle">
              {isPanda
                ? '三大侠客三种爽感 · 选你最爱的流派'
                : '四大机甲专属必杀 · 打造你的无敌防线'}
            </h2>
          </div>

          <div className={`roster-stage ${isPanda ? 'roster-panda' : 'roster-beacon'}`}>
            <div className={`roster-visual ${isPanda ? '' : 'roster-visual-beacon'}`}>
              <div className={isPanda ? 'calligraphy-ring' : 'orbital-ring'} aria-hidden="true" />
              <img
                data-roster-img=""
                src={isPanda ? pandaUnit.img : beaconUnit.img}
                alt={isPanda ? pandaUnit.zh.name : beaconUnit.zh.name}
                width={isPanda ? 256 : 1200}
                height={isPanda ? 256 : 750}
              />
              <span className={`roster-role-pill ${isPanda ? '' : 'pill-solar'}`} data-roster-role="">
                {isPanda ? pandaUnit.zh.role : beaconUnit.zh.role}
              </span>
            </div>
            <div className="roster-info">
              <div className="roster-selector">
                {isPanda
                  ? PANDA_UNITS.map((u, idx) => (
                      <button
                        key={u.id}
                        type="button"
                        className={`unit-btn${idx === 0 ? ' active' : ''}`}
                        data-unit-btn={u.id}
                      >
                        <strong data-i18n={`units.${idx}.label`}>{u.labelZh}</strong>
                        <small data-i18n={`units.${idx}.short`}>{u.shortZh}</small>
                      </button>
                    ))
                  : BEACON_UNITS.map((u, idx) => (
                      <button
                        key={u.id}
                        type="button"
                        className={`unit-btn${idx === 0 ? ' active' : ''}`}
                        data-unit-btn={u.id}
                      >
                        <strong data-i18n={`units.${idx}.label`}>{u.labelZh}</strong>
                        <small data-i18n={`units.${idx}.short`}>{u.code}</small>
                      </button>
                    ))}
              </div>
              <h3 data-roster-name="">{isPanda ? pandaUnit.zh.name : beaconUnit.zh.name}</h3>
              <p className="roster-motto" data-roster-motto="">{isPanda ? pandaUnit.zh.motto : beaconUnit.zh.motto}</p>
              <p className="roster-desc" data-roster-desc="">{isPanda ? pandaUnit.zh.desc : beaconUnit.zh.desc}</p>
              <div className={`stat-meters ${isPanda ? '' : 'stat-meters-solar'}`}>
                {(isPanda
                  ? ([['生存', pandaUnit.stats[0]], ['输出', pandaUnit.stats[1]], ['机动', pandaUnit.stats[2]]] as const)
                  : ([['装甲', beaconUnit.stats[0]], ['火力', beaconUnit.stats[1]], ['电网', beaconUnit.stats[2]]] as const)
                ).map(([label, val], idx) => (
                  <div key={label} className="meter-row">
                    <span data-i18n={`statLabels.${idx}`}>{label}</span>
                    <i><b data-roster-bar={idx} style={{ width: `${val}%` }} /></i>
                    <em data-roster-val={idx}>{val}</em>
                  </div>
                ))}
              </div>
              <div className="roster-footer">
                <div className={`evolve-chip ${isPanda ? '' : 'evolve-chip-solar'}`}>
                  <small data-i18n="evolveLabel">{isPanda ? '满级神兵觉醒' : '专属战术技能 & 大招'}</small>
                  <strong data-roster-evolve="">{isPanda ? pandaUnit.zh.evolve : beaconUnit.zh.kit}</strong>
                </div>
                <a
                  href={playUrl}
                  className={`btn-inline ${isPanda ? 'btn-jade-outline' : 'btn-solar-outline'}`}
                  data-roster-cta=""
                >
                  {isPanda ? `选「${pandaUnit.labelZh}」马上开打 →` : `驾驶「${beaconUnit.labelZh}」出击 →`}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="tutorial" className="section">
          <div className="section-head">
            <p className="section-kicker">QUICK START TUTORIAL // 图文新手教学</p>
            <h2 data-i18n="tutorialTitle">
              {isPanda
                ? '30 秒看懂核心玩法 · 新手第一局直接起飞'
                : '60 秒防线速成教学 · 萌新轻松守住前 10 波'}
            </h2>
          </div>

          <div className="tutorial-grid">
            {tutorials.map((item, idx) => (
              <article key={item.step} className="tutorial-card">
                <div className="tutorial-media">
                  <img src={item.img} alt={item.zh.title} loading="lazy" width={960} height={600} />
                  <span className="step-badge">STEP {item.step}</span>
                </div>
                <div className="tutorial-body">
                  <h3 data-i18n={`tutorials.${idx}.title`}>{item.zh.title}</h3>
                  <p data-i18n={`tutorials.${idx}.desc`}>{item.zh.desc}</p>
                  <div className="tutorial-tip" data-i18n={`tutorials.${idx}.tip`}>{item.zh.tip}</div>
                </div>
              </article>
            ))}
          </div>

          <div className="controls-strip">
            <strong style={{ color: '#ffe294', fontSize: 15 }} data-i18n="controlsTitle">
              🎮 常用操作按键一览
            </strong>
            <div className="controls-list">
              {isPanda ? (
                <>
                  <span><kbd>WASD</kbd><span data-i18n="controls.0">移动走位</span></span>
                  <span><kbd>SPACE</kbd><span data-i18n="controls.1">无敌闪避</span></span>
                  <span><kbd>1 2 3 4</kbd><span data-i18n="controls.2">秒选强化 / 购买商品</span></span>
                  <span><kbd>ENTER</kbd><span data-i18n="controls.3">立刻下一波</span></span>
                  <span><kbd>ESC</kbd><span data-i18n="controls.4">暂停设置</span></span>
                </>
              ) : (
                <>
                  <span><kbd>WASD</kbd><span data-i18n="controls.0">机甲移动</span></span>
                  <span><kbd>SPACE</kbd><span data-i18n="controls.1">战术冲刺</span></span>
                  <span><kbd>1–8</kbd><span data-i18n="controls.2">建造八大炮塔</span></span>
                  <span><kbd>B</kbd><span data-i18n="controls.3">一键围防蓝图</span></span>
                  <span><kbd>Q / E / R</kbd><span data-i18n="controls.4">技能与天基大招</span></span>
                  <span><kbd>I</kbd><span data-i18n="controls.5">3D 机甲装备库</span></span>
                </>
              )}
            </div>
          </div>
        </section>

        <section id="guides" className="section">
          <div className="section-head">
            <p className="section-kicker">PRO BUILD GUIDES // 大神流派与通关攻略</p>
            <h2 data-i18n="guidesTitle">
              {isPanda
                ? '抄这 3 套毕业流派 · 闭眼通关第 10 波'
                : '3 套毕业配装流派 · 轻松拿捏三大巨型领主'}
            </h2>
          </div>

          <div className="guide-grid">
            {guides.map((g, gi) => (
              <article key={g.zh.title} className="guide-card">
                <div className="guide-head">
                  <span className="guide-tag" data-i18n={`guides.${gi}.tag`}>{g.tagZh}</span>
                  <span className="guide-hero" data-i18n={`guides.${gi}.hero`}>{g.heroZh}</span>
                </div>
                <h3 data-i18n={`guides.${gi}.title`}>{g.zh.title}</h3>
                <div className="guide-formula" data-i18n={`guides.${gi}.core`}>{g.zh.core}</div>
                <ul className="guide-list">
                  {g.zh.items.map((it, ii) => (
                    <li key={it} data-i18n={`guides.${gi}.items.${ii}`}>{it}</li>
                  ))}
                  {g.zh.upgrades.map((up, ui) => (
                    <li key={up} data-i18n={`guides.${gi}.upgrades.${ui}`}>{up}</li>
                  ))}
                </ul>
                <p className="guide-how" data-i18n={`guides.${gi}.how`}>{g.zh.how}</p>
              </article>
            ))}
          </div>

          <div className="boss-tips-box">
            <h3 data-i18n="bossTipsTitle">
              ☠️{' '}
              {isPanda ? '最终 Boss「腐竹巨灵」通关秘籍' : '三大领主击杀要诀 & 每日星穹试炼冲分技巧'}
            </h3>
            <div className="boss-tips-grid">
              {isPanda ? (
                <>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.0.title">阶段一：盘根守势</strong>
                    <p data-i18n="bossTips.0.desc">地面出现红色长条或圆圈预警时别贪刀，往垂直方向走两步即可无伤躲开腐化根刺，保持中距离持续白嫖输出。</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.1.title">阶段二：腐化蔓延</strong>
                    <p data-i18n="bossTips.1.desc">半血后 Boss 会释放扩散冲击波并召唤杂兵，留好空格无敌闪避穿过冲击波，优先把小怪清掉防止被卡走位。</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.2.title">战前商店保命神器</strong>
                    <p data-i18n="bossTips.2.desc">第 9 波进店如果刷出「不倒翁护符（免死一次）」或「竹露丸」，哪怕锁定借钱也要拿下，容错率直接翻倍！</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.0.title">裂隙巨兽 · 泰坦级</strong>
                    <p data-i18n="bossTips.0.desc">巨型近战 Boss，会跳砸震地与直线冲锋。务必在入口放 2 座冰霜减速塔黏住它，出现红圈立刻 Space 侧向冲刺。</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.1.title">虚空君主 · 星蚀级（第 15 波）</strong>
                    <p data-i18n="bossTips.1.desc">会瞬移突袭并召下星陨风暴！平时攒满 R 键天基恒星裂解炮，等它落地瞬间直接照头轰下，配合电磁轨道炮集火秒杀。</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong data-i18n="bossTips.2.title">每日星穹试炼冲分技巧</strong>
                    <p data-i18n="bossTips.2.desc">主界面点「星穹试炼」勾选今日种子，首通直接送 +120 时空碎片和限定勋章！碎片全部拿去把主力四件套升到 +3。</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <a
            href={guideUrl}
            className={`guide-link-card guide-link-banner ${isPanda ? 'guide-link-panda' : 'guide-link-beacon'}`}
            style={{ marginTop: 20 }}
          >
            <div>
              <span className={`realm-badge ${isPanda ? 'badge-jade' : 'badge-solar'}`} data-i18n="guideBannerBadge">
                深度长文攻略 · 持续更新
              </span>
              <h3 data-i18n="guideBannerTitle">
                {isPanda
                  ? '查看《竹林无双》完整通关攻略：全宝物梯度表、3 模式打法与道场加点'
                  : '查看《最后信标》完整通关攻略：八大炮塔布防图、星核密室与三大领主速通'}
              </h3>
            </div>
            <span className="guide-link-cta" data-i18n="heroGuideCta">
              查看完整通关攻略 →
            </span>
          </a>
        </section>

        <section id="gallery" className="section">
          <div className="section-head">
            <p className="section-kicker">LIVE SCREENSHOTS // 高清实机画廊</p>
            <h2 data-i18n="galleryTitle">点击任意实拍大图 · 全屏细节检视</h2>
          </div>

          <div className="gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
            {shots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                className="shot-card"
                data-gallery-idx={idx}
              >
                <img src={shot.img} alt={shot.titleZh} loading="lazy" width={960} height={600} />
                <span className="shot-cap">
                  <strong data-i18n={`gallery.${idx}.title`}>{shot.titleZh}</strong>
                  <small data-i18n={`gallery.${idx}.desc`}>{shot.descZh}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="faq" className="section">
          <div className="section-head">
            <p className="section-kicker">
              {isPanda ? 'BAMBOO GUARDIANS FAQ // 竹林无双常见问答' : 'LAST BEACON FAQ // 最后信标常见问答'}
            </p>
            <h2 data-i18n="faqTitle">新手高频疑问 · 一分钟全看懂</h2>
          </div>

          <div className="faq-list">
            {faqs.map((item, idx) => (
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
              <h3 data-i18n="bottomCtaTitle">
                {isPanda ? '攻略都看完了，现在就进竹林爽砍一局！' : '防线已就绪，指挥官请立刻空降曙光前哨！'}
              </h3>
              <p data-i18n="bottomCtaDesc">免费免下载，点开 3 秒进战场，祝你这把直接爽通关！</p>
            </div>
            <div className="bento-cta-btns">
              <a href={playUrl} className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`} data-i18n="bottomPlayCta">
                {isPanda ? '立即开玩 · 竹林无双 →' : '立即部署 · 最后信标 →'}
              </a>
              <button type="button" className="share-btn share-btn-cta" data-share-btn="">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
                </svg>
                <span data-i18n="shareChallenge">分享给好友挑战最高波次</span>
              </button>
              <a
                href={isPanda ? GAME_URLS.beaconPage : GAME_URLS.pandaPage}
                className="btn-ghost"
                style={{ display: 'inline-flex', alignItems: 'center' }}
                data-i18n="crossPromo"
              >
                {isPanda ? '也去看看《最后信标》专题' : '也去看看《竹林无双》专题'}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ PLAY</strong>
            <span data-i18n="footerCopy">皮蛋游戏厅 · game.pidanzz.com · 免费爽玩精品肉鸽</span>
          </div>
          <div className="footer-links">
            <a href={GAME_URLS.home} data-i18n="footerHome">返回游戏大厅</a>
            <a href={guideUrl} data-i18n="footerGuide">完整通关攻略</a>
            <a href={GAME_URLS.pandaPage} data-i18n="footerPanda">竹林无双专题</a>
            <a href={GAME_URLS.beaconPage} data-i18n="footerBeacon">最后信标专题</a>
          </div>
        </div>
      </footer>

      <dialog
        className="cinema-dialog"
        aria-labelledby="detail-lightbox-title"
        data-gallery-dialog=""
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-shell">
          <header className="dialog-head">
            <div>
              <span className="dialog-tag" data-dialog-tag="">{activeShot.tagZh}</span>
              <h3 id="detail-lightbox-title" data-dialog-title="">{activeShot.titleZh}</h3>
            </div>
            <button type="button" className="dialog-close" aria-label="关闭画廊" data-dialog-close="">
              ✕
            </button>
          </header>
          <figure className="dialog-figure">
            <img src={activeShot.img} alt={activeShot.titleZh} data-dialog-img="" />
            <figcaption data-dialog-desc="">{activeShot.descZh}</figcaption>
          </figure>
          <footer className="dialog-foot">
            <button type="button" className="dialog-nav" data-dialog-prev="">← 上一张</button>
            <span className="dialog-counter" data-dialog-counter="">1 / {shots.length}</span>
            <a href={playUrl} className={`btn-inline ${isPanda ? 'btn-jade-outline' : 'btn-solar-outline'}`} data-i18n="dialogPlay">
              立即开玩 →
            </a>
            <button type="button" className="dialog-nav" data-dialog-next="">下一张 →</button>
          </footer>
        </div>
      </dialog>

      <script
        type="application/json"
        data-detail-state=""
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ game, playUrl, units: rosterState, shots: galleryState }),
        }}
      />
    </div>
  );
}
