'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LiteVideoPlayer } from './LiteVideoPlayer';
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
  type BeaconUnitId,
  type Lang,
  type PandaUnitId,
} from './game-data';

interface Props {
  game: 'panda' | 'beacon';
}

export function GameDetailClient({ game }: Props) {
  const isPanda = game === 'panda';
  const [lang, setLang] = useState<Lang>('zh');
  const [activePandaId, setActivePandaId] = useState<PandaUnitId>('shanlan');
  const [activeBeaconId, setActiveBeaconId] = useState<BeaconUnitId>('solaris');
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [shareToast, setShareToast] = useState<{ msg: string; closing: boolean } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toastHideTimerRef = useRef<number | null>(null);
  const toastClearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('pidanzz-portal-lang');
    if (saved === 'en' || saved === 'zh') setLang(saved);
  }, []);

  useEffect(() => {
    return () => {
      if (toastHideTimerRef.current !== null) window.clearTimeout(toastHideTimerRef.current);
      if (toastClearTimerRef.current !== null) window.clearTimeout(toastClearTimerRef.current);
    };
  }, []);

  const shots = ALL_GALLERY_SHOTS.filter((s) => s.game === game);
  const activeShot = shots[galleryIdx] ?? shots[0];
  const pandaUnit = PANDA_UNITS.find((u) => u.id === activePandaId) ?? PANDA_UNITS[0];
  const beaconUnit = BEACON_UNITS.find((u) => u.id === activeBeaconId) ?? BEACON_UNITS[0];
  const tutorials = isPanda ? PANDA_TUTORIAL_STEPS : BEACON_TUTORIAL_STEPS;
  const guides = isPanda ? PANDA_BUILD_GUIDES : BEACON_BUILD_GUIDES;
  const faqs = isPanda ? PANDA_FAQS : BEACON_FAQS;
  const playUrl = isPanda ? GAME_URLS.pandaPlay : GAME_URLS.beaconPlay;
  const guideUrl = isPanda ? GAME_URLS.pandaGuide : GAME_URLS.beaconGuide;
  const video = isPanda ? VIDEOS.panda : VIDEOS.beacon;

  const handleShare = useCallback(async () => {
    const shareText = isPanda
      ? lang === 'zh'
        ? '我在《竹林无双》杀疯了！免费免下载网页国风割草肉鸽，神兵觉醒太上头，敢不敢来挑战最高波次？https://game.pidanzz.com/bamboo-guardians/'
        : 'Slashing through waves in Bamboo Guardians — free browser wuxia roguelite with epic weapon evolutions! Can you beat Wave 10? https://game.pidanzz.com/bamboo-guardians/'
      : lang === 'zh'
        ? '我在《最后信标：地球余烬》轰出 44 米天基恒星光柱！免费 3D 机甲塔防网页版，快来和我比拼无尽最高波次！https://game.pidanzz.com/last-beacon/'
        : 'Firing 44m orbital star-lances in Last Beacon — free 3D mecha tower defense in the browser! Can you beat my Endless Wave record? https://game.pidanzz.com/last-beacon/';

    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareText;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        // Ignore clipboard fallback errors in restricted environments
      }
    }

    if (toastHideTimerRef.current !== null) window.clearTimeout(toastHideTimerRef.current);
    if (toastClearTimerRef.current !== null) window.clearTimeout(toastClearTimerRef.current);

    setShareToast({
      msg:
        lang === 'zh'
          ? '已复制游戏挑战链接，快发给好友一起开爽！'
          : 'Challenge link copied! Send it to a friend to beat your wave!',
      closing: false,
    });
    toastHideTimerRef.current = window.setTimeout(() => {
      setShareToast((prev) => (prev ? { ...prev, closing: true } : null));
      toastClearTimerRef.current = window.setTimeout(() => {
        setShareToast(null);
      }, 260);
    }, 2800);
  }, [isPanda, lang]);

  const closeDialogSmoothly = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    const supportsOverlay =
      typeof window !== 'undefined' &&
      Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
      Boolean(window.CSS?.supports?.('transition-behavior', 'allow-discrete'));
    if (!supportsOverlay) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 320)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => { e.preventDefault(); void closeDialogSmoothly(); };
    const onBackdrop = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (!(r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right)) {
        void closeDialogSmoothly();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') setGalleryIdx((i) => (i - 1 + shots.length) % shots.length);
      if (e.key === 'ArrowRight') setGalleryIdx((i) => (i + 1) % shots.length);
    };
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('click', onBackdrop);
    window.addEventListener('keydown', onKey);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('click', onBackdrop);
      window.removeEventListener('keydown', onKey);
    };
  }, [closeDialogSmoothly, shots.length]);

  const switchLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem('pidanzz-portal-lang', next);
  };

  return (
    <div className="game-site-root" data-realm={game} data-lang={lang}>
      <div className="realm-stage" aria-hidden="true">
        <div className="realm-glow realm-glow-jade" />
        <div className="realm-glow realm-glow-solar" />
        <div className="realm-grid" />
        <div className="realm-vignette" />
      </div>

      {/* Top Sticky Subpage Nav */}
      <header className="site-nav">
        <div className="nav-inner">
          <Link href={GAME_URLS.home} className="back-link">
            ← {lang === 'zh' ? '返回游戏大厅' : 'All Games'}
          </Link>

          <nav className="nav-links" aria-label="专题页导航">
            <a href="#roster">{isPanda ? (lang === 'zh' ? '侠客流派' : 'Heroes') : (lang === 'zh' ? '四大机甲' : 'Mechs')}</a>
            <a href="#tutorial">{lang === 'zh' ? '新手教学' : 'Tutorial'}</a>
            <a href="#guides">{lang === 'zh' ? '大神攻略' : 'Build Guides'}</a>
            <a href="#gallery">{lang === 'zh' ? '实机画廊' : 'Gallery'}</a>
            <a href="#faq">{lang === 'zh' ? '常见问题' : 'FAQ'}</a>
          </nav>

          <div className="nav-controls">
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === 'zh'} onClick={() => switchLang('zh')}>中文</button>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => switchLang('en')}>EN</button>
            </div>
            <a
              href={playUrl}
              className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}
              style={{ minHeight: 38, padding: '6px 16px', fontSize: 14 }}
            >
              {isPanda ? (lang === 'zh' ? '立即开玩' : 'Play Now') : (lang === 'zh' ? '部署前哨' : 'Deploy Now')}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO WITH EMBEDDED PLAYABLE TRAILER */}
        <section className="detail-hero">
          <div className={`detail-hero-box ${isPanda ? '' : 'detail-hero-beacon'}`}>
            <img
              src={isPanda ? '/sites/game/panda-bg.webp' : '/sites/game/beacon-shot-cinema.webp'}
              alt=""
              className="detail-hero-bg"
              fetchPriority="high"
            />
            <div className="detail-hero-grid">
              <div className="detail-hero-copy">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <span className={`realm-badge ${isPanda ? 'badge-jade' : 'badge-solar'}`}>
                    {isPanda
                      ? lang === 'zh' ? '国风动作肉鸽 · 割草爽游' : 'Wuxia Action Roguelite'
                      : lang === 'zh' ? '3D 机甲塔防 · 废土生存肉鸽' : '3D Mecha Tower Defense'}
                  </span>
                  <span className="hot-chip">
                    {lang === 'zh' ? '🎁 免费免下载 · 点开即玩' : '🎁 Free · Instant Play'}
                  </span>
                </div>

                <h1>
                  {isPanda
                    ? lang === 'zh' ? '竹林无双' : 'Bamboo Guardians'
                    : lang === 'zh' ? '最后信标：地球余烬' : 'Last Beacon: Ashes of Terra'}
                </h1>

                <p className="detail-tagline">
                  {isPanda
                    ? lang === 'zh'
                      ? '一杖横扫千军，十波妖潮爽到停不下来！'
                      : 'Sweep the Horde · Awaken Divine Martial Weapons!'
                    : lang === 'zh'
                      ? '白天基建狂魔，黑夜机甲割草，一发天基光柱清屏！'
                      : 'Build by Day · Shred Swarms by Night · Fire Orbital Beams!'}
                </p>

                <p className="detail-lead">
                  {isPanda
                    ? lang === 'zh'
                      ? '扮演山岚、青团、石墨三位功夫熊猫侠客，在腐化竹林中迎战十波妖潮。自动出招手感拉满，空格无敌闪避穿怪，搭配 24 件奇门宝物与 5 门通用兵器，满级觉醒神兵暴打腐竹巨灵！'
                      : 'Choose Shanlan, Qingtuan, or Shimo and tear through 10 waves of corrupted beasts. Master invincible dashes, stack 24 relics, and awaken legendary weapons to conquer the Blighted Guardian.'
                    : lang === 'zh'
                      ? '白日深入废土奇袭古星核密室、一键铺满八大工业炮塔防线；黑夜驾驶四大钢铁机甲迎战无尽虫潮，凑齐四件套神装共鸣，满能召唤 44 米天基恒星裂解炮轰杀巨型领主！'
                      : 'Harvest resources and raid Star Vaults by day, snap-build 8 defense turrets, pilot 4 armored mechs with 4-piece set synergies, and unleash 44m orbital beams on colossal bosses!'}
                </p>

                <div className="detail-cta-row">
                  <a href={playUrl} className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}>
                    <span>{isPanda ? (lang === 'zh' ? '立即免费进入竹林开砍' : 'Play Bamboo Guardians Free') : (lang === 'zh' ? '立即空降曙光前哨开战' : 'Deploy to Outpost Dawn Free')}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <Link href={guideUrl} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center' }}>
                    {lang === 'zh' ? '查看完整通关攻略 →' : 'Read Full Build Guide →'}
                  </Link>
                  <button
                    type="button"
                    className="share-btn share-btn-hero"
                    onClick={() => void handleShare()}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
                    </svg>
                    <span>{lang === 'zh' ? '分享给好友挑战最高波次' : 'Share Challenge'}</span>
                  </button>
                </div>
              </div>

              <div className="trailer-video-wrap" style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.65)' }}>
                <LiteVideoPlayer
                  src={video.src}
                  poster={video.poster}
                  title={isPanda ? '《竹林无双》实机宣传片' : '《最后信标：地球余烬》3D 实机宣传片'}
                  badge={isPanda ? (lang === 'zh' ? '▶ 点击播放 · 0:12 高清 2D 实机' : '▶ Watch Gameplay Reel') : (lang === 'zh' ? '▶ 点击播放 · 3D 机甲天基光柱实机' : '▶ Watch 3D Action Reel')}
                  eagerPoster
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE HERO / MECH ROSTER */}
        <section id="roster" className="section">
          <div className="section-head">
            <p className="section-kicker">
              {isPanda ? 'CHOOSE YOUR PANDA // 三大熊猫侠客' : 'CHOOSE YOUR MECH // 四大钢铁机甲'}
            </p>
            <h2>
              {isPanda
                ? lang === 'zh' ? '三大侠客三种爽感 · 选你最爱的流派' : 'Three Heroes, Three Distinct Playstyles'
                : lang === 'zh' ? '四大机甲专属必杀 · 打造你的无敌防线' : 'Four Armored Mechs & Signature Ultimates'}
            </h2>
          </div>

          {isPanda ? (
            <div className="roster-stage roster-panda">
              <div className="roster-visual">
                <div className="calligraphy-ring" aria-hidden="true" />
                <img src={pandaUnit.img} alt={pandaUnit[lang].name} width={256} height={256} />
                <span className="roster-role-pill">{pandaUnit[lang].role}</span>
              </div>
              <div className="roster-info">
                <div className="roster-selector">
                  {PANDA_UNITS.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      className={`unit-btn${u.id === activePandaId ? ' active' : ''}`}
                      onClick={() => setActivePandaId(u.id)}
                    >
                      <strong>{lang === 'en' ? u.labelEn : u.labelZh}</strong>
                      <small>{lang === 'en' ? u.shortEn : u.shortZh}</small>
                    </button>
                  ))}
                </div>
                <h3>{pandaUnit[lang].name}</h3>
                <p className="roster-motto">{pandaUnit[lang].motto}</p>
                <p className="roster-desc">{pandaUnit[lang].desc}</p>
                <div className="stat-meters">
                  {[
                    [lang === 'zh' ? '生存' : 'HP', pandaUnit.stats[0]],
                    [lang === 'zh' ? '输出' : 'ATK', pandaUnit.stats[1]],
                    [lang === 'zh' ? '机动' : 'SPD', pandaUnit.stats[2]],
                  ].map(([label, val]) => (
                    <div key={String(label)} className="meter-row">
                      <span>{label}</span>
                      <i><b style={{ width: `${val}%` }} /></i>
                      <em>{val}</em>
                    </div>
                  ))}
                </div>
                <div className="roster-footer">
                  <div className="evolve-chip">
                    <small>{lang === 'zh' ? '满级神兵觉醒' : 'Divine Evolution'}</small>
                    <strong>{pandaUnit[lang].evolve}</strong>
                  </div>
                  <a href={playUrl} className="btn-inline btn-jade-outline">
                    {lang === 'zh' ? `选「${pandaUnit.labelZh}」马上开打 →` : `Play ${pandaUnit.labelEn} Now →`}
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="roster-stage roster-beacon">
              <div className="roster-visual roster-visual-beacon">
                <div className="orbital-ring" aria-hidden="true" />
                <img src={beaconUnit.img} alt={beaconUnit[lang].name} width={1200} height={750} />
                <span className="roster-role-pill pill-solar">{beaconUnit[lang].role}</span>
              </div>
              <div className="roster-info">
                <div className="roster-selector">
                  {BEACON_UNITS.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      className={`unit-btn${u.id === activeBeaconId ? ' active' : ''}`}
                      onClick={() => setActiveBeaconId(u.id)}
                    >
                      <strong>{lang === 'en' ? u.labelEn : u.labelZh}</strong>
                      <small>{lang === 'en' ? u.codeEn : u.code}</small>
                    </button>
                  ))}
                </div>
                <h3>{beaconUnit[lang].name}</h3>
                <p className="roster-motto">{beaconUnit[lang].motto}</p>
                <p className="roster-desc">{beaconUnit[lang].desc}</p>
                <div className="stat-meters stat-meters-solar">
                  {[
                    [lang === 'zh' ? '装甲' : 'ARM', beaconUnit.stats[0]],
                    [lang === 'zh' ? '火力' : 'DPS', beaconUnit.stats[1]],
                    [lang === 'zh' ? '电网' : 'GRID', beaconUnit.stats[2]],
                  ].map(([label, val]) => (
                    <div key={String(label)} className="meter-row">
                      <span>{label}</span>
                      <i><b style={{ width: `${val}%` }} /></i>
                      <em>{val}</em>
                    </div>
                  ))}
                </div>
                <div className="roster-footer">
                  <div className="evolve-chip evolve-chip-solar">
                    <small>{lang === 'zh' ? '专属战术技能 & 大招' : 'Skills & Superweapon'}</small>
                    <strong>{beaconUnit[lang].kit}</strong>
                  </div>
                  <a href={playUrl} className="btn-inline btn-solar-outline">
                    {lang === 'zh' ? `驾驶「${beaconUnit.labelZh}」出击 →` : `Pilot ${beaconUnit.labelEn} →`}
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* STEP-BY-STEP NEWCOMER TUTORIAL */}
        <section id="tutorial" className="section">
          <div className="section-head">
            <p className="section-kicker">QUICK START TUTORIAL // 图文新手教学</p>
            <h2>
              {isPanda
                ? lang === 'zh' ? '30 秒看懂核心玩法 · 新手第一局直接起飞' : 'Learn the Basics in 30 Seconds'
                : lang === 'zh' ? '60 秒防线速成教学 · 萌新轻松守住前 10 波' : 'Master Your Outpost in 60 Seconds'}
            </h2>
          </div>

          <div className="tutorial-grid">
            {tutorials.map((item) => (
              <article key={item.step} className="tutorial-card">
                <div className="tutorial-media">
                  <img src={item.img} alt={item[lang].title} loading="lazy" width={1200} height={700} />
                  <span className="step-badge">STEP {item.step}</span>
                </div>
                <div className="tutorial-body">
                  <h3>{item[lang].title}</h3>
                  <p>{item[lang].desc}</p>
                  <div className="tutorial-tip">{item[lang].tip}</div>
                </div>
              </article>
            ))}
          </div>

          <div className="controls-strip">
            <strong style={{ color: '#ffe294', fontSize: 15 }}>
              🎮 {lang === 'zh' ? '常用操作按键一览' : 'Essential Controls'}
            </strong>
            <div className="controls-list">
              {isPanda ? (
                <>
                  <span><kbd>WASD</kbd>{lang === 'zh' ? '移动走位' : 'Move'}</span>
                  <span><kbd>SPACE</kbd>{lang === 'zh' ? '无敌闪避' : 'Invincible Dash'}</span>
                  <span><kbd>1 2 3 4</kbd>{lang === 'zh' ? '秒选强化 / 购买商品' : 'Quick Pick / Buy'}</span>
                  <span><kbd>ENTER</kbd>{lang === 'zh' ? '立刻下一波' : 'Next Wave'}</span>
                  <span><kbd>ESC</kbd>{lang === 'zh' ? '暂停设置' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <span><kbd>WASD</kbd>{lang === 'zh' ? '机甲移动' : 'Move'}</span>
                  <span><kbd>SPACE</kbd>{lang === 'zh' ? '战术冲刺' : 'Dash'}</span>
                  <span><kbd>1–8</kbd>{lang === 'zh' ? '建造八大炮塔' : 'Build Turrets'}</span>
                  <span><kbd>B</kbd>{lang === 'zh' ? '一键围防蓝图' : '1-Click Blueprint'}</span>
                  <span><kbd>Q / E / R</kbd>{lang === 'zh' ? '技能与天基大招' : 'Skills & Star-Lance'}</span>
                  <span><kbd>I</kbd>{lang === 'zh' ? '3D 机甲装备库' : '3D Armory'}</span>
                </>
              )}
            </div>
          </div>
        </section>

        {/* PRO BUILD GUIDES & BOSS STRATEGY */}
        <section id="guides" className="section">
          <div className="section-head">
            <p className="section-kicker">PRO BUILD GUIDES // 大神流派与通关攻略</p>
            <h2>
              {isPanda
                ? lang === 'zh' ? '抄这 3 套毕业流派 · 闭眼通关第 10 波' : 'Top 3 Overpowered Builds to Clear Wave 10'
                : lang === 'zh' ? '3 套毕业配装流派 · 轻松拿捏三大巨型领主' : 'Top 3 Endgame Set Builds & Boss Tactics'}
            </h2>
          </div>

          <div className="guide-grid">
            {guides.map((g) => (
              <article key={g.zh.title} className="guide-card">
                <div className="guide-head">
                  <span className="guide-tag">{lang === 'en' ? g.tagEn : g.tagZh}</span>
                  <span className="guide-hero">{lang === 'en' ? g.heroEn : g.heroZh}</span>
                </div>
                <h3>{g[lang].title}</h3>
                <div className="guide-formula">{g[lang].core}</div>
                <ul className="guide-list">
                  {g[lang].items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                  {g[lang].upgrades.map((up) => (
                    <li key={up}>{up}</li>
                  ))}
                </ul>
                <p className="guide-how">{g[lang].how}</p>
              </article>
            ))}
          </div>

          <div className="boss-tips-box">
            <h3>
              ☠️{' '}
              {isPanda
                ? lang === 'zh' ? '最终 Boss「腐竹巨灵」通关秘籍' : 'Wave 10 Boss: Blighted Guardian Survival Tips'
                : lang === 'zh' ? '三大领主击杀要诀 & 每日星穹试炼冲分技巧' : 'Colossal Boss Tactics & Daily Trial Tips'}
            </h3>
            <div className="boss-tips-grid">
              {isPanda ? (
                <>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '阶段一：盘根守势' : 'Phase 1: Rooted Defense'}</strong>
                    <p>{lang === 'zh' ? '地面出现红色长条或圆圈预警时别贪刀，往垂直方向走两步即可无伤躲开腐化根刺，保持中距离持续白嫖输出。' : 'Sidestep red root telegraphs perpendicular to the line; keep steady DPS without greed.'}</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '阶段二：腐化蔓延' : 'Phase 2: Spreading Blight'}</strong>
                    <p>{lang === 'zh' ? '半血后 Boss 会释放扩散冲击波并召唤杂兵，留好空格无敌闪避穿过冲击波，优先把小怪清掉防止被卡走位。' : 'Save Spacebar dash to phase straight through expanding shockwaves and clear adds fast.'}</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '战前商店保命神器' : 'Pre-Boss Must-Buy Relics'}</strong>
                    <p>{lang === 'zh' ? '第 9 波进店如果刷出「不倒翁护符（免死一次）」或「竹露丸」，哪怕锁定借钱也要拿下，容错率直接翻倍！' : 'Grab Tumbler Charm (cheat death once) or Bamboo Dew Pill before Wave 10 for massive safety.'}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '裂隙巨兽 · 泰坦级' : 'Rift Behemoth (Titan Class)'}</strong>
                    <p>{lang === 'zh' ? '巨型近战 Boss，会跳砸震地与直线冲锋。务必在入口放 2 座冰霜减速塔黏住它，出现红圈立刻 Space 侧向冲刺。' : 'Drop 2 Frost Towers near chokepoints and sideways-dash every red ground slam.'}</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '虚空君主 · 星蚀级（第 15 波）' : 'Void Sovereign (Wave 15)'}</strong>
                    <p>{lang === 'zh' ? '会瞬移突袭并召下星陨风暴！平时攒满 R 键天基恒星裂解炮，等它落地瞬间直接照头轰下，配合电磁轨道炮集火秒杀。' : 'Hold your R Orbital Star-Lance for right after its blink landing to burst down its shield.'}</p>
                  </div>
                  <div className="boss-tip-item">
                    <strong>{lang === 'zh' ? '每日星穹试炼冲分技巧' : 'Daily Stellar Trial Scoring'}</strong>
                    <p>{lang === 'zh' ? '主界面点「星穹试炼」勾选今日种子，首通直接送 +120 时空碎片和限定勋章！碎片全部拿去把主力四件套升到 +3。' : 'Run Today’s Daily Seed for +120 bonus Chronoshards and upgrade your core 4-piece set to +3!'}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <Link
            href={guideUrl}
            className={`guide-link-card guide-link-banner ${isPanda ? 'guide-link-panda' : 'guide-link-beacon'}`}
            style={{ marginTop: 20 }}
          >
            <div>
              <span className={`realm-badge ${isPanda ? 'badge-jade' : 'badge-solar'}`}>
                {lang === 'zh' ? '深度长文攻略 · 持续更新' : 'Deep-Dive Strategy Guide'}
              </span>
              <h3>
                {isPanda
                  ? lang === 'zh'
                    ? '查看《竹林无双》完整通关攻略：全宝物梯度表、3 模式打法与道场加点'
                    : 'Read Full Bamboo Guardians Build Guide: Relic Tier List, 3 Modes & Dojo Upgrades'
                  : lang === 'zh'
                    ? '查看《最后信标》完整通关攻略：八大炮塔布防图、星核密室与三大领主速通'
                    : 'Read Full Last Beacon Defense Guide: Turret Blueprints, Vaults & Boss Tactics'}
              </h3>
            </div>
            <span className="guide-link-cta">
              {lang === 'zh' ? '查看完整通关攻略 →' : 'Read Full Build Guide →'}
            </span>
          </Link>
        </section>

        {/* FULL SCREENSHOT GALLERY */}
        <section id="gallery" className="section">
          <div className="section-head">
            <p className="section-kicker">LIVE SCREENSHOTS // 高清实机画廊</p>
            <h2>{lang === 'zh' ? '点击任意实拍大图 · 全屏细节检视' : 'Click Any Capture for Full-Screen View'}</h2>
          </div>

          <div className="gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
            {shots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                className="shot-card"
                onClick={() => {
                  setGalleryIdx(idx);
                  dialogRef.current?.showModal();
                }}
              >
                <img src={shot.img} alt={lang === 'en' ? shot.titleEn : shot.titleZh} loading="lazy" width={1200} height={750} />
                <span className="shot-cap">
                  <strong>{lang === 'en' ? shot.titleEn : shot.titleZh}</strong>
                  <small>{lang === 'en' ? shot.descEn : shot.descZh}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* GAME-SPECIFIC INTERACTIVE FAQ ACCORDION */}
        <section id="faq" className="section">
          <div className="section-head">
            <p className="section-kicker">
              {isPanda ? 'BAMBOO GUARDIANS FAQ // 竹林无双常见问答' : 'LAST BEACON FAQ // 最后信标常见问答'}
            </p>
            <h2>
              {lang === 'zh' ? '新手高频疑问 · 一分钟全看懂' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="faq-list">
            {faqs.map((item, idx) => (
              <details key={item.qZh} className="faq-item" open={idx === 0}>
                <summary>
                  <span>{lang === 'en' ? item.qEn : item.qZh}</span>
                  <i className="faq-chevron" aria-hidden="true" />
                </summary>
                <div className="faq-answer">
                  <p>{lang === 'en' ? item.aEn : item.aZh}</p>
                </div>
              </details>
            ))}
          </div>

          {/* BOTTOM GIANT LAUNCH CTA */}
          <div className="bento-card bento-wide bento-cta-card" style={{ marginTop: 32 }}>
            <div>
              <h3>
                {isPanda
                  ? lang === 'zh' ? '攻略都看完了，现在就进竹林爽砍一局！' : 'Ready to Sweep the Grove?'
                  : lang === 'zh' ? '防线已就绪，指挥官请立刻空降曙光前哨！' : 'Outpost Dawn Awaits, Commander!'}
              </h3>
              <p>
                {lang === 'zh'
                  ? '免费免下载，点开 3 秒进战场，祝你这把直接爽通关！'
                  : '100% free in your browser — jump straight in and chase your new record!'}
              </p>
            </div>
            <div className="bento-cta-btns">
              <a href={playUrl} className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}>
                {isPanda
                  ? lang === 'zh' ? '立即开玩 · 竹林无双 →' : 'Play Bamboo Guardians →'
                  : lang === 'zh' ? '立即部署 · 最后信标 →' : 'Deploy to Last Beacon →'}
              </a>
              <button
                type="button"
                className="share-btn share-btn-cta"
                onClick={() => void handleShare()}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
                </svg>
                <span>{lang === 'zh' ? '分享给好友挑战最高波次' : 'Share Challenge'}</span>
              </button>
              <Link
                href={isPanda ? GAME_URLS.beaconPage : GAME_URLS.pandaPage}
                className="btn-ghost"
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                {isPanda
                  ? lang === 'zh' ? '也去看看《最后信标》专题' : 'Explore Last Beacon'
                  : lang === 'zh' ? '也去看看《竹林无双》专题' : 'Explore Bamboo Guardians'}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ PLAY</strong>
            <span>{lang === 'zh' ? '皮蛋游戏厅 · game.pidanzz.com · 免费爽玩精品肉鸽' : 'PIDANZZ GAME HALL · game.pidanzz.com'}</span>
          </div>
          <div className="footer-links">
            <Link href={GAME_URLS.home}>{lang === 'zh' ? '返回游戏大厅' : 'Game Hall'}</Link>
            <Link href={guideUrl}>{lang === 'zh' ? '完整通关攻略' : 'Full Build Guide'}</Link>
            <Link href={GAME_URLS.pandaPage}>{lang === 'zh' ? '竹林无双专题' : 'Bamboo Guardians'}</Link>
            <Link href={GAME_URLS.beaconPage}>{lang === 'zh' ? '最后信标专题' : 'Last Beacon'}</Link>
          </div>
        </div>
      </footer>

      {shareToast && (
        <div
          className="share-toast"
          role="status"
          aria-live="polite"
          data-state={shareToast.closing ? 'closing' : 'open'}
        >
          <span className="share-toast-dot" aria-hidden="true" />
          <span>{shareToast.msg}</span>
        </div>
      )}

      {/* Cinema Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        className="cinema-dialog"
        aria-labelledby="detail-lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-shell">
          <header className="dialog-head">
            <div>
              <span className="dialog-tag">{lang === 'en' ? activeShot.tagEn : activeShot.tagZh}</span>
              <h3 id="detail-lightbox-title">{lang === 'en' ? activeShot.titleEn : activeShot.titleZh}</h3>
            </div>
            <button type="button" className="dialog-close" aria-label="关闭画廊" onClick={() => void closeDialogSmoothly()}>
              ✕
            </button>
          </header>
          <figure className="dialog-figure">
            <img src={activeShot.img} alt={lang === 'en' ? activeShot.titleEn : activeShot.titleZh} />
            <figcaption>{lang === 'en' ? activeShot.descEn : activeShot.descZh}</figcaption>
          </figure>
          <footer className="dialog-foot">
            <button type="button" className="dialog-nav" onClick={() => setGalleryIdx((i) => (i - 1 + shots.length) % shots.length)}>
              ← {lang === 'zh' ? '上一张' : 'Prev'}
            </button>
            <span className="dialog-counter">{galleryIdx + 1} / {shots.length}</span>
            <a href={playUrl} className={`btn-inline ${isPanda ? 'btn-jade-outline' : 'btn-solar-outline'}`}>
              {lang === 'zh' ? '立即开玩 →' : 'Play Now →'}
            </a>
            <button type="button" className="dialog-nav" onClick={() => setGalleryIdx((i) => (i + 1) % shots.length)}>
              {lang === 'zh' ? '下一张' : 'Next'} →
            </button>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
