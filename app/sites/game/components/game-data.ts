export type Lang = 'zh' | 'en';
export type Realm = 'dual' | 'panda' | 'beacon';
export type PandaUnitId = 'shanlan' | 'qingtuan' | 'shimo';
export type BeaconUnitId = 'solaris' | 'echo' | 'titan' | 'valkyrie';

export const GAME_URLS = {
  panda: 'https://game.pidanzz.com/panda/',
  beacon: 'https://game.pidanzz.com/wasteland-survival/',
} as const;

export const COPY = {
  zh: {
    brandSub: '皮蛋工坊 · 独立游戏宇宙',
    navFlagships: '旗舰大作',
    navShowcase: '角色与实机',
    navCraft: '引擎工艺',
    navLive: '2 款大作在线 · 免下载即玩',
    heroKicker: 'GAME.PIDANZZ.COM // CLOUDFLARE EDGE INSTANT PLAY',
    heroTitle1: '点开即战场',
    heroTitle2: '双宇宙 Steam 级网页肉鸽',
    heroLead:
      '一面是墨竹清风、拳杖生花的国风武侠试炼；一面是戴森星环、铁甲轰鸣的 3D 废土守卫。零安装、零广告，打开浏览器即刻开战。',
    pandaBadge: '国风武侠 · 2D 动作肉鸽',
    pandaName: '竹林无双',
    pandaDesc:
      '执青竹杖、飞叶镖或铁竹盾迎战十波妖潮。自由构筑 24 件国风宝物与 5 门通用兵器，觉醒神兵决战腐竹巨灵。',
    pandaM1: '熊猫侠客',
    pandaM2: '宝物构筑',
    pandaM3: '波次 Boss 战',
    pandaM4: '回放基线全绿',
    pandaPlay: '立即出战',
    pandaPlayShort: '立即出战 · 竹林无双',
    beaconBadge: '3D 硬表面机甲 · 戴森塔防肉鸽',
    beaconName: '最后信标：地球余烬',
    beaconDesc:
      '白日探索废土星核密室、构筑戴森工业电网与八大炮塔；黑夜驾驶四大 PBR 机甲召唤天基恒星裂解炮，死守人类最后信标。',
    beaconM1: '硬表面机甲',
    beaconM2: '实体 3D 挂件',
    beaconM3: '工业炮塔',
    beaconM4: '无头 QA 全绿',
    beaconPlay: '部署至前哨',
    beaconPlayShort: '部署前哨 · 最后信标',
    btnGallery: '实机画廊',
    scrollCue: '向下探索角色图鉴与真机实拍',
    showcaseKicker: 'INTERACTIVE DOSSIER // 沉浸式战前档案',
    showcaseTitle: '切换两大宇宙 · 检视侠客、机甲与真机实拍',
    tabPanda: '竹林无双 · 灵竹谷',
    tabBeacon: '最后信标 · 曙光前哨',
    statSurvive: '生存',
    statDamage: '输出',
    statMobility: '机动',
    statArmor: '装甲',
    statFirepower: '火力',
    statGrid: '电网',
    evolveLabel: '觉醒神兵',
    kitLabel: '核心技能与超武',
    enterPanda: '进入竹林开战 →',
    enterBeacon: '部署曙光前哨 →',
    craftKicker: 'ENGINE & POLISH // 硬核自研规格',
    craftTitle: '为浏览器打造的精品动作肉鸽基准',
    c1Title: '双引擎极限视听 · 零客户端下载',
    c1Desc:
      '依托 Cloudflare 全球边缘静态网络（HTTP/3），《竹林无双》搭载 Phaser 4.2 水墨竹林粒子与五声调 Web Audio，《最后信标》驱动 Three.js 512px 硬表面 PBR 与 ACES Filmic Bloom，打开网址数秒直达战场。',
    c2Title: '186 项全自动 QA 门禁',
    c2Desc:
      '78 项确定性数值回放指纹单测 + 108 项无头 Playwright 实机试玩回归，每次发版必过构建与逐帧视觉核验。',
    c3Title: 'PC 键鼠 × 手机横屏全适配',
    c3Desc:
      '桌面端支持 WASD/快捷键与高对比 HUD；移动端自动启用虚拟摇杆、闪避大键与横屏分栏商店，躺着也能刷爽。',
    cAudioTitle: '零依赖实时音效合成 & 本地战绩持久保存',
    cAudioDesc:
      '全部打击反馈、五声调国风旋律与重炮轰鸣均由 Web Audio API 代码实时合成，零额外音轨体积；每局最高波次、战地勋章与配装预设均安全保存在本地浏览器，无需登录即可随时开刷。',
    c4Title: '现在就选一个世界，开启你的第一局',
    c4Desc:
      '本地浏览器自动记录最高波次、击破数与战地勋章，无需注册账号，随时开一局 5–10 分钟的高燃肉鸽。',
    footerCopy: '皮蛋工坊 · game.pidanzz.com · Next.js App Router 部署于 Cloudflare Workers',
    prevShot: '上一张',
    nextShot: '下一张',
    playThis: '立即试玩这款 →',
  },
  en: {
    brandSub: 'PIDANZZ STUDIO · INDIE ARCADE',
    navFlagships: 'Flagships',
    navShowcase: 'Heroes & Media',
    navCraft: 'Engineering',
    navLive: '2 Live Games · Instant Browser Play',
    heroKicker: 'GAME.PIDANZZ.COM // CLOUDFLARE EDGE INSTANT PLAY',
    heroTitle1: 'CLICK. DEPLOY. DOMINATE.',
    heroTitle2: 'Two Steam-Grade Browser Roguelites',
    heroLead:
      'From ink-washed bamboo martial arts to 3D hard-surface mecha tower defense under a Dyson Ark Ring. Zero downloads, zero ads — instant play in any modern browser.',
    pandaBadge: 'Wuxia Ink · 2D Action Roguelite',
    pandaName: 'Bamboo Guardians',
    pandaDesc:
      'Master the Bamboo Staff, Leaf Darts, or Iron Bamboo Shield against 10 corrupted waves. Draft 24 relics, 5 weapons, and awaken legendary evolutions.',
    pandaM1: 'Panda Heroes',
    pandaM2: 'Relic Builds',
    pandaM3: 'Wave Boss Run',
    pandaM4: 'Replay Tests',
    pandaPlay: 'Play Now',
    pandaPlayShort: 'Play · Bamboo Guardians',
    beaconBadge: '3D Mecha · Dyson Tower Defense',
    beaconName: 'Last Beacon: Ashes of Terra',
    beaconDesc:
      'Raid ancient vaults and wire Dyson power grids by day; pilot 4 PBR mechs and fire orbital star-lances by night to defend humanity’s final beacon.',
    beaconM1: 'PBR Mechs',
    beaconM2: '3D Gear Pieces',
    beaconM3: 'Defense Turrets',
    beaconM4: 'Headless QA',
    beaconPlay: 'Deploy Now',
    beaconPlayShort: 'Deploy · Last Beacon',
    btnGallery: 'Screenshots',
    scrollCue: 'Scroll to inspect rosters & live gameplay',
    showcaseKicker: 'INTERACTIVE DOSSIER // PRE-BATTLE BRIEFING',
    showcaseTitle: 'Switch Realms · Inspect Heroes, Mechs & Real Captures',
    tabPanda: 'Bamboo Guardians · Spirit Grove',
    tabBeacon: 'Last Beacon · Outpost Dawn',
    statSurvive: 'HP',
    statDamage: 'ATK',
    statMobility: 'SPD',
    statArmor: 'ARM',
    statFirepower: 'DPS',
    statGrid: 'GRID',
    evolveLabel: 'Awakened Weapon',
    kitLabel: 'Tactical Kit & Superweapon',
    enterPanda: 'Enter Spirit Grove →',
    enterBeacon: 'Deploy Outpost Dawn →',
    craftKicker: 'ENGINE & POLISH // BUILT FOR BROWSERS',
    craftTitle: 'Crafted to Steam-Release Indie Standards',
    c1Title: 'Dual Custom Engines · Zero Installs',
    c1Desc:
      'Served globally on Cloudflare HTTP/3 edge. Bamboo Guardians pairs Phaser 4.2 ink particles with pentatonic Web Audio; Last Beacon drives Three.js 512px PBR mechs with ACES Filmic Bloom.',
    c2Title: '186 Automated QA Gates',
    c2Desc:
      '78 deterministic simulation replay fingerprints + 108 headless Playwright 3D gameplay checks, verified before every ship.',
    c3Title: 'Desktop Keyboard & Mobile Touch',
    c3Desc:
      'Full desktop shortcuts and crisp HUDs, plus automatic touch joysticks, dash pads, and tabbed landscape UI on mobile.',
    cAudioTitle: 'Zero-Asset Web Audio & Local Persistence',
    cAudioDesc:
      'Every pentatonic chime, melee impact, and orbital blast is synthesized live via Web Audio API with zero audio bloat; high waves, medals, and loadout presets stay saved locally in your browser.',
    c4Title: 'Pick a Universe and Drop In Right Now',
    c4Desc:
      'Local browser persistence tracks your best waves, clears, and medals — no account needed, pure 5–10 minute roguelite adrenaline.',
    footerCopy: 'PIDANZZ STUDIO · game.pidanzz.com · Next.js App Router on Cloudflare Workers',
    prevShot: 'Prev',
    nextShot: 'Next',
    playThis: 'Launch This Game →',
  },
} as const;

export interface PandaUnit {
  id: PandaUnitId;
  img: string;
  labelZh: string;
  shortZh: string;
  shortEn: string;
  stats: readonly [number, number, number];
  zh: { name: string; role: string; motto: string; desc: string; evolve: string };
  en: { name: string; role: string; motto: string; desc: string; evolve: string };
}

export const PANDA_UNITS: readonly PandaUnit[] = [
  {
    id: 'shanlan',
    img: '/sites/game/panda-shanlan.webp',
    labelZh: '山岚',
    shortZh: '青竹杖',
    shortEn: 'Bamboo Staff',
    stats: [66, 84, 65],
    zh: {
      name: '山岚 · 灵竹游侠',
      role: '近战 · 爆发',
      motto: '“一杖清风起，四扫破千军。”',
      desc: '手持青竹杖中距 90° 横扫，每第 4 次近战化作 180° 旋风并恢复生命。配合武道腰带满级可觉醒神兵「盘龙青竹」。',
      evolve: '盘龙青竹（Lv.5 + 武道腰带）',
    },
    en: {
      name: 'Shanlan · Grove Wanderer',
      role: 'Melee · Burst',
      motto: '"One staff sweep calms the grove; the fourth shatters hordes."',
      desc: 'Mid-range 90° Bamboo Staff sweeps; every 4th melee strike erupts into a 180° healing whirlwind. Evolves into Coiling Dragon Bamboo.',
      evolve: 'Coiling Dragon Bamboo (Lv.5 + Martial Belt)',
    },
  },
  {
    id: 'qingtuan',
    img: '/sites/game/panda-qingtuan.webp',
    labelZh: '青团',
    shortZh: '飞叶镖',
    shortEn: 'Leaf Darts',
    stats: [38, 82, 94],
    zh: {
      name: '青团 · 疾风叶影',
      role: '远程 · 机动',
      motto: '“叶落无声，三镖定魂。”',
      desc: '高机动远程射手，高速飞叶镖连发走位风筝，每第 6 次射击分裂为 3 枚扇形飞叶。配合风羽满级觉醒「万叶归宗」。',
      evolve: '万叶归宗（Lv.5 + 风羽）',
    },
    en: {
      name: 'Qingtuan · Leaf Strider',
      role: 'Ranged · Agile',
      motto: '"Silent as drifting leaves, lethal in threes."',
      desc: 'High-speed kiting specialist firing rapid Leaf Darts; every 6th volley splits into 3 blades. Evolves into Myriad Leaf Return.',
      evolve: 'Myriad Leaf Return (Lv.5 + Wind Feather)',
    },
  },
  {
    id: 'shimo',
    img: '/sites/game/panda-shimo.webp',
    labelZh: '石墨',
    shortZh: '铁竹盾',
    shortEn: 'Iron Shield',
    stats: [96, 58, 42],
    zh: {
      name: '石墨 · 铁壁守卫',
      role: '肉盾 · 反击',
      motto: '“山岳不动，破盾反震八方。”',
      desc: '重甲铁竹盾近战反击，每 8 秒自动生成护盾，破盾瞬间震退并重创周围妖群。配合镇岳石满级觉醒「不动如山」。',
      evolve: '不动如山（Lv.5 + 镇岳石）',
    },
    en: {
      name: 'Shimo · Iron Bastion',
      role: 'Tank · Retaliation',
      motto: '"Unmoved as stone; every shield break blasts enemies away."',
      desc: 'Heavy-armor Iron Bamboo Shield fighter regenerating shields every 8s with explosive knockback on break. Evolves into Immovable Bear Mountain.',
      evolve: 'Immovable Bear Mountain (Lv.5 + Mountain Stone)',
    },
  },
];

export interface BeaconUnit {
  id: BeaconUnitId;
  img: string;
  labelZh: string;
  code: string;
  stats: readonly [number, number, number];
  zh: { name: string; role: string; motto: string; desc: string; kit: string };
  en: { name: string; role: string; motto: string; desc: string; kit: string };
}

export const BEACON_UNITS: readonly BeaconUnit[] = [
  {
    id: 'solaris',
    img: '/sites/game/beacon-shot-armory.webp',
    labelZh: '曜阳零号',
    code: 'SOLARIS-0',
    stats: [76, 94, 98],
    zh: {
      name: '曜阳零号 · 星穹指挥官',
      role: '星穹指挥 · 戴森电网',
      motto: '“戴森矩阵已联机，准许天基恒星裂解。”',
      desc: '驾驭戴森星穹光环与棱镜交叉光矛，强化全图炮塔电网超载与 Q/E 冷却，搭配四件套共鸣可自动呼唤天基光柱清场。',
      kit: 'Q 穿透大激光 · E 金色增幅塔 · R 天基恒星裁决',
    },
    en: {
      name: 'SOLARIS-0 · Dyson Commander',
      role: 'Orbital Grid · Commander',
      motto: '"Dyson array online. Orbital star-lance cleared to fire."',
      desc: 'Commands Dyson halos and prism lances, supercharging turret fire rates and cooldowns while calling down orbital beams.',
      kit: 'Q Piercing Laser · E Solar Amplifier · R Orbital Star-Lance',
    },
  },
  {
    id: 'echo',
    img: '/sites/game/beacon-hero.webp',
    labelZh: '回声七号',
    code: 'ECHO-7',
    stats: [72, 78, 92],
    zh: {
      name: '回声七号 · 工程先锋',
      role: '工兵建造 · 全能支援',
      motto: '“三秒铺防线，一炮平虫潮。”',
      desc: '拥有工兵省钱建造天赋与全塔超频维修能力，白天极速铺开戴森围防蓝图，夜晚配合天降轰炸精准收割精英怪。',
      kit: 'Q 天降轰炸 · E 全塔超频维修 · 建造能耗减免',
    },
    en: {
      name: 'ECHO-7 · Combat Engineer',
      role: 'Builder · Tactical Support',
      motto: '"Fortify in seconds. Repair under fire."',
      desc: 'Reduced turret construction costs paired with global turret overclock repair and orbital artillery strikes.',
      kit: 'Q Orbital Barrage · E Overclock Repair · Blueprint Discount',
    },
  },
  {
    id: 'titan',
    img: '/sites/game/beacon-shot-superlaser.webp',
    labelZh: '泰坦十号',
    code: 'TITAN-X',
    stats: [98, 76, 68],
    zh: {
      name: '泰坦十号 · 重装堡垒',
      role: '重甲护盾 · 阵地碾压',
      motto: '“穹顶开启，虫群止步于此。”',
      desc: '超高护甲与能量护盾配比，可在前线展开重装堡垒力场穹顶硬抗领主冲锋，搭配重甲守城四件套成为不可撼动的钢铁防线。',
      kit: 'Q 重锤震荡 · E 堡垒穹顶护盾 · 重甲守城共鸣',
    },
    en: {
      name: 'TITAN-X · Heavy Bastion',
      role: 'Heavy Armor · Fortress',
      motto: '"Dome online. Nothing crosses this line."',
      desc: 'Massive armor and shield reserves with a deployable Fortress Dome to absorb Boss slams while turrets shred the horde.',
      kit: 'Q Seismic Slam · E Fortress Dome · Siege Armor Set',
    },
  },
  {
    id: 'valkyrie',
    img: '/sites/game/beacon-shot-boss.webp',
    labelZh: '女武神九号',
    code: 'VALKYRIE-9',
    stats: [58, 96, 74],
    zh: {
      name: '女武神九号 · 幽灵猎手',
      role: '高爆机动 · 猎杀领主',
      motto: '“锁定虚空核，一击贯穿。”',
      desc: '极致机动与暴击倍率，擅长高速游走废土占领星核密室与能量中继塔，APEX 形态火力瞬间融化虚空君主护甲。',
      kit: 'Q 幻影齐射 · E 过载推进 · 虚空爆炸高爆套装',
    },
    en: {
      name: 'VALKYRIE-9 · Phantom Striker',
      role: 'High Mobility · Boss Hunter',
      motto: '"Void core locked. Engaging at maximum velocity."',
      desc: 'Blistering dash speed and critical burst built to raid ancient Star Vaults and melt Void Sovereign armor.',
      kit: 'Q Phantom Volley · E Overdrive Thrusters · Void Blast Set',
    },
  },
];

export interface GalleryShot {
  id: string;
  game: 'panda' | 'beacon';
  href: string;
  img: string;
  width: number;
  height: number;
  tagZh: string;
  tagEn: string;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
}

export const GALLERY_SHOTS: readonly GalleryShot[] = [
  {
    id: 'panda-0',
    game: 'panda',
    href: GAME_URLS.panda,
    img: '/sites/game/panda-shot-select.webp',
    width: 1200,
    height: 675,
    tagZh: '竹林无双',
    tagEn: 'Bamboo Guardians',
    titleZh: '灵竹谷出战名册',
    titleEn: 'Hero Roster Stage',
    descZh: '三位熊猫侠客专属流派与立绘舞台',
    descEn: 'Three distinct panda fighters with live stat previews',
  },
  {
    id: 'panda-1',
    game: 'panda',
    href: GAME_URLS.panda,
    img: '/sites/game/panda-shot-upgrade.webp',
    width: 1200,
    height: 675,
    tagZh: '竹林无双',
    tagEn: 'Bamboo Guardians',
    titleZh: '境界突破 · 国风纹章',
    titleEn: 'Level-Up Crest Tarot',
    descZh: '升级三选一与动态属性预览',
    descEn: 'Tactile 3-card drafts with live before/after stat diffs',
  },
  {
    id: 'panda-2',
    game: 'panda',
    href: GAME_URLS.panda,
    img: '/sites/game/panda-shot-shop.webp',
    width: 1200,
    height: 750,
    tagZh: '竹林无双',
    tagEn: 'Bamboo Guardians',
    titleZh: '竹林补给 · 自由构筑',
    titleEn: 'Supply Shop & Build Craft',
    descZh: '24 件宝物、5 门通用兵器、锁定与出售',
    descEn: '24 relics, 5 weapons, slot locking & 60% resale',
  },
  {
    id: 'panda-3',
    game: 'panda',
    href: GAME_URLS.panda,
    img: '/sites/game/panda-shot-boss.webp',
    width: 1200,
    height: 750,
    tagZh: '竹林无双',
    tagEn: 'Bamboo Guardians',
    titleZh: '最终波 · 腐竹巨灵',
    titleEn: 'Wave 10 · Blighted Guardian',
    descZh: '水墨卷轴登场、阶段变身与预警弹幕',
    descEn: 'Ink-scroll boss arrival, phase shifts & hazard telegraphs',
  },
  {
    id: 'beacon-0',
    game: 'beacon',
    href: GAME_URLS.beacon,
    img: '/sites/game/beacon-hero.webp',
    width: 1280,
    height: 800,
    tagZh: '最后信标：地球余烬',
    tagEn: 'Last Beacon',
    titleZh: '曙光前哨 · 实时 3D 穹顶',
    titleEn: 'Outpost Dawn · Live 3D Diorama',
    descZh: '方舟信标、戴森星环与风蚀层岩台地',
    descEn: 'Ark Beacon, orbital Dyson ring & stratified mesas',
  },
  {
    id: 'beacon-1',
    game: 'beacon',
    href: GAME_URLS.beacon,
    img: '/sites/game/beacon-shot-armory.webp',
    width: 1200,
    height: 750,
    tagZh: '最后信标：地球余烬',
    tagEn: 'Last Beacon',
    titleZh: '360° 全息机甲装备库',
    titleEn: '360° Holographic Mech Armory',
    descZh: '20 件 +3 精炼实体挂件与 4 大套装共鸣',
    descEn: '20 +3 forged 3D attachments & 4 set synergies',
  },
  {
    id: 'beacon-2',
    game: 'beacon',
    href: GAME_URLS.beacon,
    img: '/sites/game/beacon-shot-superlaser.webp',
    width: 1200,
    height: 750,
    tagZh: '最后信标：地球余烬',
    tagEn: 'Last Beacon',
    titleZh: '天基恒星裂解炮',
    titleEn: 'Orbital Star-Lance Strike',
    descZh: '44m 贯天光柱轰杀裂隙巨兽泰坦领主',
    descEn: '44m orbital beam obliterating the Rift Behemoth',
  },
  {
    id: 'beacon-3',
    game: 'beacon',
    href: GAME_URLS.beacon,
    img: '/sites/game/beacon-shot-boss.webp',
    width: 1200,
    height: 750,
    tagZh: '最后信标：地球余烬',
    tagEn: 'Last Beacon',
    titleZh: '虚空君主 · 星蚀降临',
    titleEn: 'Void Sovereign Boss Arrival',
    descZh: '八大 Lv.3 精通炮塔与星穹试炼契约',
    descEn: '8 Lv.3 turrets, Dyson grid & Stellar Trial mutators',
  },
];
