(() => {
  const root = document.querySelector('.game-site-root');
  if (!root) return;

  const langKey = 'pidanzz-portal-lang';
  let lang = 'zh';
  let audioEnabled = false;
  let audioCtx = null;
  let toastHideTimer = 0;
  let toastClearTimer = 0;
  let toastEl = null;
  let zhSnap = null;
  let enDict = null;
  let shareMsgZh = '发现一个免费免下载的超爽网页肉鸽游戏厅《竹林无双》&《最后信标》，点开 3 秒直达战场，快来一起开爽！https://game.pidanzz.com/';
  let shareToastZh = '已复制官网链接，快发给好友一起开爽！';

  const playTone = (freq, dur = 0.085, type = 'triangle', gainVal = 0.045, force = false) => {
    if (!audioEnabled && !force) return;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + dur);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  };

  const showToast = (msg) => {
    clearTimeout(toastHideTimer);
    clearTimeout(toastClearTimer);
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'share-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      const dot = document.createElement('span');
      dot.className = 'share-toast-dot';
      dot.setAttribute('aria-hidden', 'true');
      const txt = document.createElement('span');
      toastEl.append(dot, txt);
      root.appendChild(toastEl);
    }
    toastEl.lastChild.textContent = msg;
    toastEl.dataset.state = 'open';
    toastHideTimer = setTimeout(() => {
      if (toastEl) toastEl.dataset.state = 'closing';
      toastClearTimer = setTimeout(() => {
        toastEl?.remove();
        toastEl = null;
      }, 260);
    }, 2800);
  };

  const copyShare = async () => {
    const shareText = lang === 'en' && enDict ? enDict._shareMsg : shareMsgZh;
    const toastMsg = lang === 'en' && enDict ? enDict._shareToast : shareToastZh;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        copied = true;
      }
    } catch {}
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareText;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      } catch {}
    }
    playTone(659.25, 0.09, 'sine', 0.045);
    showToast(toastMsg);
  };

  root.querySelectorAll('[data-share-btn]').forEach((btn) => {
    btn.addEventListener('click', () => void copyShare());
  });

  const audioBtn = root.querySelector('[data-audio-toggle]');
  if (audioBtn) {
    const iconOn = audioBtn.querySelector('[data-audio-icon="on"]');
    const iconOff = audioBtn.querySelector('[data-audio-icon="off"]');
    audioBtn.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      audioBtn.setAttribute('aria-pressed', String(audioEnabled));
      if (iconOn) iconOn.style.display = audioEnabled ? '' : 'none';
      if (iconOff) iconOff.style.display = audioEnabled ? 'none' : '';
      if (audioEnabled) {
        playTone(523.25, 0.11, 'sine', 0.06, true);
        setTimeout(() => playTone(659.25, 0.13, 'sine', 0.05, true), 80);
      }
    });
  }

  // Genre filter tabs
  const grid = root.querySelector('[data-portal-grid]');
  const cards = [...root.querySelectorAll('[data-game-card]')];
  root.querySelectorAll('[data-genre-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.genreTab;
      const targetRealm = tab.dataset.targetRealm || 'dual';
      root.querySelectorAll('[data-genre-tab]').forEach((el) => {
        const active = el === tab;
        el.classList.toggle('active', active);
        el.setAttribute('aria-selected', String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show = key === 'all' || card.dataset.genre === key;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (grid) {
        grid.style.gridTemplateColumns = visible === 1 ? 'minmax(0, 760px)' : '';
        grid.style.justifyContent = visible === 1 ? 'center' : '';
      }
      root.dataset.realm = targetRealm;
      playTone(523.25, 0.07, 'triangle', 0.04);
    });
  });

  // Hover realm glow & mouse spotlight tilt
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('[data-realm-hover]').forEach((el) => {
    const target = el.dataset.realmHover;
    const isCard = el.hasAttribute('data-game-card');
    el.addEventListener('mouseenter', () => {
      root.dataset.realm = target;
      if (isCard) playTone(target === 'panda' ? 440 : 392, 0.07, 'sine', 0.03);
    });
    el.addEventListener('mouseleave', () => {
      root.dataset.realm = 'dual';
      if (isCard) el.style.transform = '';
    });
    if (isCard) {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || reduced) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        el.style.transform = `rotateX(${((0.5 - y) * 5).toFixed(2)}deg) rotateY(${((x - 0.5) * 6).toFixed(2)}deg) translateY(-4px)`;
      });
    }
  });

  // LiteVideoFacade click-to-play swap
  root.querySelectorAll('.lite-video-facade').forEach((btn) => {
    btn.addEventListener('click', () => {
      const video = document.createElement('video');
      video.controls = true;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.poster = btn.dataset.videoPoster || '';
      const src = document.createElement('source');
      src.src = btn.dataset.videoSrc || '';
      src.type = 'video/mp4';
      video.appendChild(src);
      btn.replaceWith(video);
    });
  });

  // Language toggle (lazy-loads EN dictionary only when needed!)
  const captureZh = () => {
    if (zhSnap) return;
    zhSnap = {};
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      zhSnap[el.dataset.i18n] = el.textContent;
    });
    root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      zhSnap['@alt:' + el.dataset.i18nAlt] = el.getAttribute('alt') || '';
    });
  };

  const applyDict = (dict, targetLang) => {
    captureZh();
    lang = targetLang;
    root.dataset.lang = targetLang;
    root.querySelectorAll('[data-lang-btn]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.langBtn === targetLang));
    });
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (typeof val === 'string') el.textContent = val;
    });
    root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const val = dict['@alt:' + el.dataset.i18nAlt] ?? dict[el.dataset.i18nAlt];
      if (typeof val === 'string') el.setAttribute('alt', val);
    });
    try { localStorage.setItem(langKey, targetLang); } catch {}
  };

  const switchLang = async (next) => {
    if (next === lang) return;
    if (next === 'zh') {
      if (zhSnap) applyDict(zhSnap, 'zh');
      playTone(587.33, 0.08, 'triangle', 0.045);
      return;
    }
    if (!enDict) {
      const res = await fetch('/sites/game/i18n-portal-en.json');
      if (!res.ok) return;
      enDict = await res.json();
    }
    applyDict(enDict, 'en');
    playTone(587.33, 0.08, 'triangle', 0.045);
  };

  root.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => void switchLang(btn.dataset.langBtn));
  });

  try {
    if (localStorage.getItem(langKey) === 'en') void switchLang('en');
  } catch {}

  // Deferred ambient particle canvas (desktop only, respects reduced motion)
  const canvas = root.querySelector('.realm-canvas');
  const stage = root.querySelector('.realm-stage');
  if (canvas && window.innerWidth >= 768 && !reduced) {
    setTimeout(() => {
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
        const cur = root.dataset.realm || 'dual';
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
      document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
      stage?.addEventListener('contentvisibilityautostatechange', (e) => (e.skipped ? stop() : start()));
      rafId = requestAnimationFrame(draw);
    }, 650);
  }
})();
