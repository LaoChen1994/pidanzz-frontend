'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LiteVideoPlayer } from './LiteVideoPlayer';
import {
  GAME_CATALOG,
  GAME_URLS,
  LATEST_UPDATES,
  PORTAL_FAQS,
  VIDEOS,
  type GenreFilter,
  type Lang,
  type Realm,
} from './game-data';

const HUB_COPY = {
  zh: {
    brandSub: '皮蛋游戏厅 · 免费高燃网页游戏',
    navUpdates: '最新版本',
    navTrailers: '实机宣传片',
    navPanda: '竹林无双专题',
    navBeacon: '最后信标专题',
    navFaq: '常见问题',
    navLive: '免费免下载 · 点开直接玩',
    shareBtn: '分享给好友',
    shareMsg:
      '发现一个免费免下载的超爽网页肉鸽游戏厅《竹林无双》&《最后信标》，点开 3 秒直达战场，快来一起开爽！https://game.pidanzz.com/',
    shareToast: '已复制官网链接，快发给好友一起开爽！',
    heroKicker: 'PIDANZZ GAME HALL // 免费高燃动作肉鸽合集',
    heroTitle1: '点开即开爽',
    heroTitle2: '不用下载、没有弹窗的精品肉鸽游戏厅',
    heroLead:
      '想 5 分钟爽砍十波妖潮，还是想白天造塔、夜晚开着重甲机甲轰天基大炮？挑一款喜欢的类型，点一下 3 秒直达战场！',
    filterAll: '🔥 全部热游 (2)',
    filterAction: '⚔️ 国风割草肉鸽',
    filterMecha: '🤖 3D 机甲塔防',
    updatesKicker: "WHAT'S NEW // 最新版本重磅更新",
    updatesTitle: '双作近期大更新 · 玩法全面升级',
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
    ctaDesc: '不知道先玩哪款？想轻松解压选《竹林无双》，想造塔放天基大炮选《最后信标》。',
    footerCopy: '皮蛋游戏厅 · game.pidanzz.com · 愿你每一局都爽到停不下来',
  },
  en: {
    brandSub: 'PIDANZZ PLAY · FREE BROWSER ARCADE',
    navUpdates: "What's New",
    navTrailers: 'Trailers',
    navPanda: 'Bamboo Guardians',
    navBeacon: 'Last Beacon',
    navFaq: 'FAQ',
    navLive: 'Free · Instant Play · No Ads',
    shareBtn: 'Share',
    shareMsg:
      'Found a free zero-download browser roguelite arcade — Bamboo Guardians & Last Beacon! Drop in within 3 seconds: https://game.pidanzz.com/',
    shareToast: 'Portal link copied! Share it with friends to play together!',
    heroKicker: 'PIDANZZ GAME HALL // FREE ACTION ROGUELITE ARCADE',
    heroTitle1: 'CLICK. SLASH. REPEAT.',
    heroTitle2: 'Zero-Download Browser Roguelites Built for Pure Fun',
    heroLead:
      'Mow down corrupted hordes in a misty bamboo valley, or build Dyson turret rings and fire orbital star-lances in 3D. Pick your genre and drop in within 3 seconds!',
    filterAll: '🔥 All Games (2)',
    filterAction: '⚔️ Wuxia Horde Slasher',
    filterMecha: '🤖 3D Mecha Tower Defense',
    updatesKicker: "WHAT'S NEW // MAJOR CONTENT DROPS",
    updatesTitle: 'Latest Major Updates Across Both Worlds',
    updatesGuideCta: 'Read Guide',
    updatesDetailCta: 'Game Page →',
    guidesKicker: 'PRO STRATEGY ARCHIVE // DEEP BUILD GUIDES',
    guidesTitle: 'Master Every Wave with Our Deep-Dive Build Guides',
    guidePandaBadge: 'Bamboo Guardians · Full Guide',
    guidePandaTitle: 'Best Hero Builds, Evolution Recipes & 3-Mode Boss Playbook',
    guidePandaPills: ['3 Panda Heroes', 'Evolution Recipes', 'Dojo & Fever Tips'],
    guidePandaCta: 'Read Bamboo Guardians Guide',
    guideBeaconBadge: 'Last Beacon · Full Guide',
    guideBeaconTitle: 'Turret Ring Blueprints, 4-Piece Mech Sets & 3-Boss Tactics',
    guideBeaconPills: ['4 Mech Loadouts', 'Star-Core Vault Routes', 'Endless Embers'],
    guideBeaconCta: 'Read Last Beacon Guide',
    trailerKicker: 'GAMEPLAY TRAILERS // SEE THE ACTION FIRST',
    trailerTitle: 'Official Gameplay Reels',
    trailerPandaTitle: 'Bamboo Guardians — Gameplay Trailer',
    trailerPandaDesc: 'Three panda heroes, divine weapon evolutions, and the Wave 10 Blighted Guardian fight',
    trailerBeaconTitle: 'Last Beacon — 3D Action Trailer',
    trailerBeaconDesc: 'Outpost tower blueprints, 360° mech armory, and 44m orbital beam strikes',
    openSpecial: 'View Guides & Tips →',
    perksKicker: 'BUILT FOR PLAYERS',
    perksTitle: 'Why Players Keep Coming Back',
    perks: [
      { icon: '🎁', title: '100% Free, Zero Popups', desc: 'No paywalls, no forced ad breaks — every hero, mech, weapon, and boss is yours to master.' },
      { icon: '⚡', title: 'Play in 3 Seconds', desc: 'Skip giant downloads and updates. Jump straight in on desktop keyboard or mobile landscape.' },
      { icon: '🔥', title: 'Wild Build Synergies', desc: 'Stack 24 relics, awaken divine weapons, trigger 4-piece mech set bonuses, and conquer daily trials.' },
      { icon: '🏆', title: 'Auto-Saved Records & Medals', desc: 'Your best waves, clears, loadouts, and medals stay saved right in your browser.' },
    ],
    faqKicker: 'PLAYER FAQ // QUICK ANSWERS',
    faqTitle: 'Frequently Asked Questions',
    ctaTitle: 'Ready to Jump In? Pick Your Battlefield!',
    ctaDesc: 'Craving fast martial arts mowing? Try Bamboo Guardians. Love building turrets & firing orbital lasers? Deploy to Last Beacon!',
    footerCopy: 'PIDANZZ GAME HALL · game.pidanzz.com · Play Free Anytime',
  },
} as const;

export function GamePortalClient() {
  const [lang, setLang] = useState<Lang>('zh');
  const [realm, setRealm] = useState<Realm>('dual');
  const [genre, setGenre] = useState<GenreFilter>('all');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [shareToast, setShareToast] = useState<{ msg: string; closing: boolean } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const toastHideTimerRef = useRef<number | null>(null);
  const toastClearTimerRef = useRef<number | null>(null);
  const realmRef = useRef<Realm>(realm);
  realmRef.current = realm;

  const t = HUB_COPY[lang];
  const visibleGames =
    genre === 'all' ? GAME_CATALOG : GAME_CATALOG.filter((g) => g.genre === genre);

  useEffect(() => {
    const saved = window.localStorage.getItem('pidanzz-portal-lang');
    if (saved === 'en' || saved === 'zh') setLang(saved);
  }, []);

  const playTone = useCallback(
    (freq: number, dur = 0.085, type: OscillatorType = 'triangle', gainVal = 0.045, force = false) => {
      if (!audioEnabled && !force) return;
      if (typeof window === 'undefined') return;
      if (!audioCtxRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (Ctx) audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') void ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + dur);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    },
    [audioEnabled],
  );

  // Dual-realm interactive background particle canvas (deferred until after first paint & skipped on narrow mobile for instant LCP!)
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cleanupInner: (() => void) | null = null;
    const startTimer = window.setTimeout(() => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let rafId = 0;
      let running = true;
      const particles = Array.from({ length: 32 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00012 - Math.random() * 0.00026,
        size: 2 + Math.random() * 3.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.024,
        kind: i % 2 === 0 ? 'leaf' : 'ember',
        alpha: 0.25 + Math.random() * 0.5,
      }));

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      const draw = () => {
        if (!running) return;
        ctx.clearRect(0, 0, w, h);
        const cur = realmRef.current;
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
          if (p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
          if (p.x < -0.04) p.x = 1.04;
          if (p.x > 1.04) p.x = -0.04;
          const useJade = cur === 'panda' || (cur === 'dual' && p.x < 0.5);
          ctx.save();
          ctx.translate(p.x * w, p.y * h);
          ctx.rotate(p.angle);
          if (useJade && p.kind === 'leaf') {
            ctx.fillStyle = `rgba(134, 239, 172, ${p.alpha * 0.62})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 2, p.size * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (useJade) {
            ctx.fillStyle = `rgba(253, 224, 141, ${p.alpha * 0.68})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.kind === 'ember') {
            ctx.fillStyle = `rgba(251, 146, 60, ${p.alpha * 0.74})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.62, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha * 0.56})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-p.size, 0); ctx.lineTo(p.size, 0);
            ctx.moveTo(0, -p.size); ctx.lineTo(0, p.size);
            ctx.stroke();
          }
          ctx.restore();
        }
        rafId = requestAnimationFrame(draw);
      };

      const start = () => { if (!running) { running = true; rafId = requestAnimationFrame(draw); } };
      const stop = () => { running = false; cancelAnimationFrame(rafId); };
      const onVis = () => (document.hidden ? stop() : start());
      const onCV = (e: Event) => ((e as Event & { skipped?: boolean }).skipped ? stop() : start());
      document.addEventListener('visibilitychange', onVis);
      stage?.addEventListener('contentvisibilityautostatechange', onCV);
      rafId = requestAnimationFrame(draw);

      cleanupInner = () => {
        stop();
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVis);
        stage?.removeEventListener('contentvisibilityautostatechange', onCV);
      };
    }, 650);

    return () => {
      window.clearTimeout(startTimer);
      cleanupInner?.();
    };
  }, []);

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    el.style.transform = `rotateX(${((0.5 - y) * 5).toFixed(2)}deg) rotateY(${((x - 0.5) * 6).toFixed(2)}deg) translateY(-4px)`;
  };

  const switchLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem('pidanzz-portal-lang', next);
    playTone(587.33, 0.08, 'triangle', 0.045);
  };

  useEffect(() => {
    return () => {
      if (toastHideTimerRef.current !== null) window.clearTimeout(toastHideTimerRef.current);
      if (toastClearTimerRef.current !== null) window.clearTimeout(toastClearTimerRef.current);
    };
  }, []);

  const handleShare = useCallback(async () => {
    const shareText = t.shareMsg;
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

    playTone(659.25, 0.09, 'sine', 0.045);
    if (toastHideTimerRef.current !== null) window.clearTimeout(toastHideTimerRef.current);
    if (toastClearTimerRef.current !== null) window.clearTimeout(toastClearTimerRef.current);

    setShareToast({ msg: t.shareToast, closing: false });
    toastHideTimerRef.current = window.setTimeout(() => {
      setShareToast((prev) => (prev ? { ...prev, closing: true } : null));
      toastClearTimerRef.current = window.setTimeout(() => {
        setShareToast(null);
      }, 260);
    }, 2800);
  }, [playTone, t.shareMsg, t.shareToast]);

  return (
    <div className="game-site-root" data-realm={realm} data-lang={lang}>
      <div ref={stageRef} className="realm-stage" aria-hidden="true">
        <canvas ref={canvasRef} className="realm-canvas" />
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
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="主导航">
            <a href="#updates">{t.navUpdates}</a>
            <a href="#trailers">{t.navTrailers}</a>
            <Link href={GAME_URLS.pandaPage}>{t.navPanda}</Link>
            <Link href={GAME_URLS.beaconPage}>{t.navBeacon}</Link>
            <a href="#faq">{t.navFaq}</a>
          </nav>

          <div className="nav-controls">
            <span className="live-pill">
              <i className="live-dot" aria-hidden="true" />
              <span>{t.navLive}</span>
            </span>
            <button
              type="button"
              className="share-btn share-btn-nav"
              onClick={() => void handleShare()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" />
              </svg>
              <span>{t.shareBtn}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-pressed={audioEnabled}
              aria-label="切换氛围微音效"
              onClick={() => {
                const next = !audioEnabled;
                setAudioEnabled(next);
                if (next) {
                  playTone(523.25, 0.11, 'sine', 0.06, true);
                  setTimeout(() => playTone(659.25, 0.13, 'sine', 0.05, true), 80);
                }
              }}
            >
              {audioEnabled ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4V5zM22 9l-6 6M16 9l6 6" />
                </svg>
              )}
            </button>
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === 'zh'} onClick={() => switchLang('zh')}>
                中文
              </button>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => switchLang('en')}>
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO + GAME GENRE SELECTOR */}
        <section id="games" className="hero">
          <div className="hero-intro">
            <p className="hero-kicker">{t.heroKicker}</p>
            <h1 className="hero-title">
              <span className="title-line-1">{t.heroTitle1}</span>
              <span className="title-line-2">{t.heroTitle2}</span>
            </h1>
            <p className="hero-lead">{t.heroLead}</p>
          </div>

          <div className="genre-bar" role="tablist" aria-label="游戏类型筛选">
            {(
              [
                ['all', t.filterAll, 'dual'],
                ['action-roguelite', t.filterAction, 'panda'],
                ['mecha-td', t.filterMecha, 'beacon'],
              ] as const
            ).map(([key, label, targetRealm]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={genre === key}
                className={`genre-pill${genre === key ? ' active' : ''}`}
                onClick={() => {
                  setGenre(key);
                  setRealm(targetRealm);
                  playTone(523.25, 0.07, 'triangle', 0.04);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            className="portal-grid"
            style={visibleGames.length === 1 ? { gridTemplateColumns: 'minmax(0, 760px)', justifyContent: 'center' } : undefined}
          >
            {visibleGames.map((game) => {
              const copy = game[lang];
              const isPanda = game.id === 'panda';
              return (
                <article
                  key={game.id}
                  className={`portal-card ${isPanda ? 'portal-panda' : 'portal-beacon'}`}
                  onMouseEnter={() => {
                    setRealm(game.id);
                    playTone(isPanda ? 440 : 392, 0.07, 'sine', 0.03);
                  }}
                  onMouseLeave={(e) => {
                    setRealm('dual');
                    e.currentTarget.style.transform = '';
                  }}
                  onPointerMove={handleCardMove}
                >
                  <div className="card-spotlight" aria-hidden="true" />
                  <div className="card-media">
                    <img
                      src={game.coverImg}
                      alt={copy.name}
                      className={`card-bg${isPanda ? '' : ' card-bg-beacon'}`}
                      fetchPriority="high"
                      width={1280}
                      height={720}
                    />
                    <div className={`card-media-grad${isPanda ? '' : ' card-media-grad-beacon'}`} />
                    {game.cutoutImg && (
                      <img
                        src={game.cutoutImg}
                        alt={copy.name}
                        className="card-hero-cutout"
                        fetchPriority="high"
                        width={256}
                        height={256}
                      />
                    )}
                    <div className="card-top-badges">
                      <span className={`realm-badge ${isPanda ? 'badge-jade' : 'badge-solar'}`}>
                        {copy.genreLabel}
                      </span>
                      <span className="hot-chip">{copy.hotTag}</span>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="card-heading">
                      {isPanda ? (
                        <span className="card-seal" aria-hidden="true">竹</span>
                      ) : (
                        <span className="card-seal card-seal-solar" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 5l4 2.5v5L12 17l-4-2.5v-5L12 7z" />
                          </svg>
                        </span>
                      )}
                      <div>
                        <h2>{copy.name}</h2>
                        <p className="card-en" style={{ fontFamily: 'var(--font-ui)', letterSpacing: '0.02em', color: isPanda ? '#a7f3d0' : '#fde68a' }}>
                          {copy.sub}
                        </p>
                      </div>
                    </div>

                    <p className="card-desc">{copy.hook}</p>

                    <div className="card-pills">
                      {copy.pills.map((pill) => (
                        <span key={pill}>{pill}</span>
                      ))}
                    </div>

                    <ul className="card-metrics">
                      {copy.metrics.map(([val, label]) => (
                        <li key={label}>
                          <strong>{val}</strong>
                          <span>{label}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="card-actions">
                      <a href={game.playUrl} className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}>
                        <span>{copy.playCta}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </a>
                      <Link href={game.detailUrl} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                        {copy.detailCta}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* WHAT'S NEW — MAJOR UPDATES SHOWCASE */}
        <section id="updates" className="section">
          <div className="section-head">
            <p className="section-kicker">{t.updatesKicker}</p>
            <h2>{t.updatesTitle}</h2>
          </div>

          <div className="updates-grid">
            {LATEST_UPDATES.map((update) => {
              const isPanda = update.game === 'panda';
              const copy = update[lang];
              return (
                <article
                  key={update.id}
                  className={`update-card ${isPanda ? 'update-card-panda' : 'update-card-beacon'}`}
                  onMouseEnter={() => setRealm(update.game)}
                  onMouseLeave={() => setRealm('dual')}
                >
                  <div className="update-card-head">
                    <span className={`update-tag ${isPanda ? 'update-tag-jade' : 'update-tag-solar'}`}>
                      {copy.tag}
                    </span>
                    <div className="update-meta-chips">
                      <span className="version-badge">{update.version}</span>
                      <time className="update-date" dateTime={update.date}>
                        {update.date}
                      </time>
                    </div>
                  </div>

                  <h3>{copy.title}</h3>

                  <ul className="update-highlights">
                    {copy.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="update-actions">
                    <a
                      href={update.playUrl}
                      className={`btn-launch ${isPanda ? 'btn-jade' : 'btn-solar'}`}
                    >
                      <span>{copy.cta}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                    <Link href={update.guideUrl} className="btn-ghost update-guide-btn">
                      {t.updatesGuideCta}
                    </Link>
                    <Link
                      href={update.detailUrl}
                      className={`btn-inline ${isPanda ? 'btn-jade-outline' : 'btn-solar-outline'}`}
                    >
                      {t.updatesDetailCta}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* PRO STRATEGY ARCHIVE QUICK-ENTRY STRIP */}
        <section id="guides-hub" className="section section-compact">
          <div className="section-head">
            <p className="section-kicker">{t.guidesKicker}</p>
            <h2>{t.guidesTitle}</h2>
          </div>

          <div className="guides-strip">
            <Link href={GAME_URLS.pandaGuide} prefetch={false} className="guide-link-card guide-link-panda">
              <div className="guide-link-top">
                <span className="realm-badge badge-jade">{t.guidePandaBadge}</span>
                <span className="guide-link-arrow" aria-hidden="true">→</span>
              </div>
              <h3>{t.guidePandaTitle}</h3>
              <div className="guide-link-pills">
                {t.guidePandaPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
              <span className="guide-link-cta">{t.guidePandaCta} →</span>
            </Link>

            <Link href={GAME_URLS.beaconGuide} prefetch={false} className="guide-link-card guide-link-beacon">
              <div className="guide-link-top">
                <span className="realm-badge badge-solar">{t.guideBeaconBadge}</span>
                <span className="guide-link-arrow" aria-hidden="true">→</span>
              </div>
              <h3>{t.guideBeaconTitle}</h3>
              <div className="guide-link-pills">
                {t.guideBeaconPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
              <span className="guide-link-cta">{t.guideBeaconCta} →</span>
            </Link>
          </div>
        </section>

        {/* PLAYABLE GAMEPLAY TRAILER THEATER */}
        <section id="trailers" className="section">
          <div className="section-head">
            <p className="section-kicker">{t.trailerKicker}</p>
            <h2>{t.trailerTitle}</h2>
          </div>

          <div className="trailer-grid">
            <article className="trailer-card">
              <div className="trailer-video-wrap">
                <LiteVideoPlayer
                  src={VIDEOS.panda.src}
                  poster={VIDEOS.panda.poster}
                  title={t.trailerPandaTitle}
                  badge={lang === 'zh' ? '▶ 点击播放 · 0:12 高清 2D 实机' : '▶ Watch HD 2D Reel (0:12)'}
                />
              </div>
              <div className="trailer-meta">
                <div>
                  <h3>{t.trailerPandaTitle}</h3>
                  <p>{t.trailerPandaDesc}</p>
                </div>
                <Link href={GAME_URLS.pandaPage} prefetch={false} className="btn-inline btn-jade-outline">
                  {t.openSpecial}
                </Link>
              </div>
            </article>

            <article className="trailer-card">
              <div className="trailer-video-wrap">
                <LiteVideoPlayer
                  src={VIDEOS.beacon.src}
                  poster={VIDEOS.beacon.poster}
                  title={t.trailerBeaconTitle}
                  badge={lang === 'zh' ? '▶ 点击播放 · 3D 机甲天基光柱实机' : '▶ Watch 3D Mecha Reel'}
                />
              </div>
              <div className="trailer-meta">
                <div>
                  <h3>{t.trailerBeaconTitle}</h3>
                  <p>{t.trailerBeaconDesc}</p>
                </div>
                <Link href={GAME_URLS.beaconPage} prefetch={false} className="btn-inline btn-solar-outline">
                  {t.openSpecial}
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* PLAYER PERKS & BOTTOM LAUNCH DOCK */}
        <section className="section">
          <div className="section-head">
            <p className="section-kicker">{t.perksKicker}</p>
            <h2>{t.perksTitle}</h2>
          </div>

          <div className="perks-grid">
            {t.perks.map((perk) => (
              <article key={perk.title} className="perk-card">
                <span className="perk-icon" aria-hidden="true">{perk.icon}</span>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE ACCESSIBLE FAQ ACCORDION */}
        <section id="faq" className="section">
          <div className="section-head">
            <p className="section-kicker">{t.faqKicker}</p>
            <h2>{t.faqTitle}</h2>
          </div>

          <div className="faq-list">
            {PORTAL_FAQS.map((item, idx) => (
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

          <div className="bento-card bento-wide bento-cta-card" style={{ marginTop: 32 }}>
            <div>
              <h3>{t.ctaTitle}</h3>
              <p>{t.ctaDesc}</p>
            </div>
            <div className="bento-cta-btns">
              <a href={GAME_URLS.pandaPlay} className="btn-launch btn-jade">
                {lang === 'zh' ? '立即开玩 · 竹林无双' : 'Play Bamboo Guardians'}
              </a>
              <a href={GAME_URLS.beaconPlay} className="btn-launch btn-solar">
                {lang === 'zh' ? '立即开玩 · 最后信标' : 'Play Last Beacon'}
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
                <span>{t.shareBtn}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ PLAY</strong>
            <span>{t.footerCopy}</span>
          </div>
          <div className="footer-links">
            <Link href={GAME_URLS.pandaPage}>{lang === 'zh' ? '竹林无双专题' : 'Bamboo Guardians'}</Link>
            <Link href={GAME_URLS.pandaGuide}>{lang === 'zh' ? '竹林无双深度攻略' : 'Bamboo Guide'}</Link>
            <Link href={GAME_URLS.beaconPage}>{lang === 'zh' ? '最后信标专题' : 'Last Beacon'}</Link>
            <Link href={GAME_URLS.beaconGuide}>{lang === 'zh' ? '最后信标深度攻略' : 'Beacon Guide'}</Link>
            <a href={GAME_URLS.pandaPlay}>{lang === 'zh' ? '直接玩竹林无双' : 'Play Bamboo'}</a>
            <a href={GAME_URLS.beaconPlay}>{lang === 'zh' ? '直接玩最后信标' : 'Play Beacon'}</a>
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
    </div>
  );
}
