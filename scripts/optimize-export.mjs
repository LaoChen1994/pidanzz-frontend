import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'out');
const ESBUILD = join(ROOT, 'node_modules', '.bin', 'esbuild');

// 1. Build minified enhancer scripts via local esbuild
function minifyJs(relPath) {
  return execFileSync(
    ESBUILD,
    [join(ROOT, relPath), '--minify', '--target=es2020'],
    { encoding: 'utf8' },
  ).trim();
}

const portalJs = minifyJs('scripts/enhance/portal.js');
const detailJs = minifyJs('scripts/enhance/detail.js');

// 2. Generate lazy-loaded EN i18n JSON dictionaries from game-data.ts (single source of truth!)
const tmpDataMjs = join(ROOT, '.next', 'cache', 'game-data.mjs');
mkdirSync(join(ROOT, '.next', 'cache'), { recursive: true });
execFileSync(ESBUILD, [
  join(ROOT, 'app', 'sites', 'game', 'components', 'game-data.ts'),
  '--bundle',
  '--format=esm',
  '--platform=node',
  `--outfile=${tmpDataMjs}`,
]);
const data = await import(`file://${tmpDataMjs}?t=${Date.now()}`);

function buildPortalEnDict() {
  const dict = {
    _shareMsg:
      'Found a free zero-download browser game hall — Shadow Realm 3D ARPG, Bamboo Guardians & Last Beacon! Play in 3 seconds: https://game.pidanzz.com/',
    _shareToast: 'Portal link copied! Share it with friends to play together!',
    brandSub: 'PIDANZZ PLAY · FREE BROWSER ARCADE',
    navUpdates: "What's New",
    navTrailers: 'Trailers',
    navShadow: 'Shadow Realm',
    navPanda: 'Bamboo Guardians',
    navBeacon: 'Last Beacon',
    navFaq: 'FAQ',
    navLive: 'Free · Instant Play · No Ads',
    shareBtn: 'Share',
    heroKicker: 'PIDANZZ GAME HALL // 3D ARPG · ACTION ROGUELITE · MECHA TD',
    heroTitle1: 'CLICK. SLASH. REPEAT.',
    heroTitle2: 'Zero-Download Browser Games Built for Pure Fun',
    heroLead:
      'Explore a photoreal 3D dark-fantasy open world with cloud saves & alchemy, slash corrupted hordes in a bamboo valley, or fire 44m orbital star-lances in 3D!',
    filterAll: '🔥 All Games (3)',
    filterArpg: '⚔️ Open-World ARPG',
    filterAction: '🎋 Wuxia Horde Slasher',
    filterMecha: '🤖 3D Mecha Tower Defense',
    updatesKicker: "WHAT'S NEW // MAJOR CONTENT DROPS",
    updatesTitle: 'Latest Launches & Major Updates Across All 3 Worlds',
    updatesGuideCta: 'Read Guide',
    updatesDetailCta: 'Game Page →',
    guidesKicker: 'PRO STRATEGY ARCHIVE // DEEP BUILD GUIDES',
    guidesTitle: 'Master Every Wave with Our Deep-Dive Build Guides',
    guidePandaBadge: 'Bamboo Guardians · Full Guide',
    guidePandaTitle: 'Best Hero Builds, Evolution Recipes & 3-Mode Boss Playbook',
    'guidePandaPills.0': '3 Panda Heroes',
    'guidePandaPills.1': 'Evolution Recipes',
    'guidePandaPills.2': 'Dojo & Fever Tips',
    guidePandaCta: 'Read Bamboo Guardians Guide →',
    guideBeaconBadge: 'Last Beacon · Full Guide',
    guideBeaconTitle: 'Turret Ring Blueprints, 4-Piece Mech Sets & 3-Boss Tactics',
    'guideBeaconPills.0': '4 Mech Loadouts',
    'guideBeaconPills.1': 'Star-Core Vault Routes',
    'guideBeaconPills.2': 'Endless Embers',
    guideBeaconCta: 'Read Last Beacon Guide →',
    trailerKicker: 'GAMEPLAY TRAILERS // SEE THE ACTION FIRST',
    trailerTitle: 'Official Gameplay Reels',
    trailerPandaTitle: 'Bamboo Guardians — Gameplay Trailer',
    trailerPandaDesc: 'Three panda heroes, divine weapon evolutions, and the Wave 10 Blighted Guardian fight',
    trailerBeaconTitle: 'Last Beacon — 3D Action Trailer',
    trailerBeaconDesc: 'Outpost tower blueprints, 360° mech armory, and 44m orbital beam strikes',
    trailerPandaBadge: '▶ Watch HD 2D Reel (0:12)',
    trailerBeaconBadge: '▶ Watch 3D Mecha Reel',
    openSpecial: 'View Guides & Tips →',
    perksKicker: 'BUILT FOR PLAYERS',
    perksTitle: 'Why Players Keep Coming Back',
    'perks.0.title': '100% Free, Zero Popups',
    'perks.0.desc': 'No paywalls, no forced ad breaks — every hero, mech, weapon, and boss is yours to master.',
    'perks.1.title': 'Play in 3 Seconds',
    'perks.1.desc': 'Skip giant downloads and updates. Jump straight in on desktop keyboard or mobile landscape.',
    'perks.2.title': 'Wild Build Synergies',
    'perks.2.desc': 'Stack 24 relics, awaken divine weapons, trigger 4-piece mech set bonuses, and conquer daily trials.',
    'perks.3.title': 'Auto-Saved Records & Medals',
    'perks.3.desc': 'Your best waves, clears, loadouts, and medals stay saved right in your browser.',
    faqKicker: 'PLAYER FAQ // QUICK ANSWERS',
    faqTitle: 'Frequently Asked Questions',
    ctaTitle: 'Ready to Jump In? Pick Your Battlefield!',
    ctaDesc: 'Want open-world Diablo looting & alchemy? Play Shadow Realm! Fast slashing? Bamboo Guardians. 3D mecha defense? Last Beacon!',
    ctaPlayShadow: 'Play Shadow Realm',
    ctaPlayPanda: 'Play Bamboo Guardians',
    ctaPlayBeacon: 'Play Last Beacon',
    footerCopy: 'PIDANZZ GAME HALL · game.pidanzz.com · Play Free Anytime',
    footerShadowPage: 'Shadow Realm',
    footerShadowPlay: 'Play Shadow Realm',
    footerPandaPage: 'Bamboo Guardians',
    footerPandaGuide: 'Bamboo Guide',
    footerBeaconPage: 'Last Beacon',
    footerBeaconGuide: 'Beacon Guide',
    footerPandaPlay: 'Play Bamboo',
    footerBeaconPlay: 'Play Beacon',
  };

  for (const game of data.GAME_CATALOG) {
    const p = `catalog.${game.id}`;
    dict[`${p}.genreLabel`] = game.en.genreLabel;
    dict[`${p}.hotTag`] = game.en.hotTag;
    dict[`${p}.name`] = game.en.name;
    dict[`${p}.sub`] = game.en.sub;
    dict[`${p}.hook`] = game.en.hook;
    dict[`${p}.playCta`] = game.en.playCta;
    dict[`${p}.detailCta`] = game.en.detailCta;
    game.en.pills.forEach((v, i) => (dict[`${p}.pills.${i}`] = v));
    game.en.metrics.forEach(([v, l], i) => {
      dict[`${p}.metrics.${i}.0`] = v;
      dict[`${p}.metrics.${i}.1`] = l;
    });
  }
  for (const u of data.LATEST_UPDATES) {
    const p = `updates.${u.id}`;
    dict[`${p}.tag`] = u.en.tag;
    dict[`${p}.title`] = u.en.title;
    dict[`${p}.cta`] = u.en.cta;
    u.en.highlights.forEach((v, i) => (dict[`${p}.highlights.${i}`] = v));
  }
  data.PORTAL_FAQS.forEach((f, i) => {
    dict[`faqs.${i}.q`] = f.qEn;
    dict[`faqs.${i}.a`] = f.aEn;
  });
  return dict;
}

function buildDetailEnDict(game) {
  const isPanda = game === 'panda';
  const units = isPanda ? data.PANDA_UNITS : data.BEACON_UNITS;
  const tutorials = isPanda ? data.PANDA_TUTORIAL_STEPS : data.BEACON_TUTORIAL_STEPS;
  const guides = isPanda ? data.PANDA_BUILD_GUIDES : data.BEACON_BUILD_GUIDES;
  const faqs = isPanda ? data.PANDA_FAQS : data.BEACON_FAQS;
  const shots = data.ALL_GALLERY_SHOTS.filter((s) => s.game === game);

  const dict = {
    backHome: '← All Games',
    navRoster: isPanda ? 'Heroes' : 'Mechs',
    navTutorial: 'Tutorial',
    navGuides: 'Build Guides',
    navGallery: 'Gallery',
    navFaq: 'FAQ',
    navPlay: isPanda ? 'Play Now' : 'Deploy Now',
    heroBadge: isPanda ? 'Wuxia Action Roguelite' : '3D Mecha Tower Defense',
    heroHot: '🎁 Free · Instant Play',
    heroTitle: isPanda ? 'Bamboo Guardians' : 'Last Beacon: Ashes of Terra',
    heroTagline: isPanda
      ? 'Sweep the Horde · Awaken Divine Martial Weapons!'
      : 'Build by Day · Shred Swarms by Night · Fire Orbital Beams!',
    heroLead: isPanda
      ? 'Choose Shanlan, Qingtuan, or Shimo and tear through 10 waves of corrupted beasts. Master invincible dashes, stack 24 relics, and awaken legendary weapons to conquer the Blighted Guardian.'
      : 'Harvest resources and raid Star Vaults by day, snap-build 8 defense turrets, pilot 4 armored mechs with 4-piece set synergies, and unleash 44m orbital beams on colossal bosses!',
    heroPlayCta: isPanda ? 'Play Bamboo Guardians Free' : 'Deploy to Outpost Dawn Free',
    heroGuideCta: 'Read Full Build Guide →',
    shareChallenge: 'Share Challenge',
    videoBadge: isPanda ? '▶ Watch Gameplay Reel' : '▶ Watch 3D Action Reel',
    rosterTitle: isPanda ? 'Three Heroes, Three Distinct Playstyles' : 'Four Armored Mechs & Signature Ultimates',
    'statLabels.0': isPanda ? 'HP' : 'ARM',
    'statLabels.1': isPanda ? 'ATK' : 'DPS',
    'statLabels.2': isPanda ? 'SPD' : 'GRID',
    evolveLabel: isPanda ? 'Divine Evolution' : 'Skills & Superweapon',
    tutorialTitle: isPanda ? 'Learn the Basics in 30 Seconds' : 'Master Your Outpost in 60 Seconds',
    controlsTitle: '🎮 Essential Controls',
    guidesTitle: isPanda ? 'Top 3 Overpowered Builds to Clear Wave 10' : 'Top 3 Endgame Set Builds & Boss Tactics',
    bossTipsTitle: isPanda
      ? '☠️ Wave 10 Boss: Blighted Guardian Survival Tips'
      : '☠️ Colossal Boss Tactics & Daily Trial Tips',
    guideBannerBadge: 'Deep-Dive Strategy Guide',
    guideBannerTitle: isPanda
      ? 'Read Full Bamboo Guardians Build Guide: Relic Tier List, 3 Modes & Dojo Upgrades'
      : 'Read Full Last Beacon Defense Guide: Turret Blueprints, Vaults & Boss Tactics',
    galleryTitle: 'Click Any Capture for Full-Screen View',
    faqTitle: 'Frequently Asked Questions',
    bottomCtaTitle: isPanda ? 'Ready to Sweep the Grove?' : 'Outpost Dawn Awaits, Commander!',
    bottomCtaDesc: '100% free in your browser — jump straight in and chase your new record!',
    bottomPlayCta: isPanda ? 'Play Bamboo Guardians →' : 'Deploy to Last Beacon →',
    crossPromo: isPanda ? 'Explore Last Beacon' : 'Explore Bamboo Guardians',
    footerCopy: 'PIDANZZ GAME HALL · game.pidanzz.com',
    footerHome: 'Game Hall',
    footerGuide: 'Full Build Guide',
    footerPanda: 'Bamboo Guardians',
    footerBeacon: 'Last Beacon',
    dialogPlay: 'Play Now →',
  };

  if (isPanda) {
    Object.assign(dict, {
      'controls.0': 'Move',
      'controls.1': 'Invincible Dash',
      'controls.2': 'Quick Pick / Buy',
      'controls.3': 'Next Wave',
      'controls.4': 'Pause',
      'bossTips.0.title': 'Phase 1: Rooted Defense',
      'bossTips.0.desc': 'Sidestep red root telegraphs perpendicular to the line; keep steady DPS without greed.',
      'bossTips.1.title': 'Phase 2: Spreading Blight',
      'bossTips.1.desc': 'Save Spacebar dash to phase straight through expanding shockwaves and clear adds fast.',
      'bossTips.2.title': 'Pre-Boss Must-Buy Relics',
      'bossTips.2.desc': 'Grab Tumbler Charm (cheat death once) or Bamboo Dew Pill before Wave 10 for massive safety.',
    });
  } else {
    Object.assign(dict, {
      'controls.0': 'Move',
      'controls.1': 'Dash',
      'controls.2': 'Build Turrets',
      'controls.3': '1-Click Blueprint',
      'controls.4': 'Skills & Star-Lance',
      'controls.5': '3D Armory',
      'bossTips.0.title': 'Rift Behemoth (Titan Class)',
      'bossTips.0.desc': 'Drop 2 Frost Towers near chokepoints and sideways-dash every red ground slam.',
      'bossTips.1.title': 'Void Sovereign (Wave 15)',
      'bossTips.1.desc': 'Hold your R Orbital Star-Lance for right after its blink landing to burst down its shield.',
      'bossTips.2.title': 'Daily Stellar Trial Scoring',
      'bossTips.2.desc': 'Run Today’s Daily Seed for +120 bonus Chronoshards and upgrade your core 4-piece set to +3!',
    });
  }

  units.forEach((u, i) => {
    dict[`units.${i}.label`] = u.labelEn;
    dict[`units.${i}.short`] = isPanda ? u.shortEn : u.codeEn;
  });
  tutorials.forEach((t, i) => {
    dict[`tutorials.${i}.title`] = t.en.title;
    dict[`tutorials.${i}.desc`] = t.en.desc;
    dict[`tutorials.${i}.tip`] = t.en.tip;
  });
  guides.forEach((g, i) => {
    dict[`guides.${i}.tag`] = g.tagEn;
    dict[`guides.${i}.hero`] = g.heroEn;
    dict[`guides.${i}.title`] = g.en.title;
    dict[`guides.${i}.core`] = g.en.core;
    dict[`guides.${i}.how`] = g.en.how;
    g.en.items.forEach((v, ii) => (dict[`guides.${i}.items.${ii}`] = v));
    g.en.upgrades.forEach((v, ui) => (dict[`guides.${i}.upgrades.${ui}`] = v));
  });
  shots.forEach((s, i) => {
    dict[`gallery.${i}.title`] = s.titleEn;
    dict[`gallery.${i}.desc`] = s.descEn;
  });
  faqs.forEach((f, i) => {
    dict[`faqs.${i}.q`] = f.qEn;
    dict[`faqs.${i}.a`] = f.aEn;
  });
  return dict;
}

const i18nDir = join(OUT, 'sites', 'game');
mkdirSync(i18nDir, { recursive: true });
writeFileSync(join(i18nDir, 'i18n-portal-en.json'), JSON.stringify(buildPortalEnDict()));
writeFileSync(join(i18nDir, 'i18n-panda-en.json'), JSON.stringify(buildDetailEnDict('panda')));
writeFileSync(join(i18nDir, 'i18n-beacon-en.json'), JSON.stringify(buildDetailEnDict('beacon')));

// 3. Optimize every static HTML page under out/sites/game/
const PORTAL_UNUSED_PREFIXES = [
  '.guide-article', '.guide-breadcrumb', '.guide-badges', '.guide-lead', '.guide-hero',
  '.guide-meta', '.guide-toc', '.guide-table', '.guide-callout', '.guide-cta',
  '.roster-', '.calligraphy-ring', '.orbital-ring', '.unit-btn', '.stat-meters',
  '.meter-row', '.evolve-chip', '.realm-tabs', '.tab-dot', '.tutorial-', '.controls-',
  '.guide-grid', '.guide-card', '.guide-head', '.guide-tag', '.guide-formula',
  '.guide-list', '.guide-how', '.boss-tip', '.detail-', '.gallery-grid', '.shot-card',
  '.shot-cap', '.bento-grid', '.bento-num', '.tech-pills', '.cinema-dialog', '.back-link',
];

const GUIDE_UNUSED_PREFIXES = [
  '.portal-', '.card-', '.genre-', '.updates-', '.update-', '.guides-strip',
  '.guide-link-', '.trailer-', '.perks-', '.perk-', '.faq-', '.roster-', '.calligraphy-ring',
  '.orbital-ring', '.unit-btn', '.stat-meters', '.meter-row', '.evolve-chip', '.realm-tabs',
  '.tab-dot', '.tutorial-', '.controls-', '.boss-tip', '.detail-', '.gallery-grid',
  '.shot-card', '.shot-cap', '.bento-', '.tech-pills', '.cinema-dialog', '.lite-video-',
  '.share-toast', '.share-btn', '.scroll-cue', '.scroll-line',
];

function pruneCssByPrefixes(css, unusedPrefixes) {
  if (!unusedPrefixes.length) return css;
  const isUnusedSelector = (sel) => {
    const parts = sel.split(',').map((s) => s.trim()).filter(Boolean);
    return parts.length > 0 && parts.every((p) => unusedPrefixes.some((pref) => p.includes(pref)));
  };
  let out = '';
  let i = 0;
  const n = css.length;
  while (i < n) {
    // Skip whitespace
    while (i < n && /\s/.test(css[i])) { out += css[i++]; }
    if (i >= n) break;
    // Handle comments
    if (css[i] === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      if (end === -1) break;
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }
    const braceStart = css.indexOf('{', i);
    if (braceStart === -1) { out += css.slice(i); break; }
    const prelude = css.slice(i, braceStart).trim();
    // Match closing brace
    let depth = 1;
    let j = braceStart + 1;
    while (j < n && depth > 0) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const inner = css.slice(braceStart + 1, j - 1);
    if (prelude.startsWith('@media') || prelude.startsWith('@supports') || prelude.startsWith('@starting-style')) {
      const prunedInner = pruneCssByPrefixes(inner, unusedPrefixes).trim();
      if (prunedInner) {
        out += `${prelude}{${prunedInner}}`;
      }
    } else if (prelude.startsWith('@')) {
      out += css.slice(i, j);
    } else if (!isUnusedSelector(prelude)) {
      out += css.slice(i, j);
    }
    i = j;
  }
  return out;
}

const PAGES = [
  { rel: 'sites/game/index.html', inlineJs: portalJs, name: '/', unusedCss: PORTAL_UNUSED_PREFIXES },
  { rel: 'sites/game/abyss-chronicle/index.html', inlineJs: '', name: '/abyss-chronicle/', unusedCss: [] },
  { rel: 'sites/game/bamboo-guardians/index.html', inlineJs: detailJs, name: '/bamboo-guardians/', unusedCss: [] },
  { rel: 'sites/game/last-beacon/index.html', inlineJs: detailJs, name: '/last-beacon/', unusedCss: [] },
  { rel: 'sites/game/guides/bamboo-guardians-builds/index.html', inlineJs: '', name: '/guides/bamboo-guardians-builds/', unusedCss: GUIDE_UNUSED_PREFIXES },
  { rel: 'sites/game/guides/last-beacon-defense/index.html', inlineJs: '', name: '/guides/last-beacon-defense/', unusedCss: GUIDE_UNUSED_PREFIXES },
];

console.log('=== OPTIMIZE STATIC EXPORT SUMMARY ===');
for (const page of PAGES) {
  const filePath = join(OUT, page.rel);
  if (!existsSync(filePath)) {
    throw new Error(`Missing exported HTML: ${filePath}`);
  }
  const orig = readFileSync(filePath, 'utf8');
  const origGz = gzipSync(orig, { level: 9 }).length;

  let html = orig;

  // Inline every stylesheet linked from /_next/static/css/ (with safe replacer functions!)
  const cssHrefs = [...new Set([...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="(\/_next\/static\/css\/[^"]+)"[^>]*\/?>/g)].map((m) => m[1]))];
  let inlinedCss = '';
  for (const href of cssHrefs) {
    const cssPath = join(OUT, href.replace(/^\//, ''));
    if (existsSync(cssPath)) {
      inlinedCss += readFileSync(cssPath, 'utf8');
    }
  }
  inlinedCss = pruneCssByPrefixes(inlinedCss, page.unusedCss);
  if (inlinedCss) {
    html = html.replace(/<link[^>]+rel="stylesheet"[^>]+href="\/_next\/static\/css\/[^"]+"[^>]*\/?>/g, '');
    html = html.replace('</head>', () => `<style>${inlinedCss}</style></head>`);
  }

  // Strip Next.js hydration scripts & script preloads (preserve JSON-LD & application/json!)
  html = html.replace(/<link[^>]+rel="preload"[^>]+as="script"[^>]*\/?>/g, '');
  html = html.replace(/<script[^>]+src="\/_next\/static\/chunks\/[^"]+"[^>]*><\/script>/g, '');
  html = html.replace(/<script>(\(self\.__next_f|self\.__next_f|\$RC|\$RS|\$RX|\$RB).*?<\/script>/gs, '');
  html = html.replace(/<script>\(self\.__next_f=.*?<\/script>/gs, '');

  // Strip Next.js internal build-id comment
  html = html.replace(/<!--[^>]+-->/, '');

  // Inject compact progressive enhancer script (replacer fn prevents $&/$' expansion!)
  if (page.inlineJs) {
    html = html.replace('</body>', () => `<script>${page.inlineJs}</script></body>`);
  }

  // Sanity check: JSON-LD and body still intact
  if (!html.includes('application/ld+json') || !html.includes('<main')) {
    throw new Error(`Sanity check failed on ${page.name}`);
  }

  writeFileSync(filePath, html, 'utf8');
  const newGz = gzipSync(html, { level: 9 }).length;
  console.log(
    `${page.name.padEnd(34)} raw: ${String(Buffer.byteLength(orig)).padStart(6)}B -> ${String(Buffer.byteLength(html)).padStart(6)}B | gz: ${String(origGz).padStart(5)}B -> ${String(newGz).padStart(5)}B | cssInlined=${cssHrefs.length} (${Buffer.byteLength(inlinedCss)}B) jsInline=${Buffer.byteLength(page.inlineJs)}B (${gzipSync(page.inlineJs, { level: 9 }).length}B gz)`,
  );
}
console.log(
  `i18n EN dicts: portal=${readFileSync(join(i18nDir, 'i18n-portal-en.json')).length}B panda=${readFileSync(join(i18nDir, 'i18n-panda-en.json')).length}B beacon=${readFileSync(join(i18nDir, 'i18n-beacon-en.json')).length}B`,
);
