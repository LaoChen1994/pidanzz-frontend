'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BEACON_UNITS,
  COPY,
  GALLERY_SHOTS,
  GAME_URLS,
  PANDA_UNITS,
  type BeaconUnitId,
  type Lang,
  type PandaUnitId,
  type Realm,
} from './game-data';

export function GamePortalClient() {
  const [lang, setLang] = useState<Lang>('zh');
  const [realm, setRealm] = useState<Realm>('dual');
  const [showcaseTab, setShowcaseTab] = useState<'panda' | 'beacon'>('panda');
  const [activePandaId, setActivePandaId] = useState<PandaUnitId>('shanlan');
  const [activeBeaconId, setActiveBeaconId] = useState<BeaconUnitId>('solaris');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const realmRef = useRef<Realm>(realm);
  realmRef.current = realm;

  const t = COPY[lang];
  const pandaUnit = PANDA_UNITS.find((u) => u.id === activePandaId) ?? PANDA_UNITS[0];
  const beaconUnit = BEACON_UNITS.find((u) => u.id === activeBeaconId) ?? BEACON_UNITS[0];
  const activeShot = GALLERY_SHOTS[galleryIdx] ?? GALLERY_SHOTS[0];

  // Hydrate persisted language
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

  // Dual-realm interactive particle canvas (pauses via content-visibility & tab visibility)
  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    let running = true;

    const particles = Array.from({ length: 54 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00028,
      size: 2 + Math.random() * 4.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      kind: i % 2 === 0 ? 'leaf' : 'ember',
      alpha: 0.25 + Math.random() * 0.55,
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

    const drawFrame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const curRealm = realmRef.current;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y < -0.04) {
          p.y = 1.04;
          p.x = Math.random();
        }
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;

        const px = p.x * w;
        const py = p.y * h;
        const useJade = curRealm === 'panda' || (curRealm === 'dual' && p.x < 0.5);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.angle);
        if (useJade && p.kind === 'leaf') {
          ctx.fillStyle = `rgba(134, 239, 172, ${p.alpha * 0.65})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2.1, p.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (useJade) {
          ctx.fillStyle = `rgba(253, 224, 141, ${p.alpha * 0.7})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ember') {
          ctx.fillStyle = `rgba(251, 146, 60, ${p.alpha * 0.78})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha * 0.6})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.moveTo(0, -p.size);
          ctx.lineTo(0, p.size);
          ctx.stroke();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    const start = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(drawFrame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onContentVisibility = (e: Event) => {
      if ((e as Event & { skipped?: boolean }).skipped) stop();
      else start();
    };

    document.addEventListener('visibilitychange', onVisibility);
    stage?.addEventListener('contentvisibilityautostatechange', onContentVisibility);
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      stage?.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
    };
  }, []);

  // Cinema dialog close helper with Safari/Firefox exit transition fallback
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

  const openGallery = (shotId: string) => {
    const idx = GALLERY_SHOTS.findIndex((s) => s.id === shotId);
    setGalleryIdx(idx >= 0 ? idx : 0);
    playTone(783.99, 0.09, 'sine', 0.04);
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly();
    };
    const onBackdropClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) void closeDialogSmoothly();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') setGalleryIdx((i) => (i - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length);
      if (e.key === 'ArrowRight') setGalleryIdx((i) => (i + 1) % GALLERY_SHOTS.length);
    };
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('click', onBackdropClick);
    window.addEventListener('keydown', onKey);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('click', onBackdropClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [closeDialogSmoothly]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    el.style.transform = `rotateX(${((0.5 - y) * 5.5).toFixed(2)}deg) rotateY(${((x - 0.5) * 6.5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    setRealm('dual');
    e.currentTarget.style.transform = '';
  };

  const switchLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem('pidanzz-portal-lang', next);
    playTone(587.33, 0.08, 'triangle', 0.045);
  };

  return (
    <div className="game-site-root" data-realm={realm} data-lang={lang}>
      {/* Live Dual-Realm Atmospheric Canvas */}
      <div ref={stageRef} className="realm-stage" aria-hidden="true">
        <canvas ref={canvasRef} className="realm-canvas" />
        <div className="realm-glow realm-glow-jade" />
        <div className="realm-glow realm-glow-solar" />
        <div className="realm-grid" />
        <div className="realm-vignette" />
      </div>

      {/* Floating Navigation */}
      <header className="site-nav">
        <div className="nav-inner">
          <a href="#top" className="brand" aria-label="皮蛋工坊首页">
            <span className="brand-emblem" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" />
                <circle cx="20" cy="20" r="5.5" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>PIDANZZ</strong>
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="主导航">
            <a href="#flagships">{t.navFlagships}</a>
            <a href="#showcase">{t.navShowcase}</a>
            <a href="#craft">{t.navCraft}</a>
          </nav>

          <div className="nav-controls">
            <span className="live-pill">
              <i className="live-dot" aria-hidden="true" />
              <span>{t.navLive}</span>
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-pressed={audioEnabled}
              aria-label="切换氛围音效"
              onClick={() => {
                const next = !audioEnabled;
                setAudioEnabled(next);
                if (next) {
                  playTone(523.25, 0.12, 'sine', 0.06, true);
                  setTimeout(() => playTone(659.25, 0.14, 'sine', 0.05, true), 80);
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
        {/* HERO: DUAL-REALM CINEMATIC LAUNCHPAD */}
        <section id="flagships" className="hero">
          <div className="hero-intro">
            <p className="hero-kicker">{t.heroKicker}</p>
            <h1 className="hero-title">
              <span className="title-line-1">{t.heroTitle1}</span>
              <span className="title-line-2">{t.heroTitle2}</span>
            </h1>
            <p className="hero-lead">{t.heroLead}</p>
          </div>

          <div className="portal-grid">
            {/* FLAGSHIP 1: BAMBOO GUARDIANS */}
            <article
              className="portal-card portal-panda"
              onMouseEnter={() => {
                setRealm('panda');
                playTone(440, 0.07, 'sine', 0.03);
              }}
              onMouseLeave={handleCardLeave}
              onPointerMove={handleCardPointerMove}
            >
              <div className="card-spotlight" aria-hidden="true" />
              <div className="card-media">
                <img
                  src="/sites/game/panda-bg.webp"
                  alt="竹林无双灵竹谷水墨竹林场景"
                  className="card-bg"
                  fetchPriority="high"
                  width={1280}
                  height={720}
                />
                <div className="card-media-grad" />
                <img
                  src="/sites/game/panda-shanlan.webp"
                  alt="熊猫侠客山岚手持青竹杖"
                  className="card-hero-cutout"
                  fetchPriority="high"
                  width={256}
                  height={256}
                />
                <div className="card-top-badges">
                  <span className="realm-badge badge-jade">{t.pandaBadge}</span>
                  <span className="version-chip">v0.2.4 · Phaser 4</span>
                </div>
              </div>

              <div className="card-body">
                <div className="card-heading">
                  <span className="card-seal" aria-hidden="true">
                    竹
                  </span>
                  <div>
                    <h2>{t.pandaName}</h2>
                    <p className="card-en">BAMBOO GUARDIANS // SPIRIT GROVE TRIALS</p>
                  </div>
                </div>
                <p className="card-desc">{t.pandaDesc}</p>
                <ul className="card-metrics">
                  <li><strong>3</strong><span>{t.pandaM1}</span></li>
                  <li><strong>24</strong><span>{t.pandaM2}</span></li>
                  <li><strong>10</strong><span>{t.pandaM3}</span></li>
                  <li><strong>78/78</strong><span>{t.pandaM4}</span></li>
                </ul>
                <div className="card-actions">
                  <a href={GAME_URLS.panda} className="btn-launch btn-jade">
                    <span>{t.pandaPlay}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <button type="button" className="btn-ghost" onClick={() => openGallery('panda-0')}>
                    {t.btnGallery}
                  </button>
                </div>
              </div>
            </article>

            {/* FLAGSHIP 2: LAST BEACON */}
            <article
              className="portal-card portal-beacon"
              onMouseEnter={() => {
                setRealm('beacon');
                playTone(392, 0.07, 'sine', 0.03);
              }}
              onMouseLeave={handleCardLeave}
              onPointerMove={handleCardPointerMove}
            >
              <div className="card-spotlight" aria-hidden="true" />
              <div className="card-media">
                <img
                  src="/sites/game/beacon-shot-cinema.webp"
                  alt="最后信标地球余烬 3D 方舟信标、戴森光环与天基光柱"
                  className="card-bg card-bg-beacon"
                  fetchPriority="high"
                  width={1200}
                  height={750}
                />
                <div className="card-media-grad card-media-grad-beacon" />
                <div className="card-top-badges">
                  <span className="realm-badge badge-solar">{t.beaconBadge}</span>
                  <span className="version-chip">V11.0 · Three.js PBR</span>
                </div>
              </div>

              <div className="card-body">
                <div className="card-heading">
                  <span className="card-seal card-seal-solar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 5l4 2.5v5L12 17l-4-2.5v-5L12 7z" />
                    </svg>
                  </span>
                  <div>
                    <h2>{t.beaconName}</h2>
                    <p className="card-en">LAST BEACON // ASHES OF TERRA</p>
                  </div>
                </div>
                <p className="card-desc">{t.beaconDesc}</p>
                <ul className="card-metrics">
                  <li><strong>4</strong><span>{t.beaconM1}</span></li>
                  <li><strong>20</strong><span>{t.beaconM2}</span></li>
                  <li><strong>8</strong><span>{t.beaconM3}</span></li>
                  <li><strong>108/108</strong><span>{t.beaconM4}</span></li>
                </ul>
                <div className="card-actions">
                  <a href={GAME_URLS.beacon} className="btn-launch btn-solar">
                    <span>{t.beaconPlay}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <button type="button" className="btn-ghost" onClick={() => openGallery('beacon-0')}>
                    {t.btnGallery}
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span>{t.scrollCue}</span>
            <i className="scroll-line" />
          </div>
        </section>

        {/* INTERACTIVE DUAL-UNIVERSE SHOWCASE */}
        <section id="showcase" className="section">
          <div className="section-head">
            <p className="section-kicker">{t.showcaseKicker}</p>
            <h2>{t.showcaseTitle}</h2>
            <div className="realm-tabs" role="tablist" aria-label="游戏宇宙切换">
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'panda'}
                className="tab-panda"
                onClick={() => {
                  setShowcaseTab('panda');
                  setRealm('panda');
                  playTone(523.25, 0.09, 'triangle', 0.045);
                }}
              >
                <span className="tab-dot" />
                <span>{t.tabPanda}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'beacon'}
                className="tab-beacon"
                onClick={() => {
                  setShowcaseTab('beacon');
                  setRealm('beacon');
                  playTone(466.16, 0.09, 'triangle', 0.045);
                }}
              >
                <span className="tab-dot" />
                <span>{t.tabBeacon}</span>
              </button>
            </div>
          </div>

          {showcaseTab === 'panda' ? (
            <div role="tabpanel">
              <div className="roster-stage roster-panda">
                <div className="roster-visual">
                  <div className="calligraphy-ring" aria-hidden="true" />
                  <img src={pandaUnit.img} alt={pandaUnit[lang].name} loading="lazy" width={256} height={256} />
                  <span className="roster-role-pill">{pandaUnit[lang].role}</span>
                </div>
                <div className="roster-info">
                  <div className="roster-selector" role="group" aria-label="选择熊猫侠客">
                    {PANDA_UNITS.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        className={`unit-btn${u.id === activePandaId ? ' active' : ''}`}
                        onClick={() => {
                          setActivePandaId(u.id);
                          playTone(659.25, 0.08, 'sine', 0.04);
                        }}
                      >
                        <strong>{u.labelZh}</strong>
                        <small>{lang === 'en' ? u.shortEn : u.shortZh}</small>
                      </button>
                    ))}
                  </div>
                  <h3>{pandaUnit[lang].name}</h3>
                  <p className="roster-motto">{pandaUnit[lang].motto}</p>
                  <p className="roster-desc">{pandaUnit[lang].desc}</p>
                  <div className="stat-meters">
                    {[
                      [t.statSurvive, pandaUnit.stats[0]],
                      [t.statDamage, pandaUnit.stats[1]],
                      [t.statMobility, pandaUnit.stats[2]],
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
                      <small>{t.evolveLabel}</small>
                      <strong>{pandaUnit[lang].evolve}</strong>
                    </div>
                    <a href={GAME_URLS.panda} className="btn-inline btn-jade-outline">
                      {t.enterPanda}
                    </a>
                  </div>
                </div>
              </div>

              <div className="gallery-grid">
                {GALLERY_SHOTS.filter((s) => s.game === 'panda').map((shot) => (
                  <button key={shot.id} type="button" className="shot-card" onClick={() => openGallery(shot.id)}>
                    <img src={shot.img} alt={lang === 'en' ? shot.titleEn : shot.titleZh} loading="lazy" width={shot.width} height={shot.height} />
                    <span className="shot-cap">
                      <strong>{lang === 'en' ? shot.titleEn : shot.titleZh}</strong>
                      <small>{lang === 'en' ? shot.descEn : shot.descZh}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div role="tabpanel">
              <div className="roster-stage roster-beacon">
                <div className="roster-visual roster-visual-beacon">
                  <div className="orbital-ring" aria-hidden="true" />
                  <img src={beaconUnit.img} alt={beaconUnit[lang].name} loading="lazy" width={1200} height={750} />
                  <span className="roster-role-pill pill-solar">{beaconUnit[lang].role}</span>
                </div>
                <div className="roster-info">
                  <div className="roster-selector" role="group" aria-label="选择出战机甲">
                    {BEACON_UNITS.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        className={`unit-btn${u.id === activeBeaconId ? ' active' : ''}`}
                        onClick={() => {
                          setActiveBeaconId(u.id);
                          playTone(349.23, 0.08, 'sawtooth', 0.028);
                        }}
                      >
                        <strong>{u.labelZh}</strong>
                        <small>{u.code}</small>
                      </button>
                    ))}
                  </div>
                  <h3>{beaconUnit[lang].name}</h3>
                  <p className="roster-motto">{beaconUnit[lang].motto}</p>
                  <p className="roster-desc">{beaconUnit[lang].desc}</p>
                  <div className="stat-meters stat-meters-solar">
                    {[
                      [t.statArmor, beaconUnit.stats[0]],
                      [t.statFirepower, beaconUnit.stats[1]],
                      [t.statGrid, beaconUnit.stats[2]],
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
                      <small>{t.kitLabel}</small>
                      <strong>{beaconUnit[lang].kit}</strong>
                    </div>
                    <a href={GAME_URLS.beacon} className="btn-inline btn-solar-outline">
                      {t.enterBeacon}
                    </a>
                  </div>
                </div>
              </div>

              <div className="gallery-grid">
                {GALLERY_SHOTS.filter((s) => s.game === 'beacon').map((shot) => (
                  <button key={shot.id} type="button" className="shot-card" onClick={() => openGallery(shot.id)}>
                    <img src={shot.img} alt={lang === 'en' ? shot.titleEn : shot.titleZh} loading="lazy" width={shot.width} height={shot.height} />
                    <span className="shot-cap">
                      <strong>{lang === 'en' ? shot.titleEn : shot.titleZh}</strong>
                      <small>{lang === 'en' ? shot.descEn : shot.descZh}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ENGINEERING & CRAFT BENTO */}
        <section id="craft" className="section">
          <div className="section-head">
            <p className="section-kicker">{t.craftKicker}</p>
            <h2>{t.craftTitle}</h2>
          </div>

          <div className="bento-grid">
            <article className="bento-card bento-wide">
              <span className="bento-num">01</span>
              <h3>{t.c1Title}</h3>
              <p>{t.c1Desc}</p>
              <div className="tech-pills">
                <span>Next.js App Router</span>
                <span>Phaser 4.2</span>
                <span>Three.js PBR</span>
                <span>Cloudflare Workers</span>
              </div>
            </article>

            <article className="bento-card">
              <span className="bento-num">02</span>
              <h3>{t.c2Title}</h3>
              <p>{t.c2Desc}</p>
            </article>

            <article className="bento-card">
              <span className="bento-num">03</span>
              <h3>{t.c3Title}</h3>
              <p>{t.c3Desc}</p>
            </article>

            <article className="bento-card bento-wide">
              <span className="bento-num">04</span>
              <h3>{t.cAudioTitle}</h3>
              <p>{t.cAudioDesc}</p>
              <div className="tech-pills">
                <span>Zero-Asset SFX</span>
                <span>Local Records</span>
                <span>60FPS Target</span>
                <span>Reduced Motion</span>
              </div>
            </article>

            <article className="bento-card bento-wide bento-cta-card">
              <div>
                <span className="bento-num">05</span>
                <h3>{t.c4Title}</h3>
                <p>{t.c4Desc}</p>
              </div>
              <div className="bento-cta-btns">
                <a href={GAME_URLS.panda} className="btn-launch btn-jade">{t.pandaPlayShort}</a>
                <a href={GAME_URLS.beacon} className="btn-launch btn-solar">{t.beaconPlayShort}</a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>PIDANZZ ARCADE</strong>
            <span>{t.footerCopy}</span>
          </div>
          <div className="footer-links">
            <a href={GAME_URLS.panda}>{t.pandaName}</a>
            <a href={GAME_URLS.beacon}>{t.beaconName}</a>
            <a href="https://github.com/LaoChen1994/pidanzz-frontend" target="_blank" rel="noopener noreferrer">
              GitHub · Frontend
            </a>
            <a href="https://github.com/LaoChen1994/kongfu-panda" target="_blank" rel="noopener noreferrer">
              GitHub · Panda
            </a>
            <a href="https://github.com/LaoChen1994/i-upgrade" target="_blank" rel="noopener noreferrer">
              GitHub · Beacon
            </a>
          </div>
        </div>
      </footer>

      {/* Native Top-Layer Cinema Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        className="cinema-dialog"
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-shell">
          <header className="dialog-head">
            <div>
              <span className="dialog-tag">{lang === 'en' ? activeShot.tagEn : activeShot.tagZh}</span>
              <h3 id="lightbox-title">{lang === 'en' ? activeShot.titleEn : activeShot.titleZh}</h3>
            </div>
            <button
              type="button"
              className="dialog-close"
              aria-label="关闭画廊"
              onClick={() => void closeDialogSmoothly()}
            >
              ✕
            </button>
          </header>
          <figure className="dialog-figure">
            <img src={activeShot.img} alt={lang === 'en' ? activeShot.titleEn : activeShot.titleZh} />
            <figcaption>{lang === 'en' ? activeShot.descEn : activeShot.descZh}</figcaption>
          </figure>
          <footer className="dialog-foot">
            <button
              type="button"
              className="dialog-nav"
              onClick={() => {
                setGalleryIdx((i) => (i - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length);
                playTone(523.25, 0.06, 'sine', 0.03);
              }}
            >
              ← {t.prevShot}
            </button>
            <span className="dialog-counter">
              {galleryIdx + 1} / {GALLERY_SHOTS.length}
            </span>
            <a
              href={activeShot.href}
              className={activeShot.game === 'panda' ? 'btn-inline btn-jade-outline' : 'btn-inline btn-solar-outline'}
            >
              {t.playThis}
            </a>
            <button
              type="button"
              className="dialog-nav"
              onClick={() => {
                setGalleryIdx((i) => (i + 1) % GALLERY_SHOTS.length);
                playTone(587.33, 0.06, 'sine', 0.03);
              }}
            >
              {t.nextShot} →
            </button>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
