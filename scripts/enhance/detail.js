(() => {
  const root = document.querySelector('.game-site-root');
  const stateEl = document.querySelector('[data-detail-state]');
  if (!root || !stateEl) return;

  const state = JSON.parse(stateEl.textContent || '{}');
  const isPanda = state.game === 'panda';
  const units = state.units || [];
  const shots = state.shots || [];
  const langKey = 'pidanzz-portal-lang';
  let lang = 'zh';
  let activeUnitId = units[0]?.id;
  let galleryIdx = 0;
  let toastHideTimer = 0;
  let toastClearTimer = 0;
  let toastEl = null;
  let zhSnap = null;
  let enDict = null;

  const shareTexts = isPanda
    ? {
        zh: '我在《竹林无双》杀疯了！免费免下载网页国风割草肉鸽，神兵觉醒太上头，敢不敢来挑战最高波次？https://game.pidanzz.com/bamboo-guardians/',
        en: 'Slashing through waves in Bamboo Guardians — free browser wuxia roguelite with epic weapon evolutions! Can you beat Wave 10? https://game.pidanzz.com/bamboo-guardians/',
      }
    : {
        zh: '我在《最后信标：地球余烬》轰出 44 米天基恒星光柱！免费 3D 机甲塔防网页版，快来和我比拼无尽最高波次！https://game.pidanzz.com/last-beacon/',
        en: 'Firing 44m orbital star-lances in Last Beacon — free 3D mecha tower defense in the browser! Can you beat my Endless Wave record? https://game.pidanzz.com/last-beacon/',
      };

  const renderUnit = () => {
    const u = units.find((x) => x.id === activeUnitId) || units[0];
    if (!u) return;
    const copy = u[lang];
    const img = root.querySelector('[data-roster-img]');
    if (img) { img.src = u.img; img.alt = copy.name; }
    const role = root.querySelector('[data-roster-role]');
    if (role) role.textContent = copy.role;
    const name = root.querySelector('[data-roster-name]');
    if (name) name.textContent = copy.name;
    const motto = root.querySelector('[data-roster-motto]');
    if (motto) motto.textContent = copy.motto;
    const desc = root.querySelector('[data-roster-desc]');
    if (desc) desc.textContent = copy.desc;
    const evolve = root.querySelector('[data-roster-evolve]');
    if (evolve) evolve.textContent = copy.evolve;
    u.stats.forEach((val, idx) => {
      const bar = root.querySelector(`[data-roster-bar="${idx}"]`);
      if (bar) bar.style.width = `${val}%`;
      const num = root.querySelector(`[data-roster-val="${idx}"]`);
      if (num) num.textContent = String(val);
    });
    const cta = root.querySelector('[data-roster-cta]');
    if (cta) {
      cta.textContent = isPanda
        ? (lang === 'en' ? `Play ${u.labelEn} Now →` : `选「${u.labelZh}」马上开打 →`)
        : (lang === 'en' ? `Pilot ${u.labelEn} →` : `驾驶「${u.labelZh}」出击 →`);
    }
    root.querySelectorAll('[data-unit-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.unitBtn === u.id);
    });
  };

  root.querySelectorAll('[data-unit-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeUnitId = btn.dataset.unitBtn;
      renderUnit();
    });
  });

  // Video facade click-to-play swap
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

  // Share toast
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

  root.querySelectorAll('[data-share-btn]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = shareTexts[lang];
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {}
      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        } catch {}
      }
      showToast(lang === 'en' ? 'Challenge link copied! Send it to a friend to beat your wave!' : '已复制游戏挑战链接，快发给好友一起开爽！');
    });
  });

  // Gallery lightbox dialog
  const dialog = document.querySelector('[data-gallery-dialog]');
  const renderShot = () => {
    const s = shots[galleryIdx] || shots[0];
    if (!dialog || !s) return;
    dialog.querySelector('[data-dialog-tag]').textContent = lang === 'en' ? s.tagEn : s.tagZh;
    dialog.querySelector('[data-dialog-title]').textContent = lang === 'en' ? s.titleEn : s.titleZh;
    const img = dialog.querySelector('[data-dialog-img]');
    img.src = s.img;
    img.alt = lang === 'en' ? s.titleEn : s.titleZh;
    dialog.querySelector('[data-dialog-desc]').textContent = lang === 'en' ? s.descEn : s.descZh;
    dialog.querySelector('[data-dialog-counter]').textContent = `${galleryIdx + 1} / ${shots.length}`;
  };

  const closeDialog = async () => {
    if (!dialog?.open) return;
    const supportsOverlay = Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
      Boolean(window.CSS?.supports?.('transition-behavior', 'allow-discrete'));
    if (!supportsOverlay) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([Promise.allSettled(anims.map((a) => a.finished)), new Promise((r) => setTimeout(r, 320))]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  };

  root.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryIdx = Number(btn.dataset.galleryIdx) || 0;
      renderShot();
      dialog?.showModal();
    });
  });

  if (dialog) {
    dialog.querySelector('[data-dialog-close]')?.addEventListener('click', () => void closeDialog());
    dialog.querySelector('[data-dialog-prev]')?.addEventListener('click', () => {
      galleryIdx = (galleryIdx - 1 + shots.length) % shots.length;
      renderShot();
    });
    dialog.querySelector('[data-dialog-next]')?.addEventListener('click', () => {
      galleryIdx = (galleryIdx + 1) % shots.length;
      renderShot();
    });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); void closeDialog(); });
    dialog.addEventListener('click', (e) => {
      if ('closedBy' in HTMLDialogElement.prototype || e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (!(r.top <= e.clientY && e.clientY <= r.bottom && r.left <= e.clientX && e.clientX <= r.right)) {
        void closeDialog();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') { galleryIdx = (galleryIdx - 1 + shots.length) % shots.length; renderShot(); }
      if (e.key === 'ArrowRight') { galleryIdx = (galleryIdx + 1) % shots.length; renderShot(); }
    });
  }

  // Lazy EN language toggle
  const captureZh = () => {
    if (zhSnap) return;
    zhSnap = {};
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      zhSnap[el.dataset.i18n] = el.textContent;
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
    const prevBtn = dialog?.querySelector('[data-dialog-prev]');
    const nextBtn = dialog?.querySelector('[data-dialog-next]');
    if (prevBtn) prevBtn.textContent = targetLang === 'en' ? '← Prev' : '← 上一张';
    if (nextBtn) nextBtn.textContent = targetLang === 'en' ? 'Next →' : '下一张 →';
    renderUnit();
    if (dialog?.open) renderShot();
    try { localStorage.setItem(langKey, targetLang); } catch {}
  };

  const switchLang = async (next) => {
    if (next === lang) return;
    if (next === 'zh') {
      if (zhSnap) applyDict(zhSnap, 'zh');
      return;
    }
    if (!enDict) {
      const res = await fetch(`/sites/game/i18n-${state.game}-en.json`);
      if (!res.ok) return;
      enDict = await res.json();
    }
    applyDict(enDict, 'en');
  };

  root.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => void switchLang(btn.dataset.langBtn));
  });

  try {
    if (localStorage.getItem(langKey) === 'en') void switchLang('en');
  } catch {}
})();
