export type Lang = 'zh' | 'en';
export type Realm = 'dual' | 'panda' | 'beacon';
export type GenreFilter = 'all' | 'action-roguelite' | 'mecha-td';
export type PandaUnitId = 'shanlan' | 'qingtuan' | 'shimo';
export type BeaconUnitId = 'solaris' | 'echo' | 'titan' | 'valkyrie';

export const GAME_URLS = {
  pandaPlay: 'https://game.pidanzz.com/panda/',
  beaconPlay: 'https://game.pidanzz.com/wasteland-survival/',
  pandaPage: '/bamboo-guardians/',
  beaconPage: '/last-beacon/',
  home: '/',
} as const;

export const VIDEOS = {
  panda: {
    src: '/sites/game/videos/bamboo-guardians-trailer.mp4',
    poster: '/sites/game/panda-shot-boss.webp',
  },
  beacon: {
    src: '/sites/game/videos/last-beacon-trailer.mp4',
    poster: '/sites/game/beacon-shot-superlaser.webp',
  },
} as const;

export interface GameCatalogCard {
  id: 'panda' | 'beacon';
  genre: 'action-roguelite' | 'mecha-td';
  playUrl: string;
  detailUrl: string;
  coverImg: string;
  cutoutImg?: string;
  videoSrc: string;
  zh: {
    genreLabel: string;
    hotTag: string;
    name: string;
    sub: string;
    hook: string;
    pills: readonly string[];
    metrics: readonly [string, string][];
    playCta: string;
    detailCta: string;
  };
  en: {
    genreLabel: string;
    hotTag: string;
    name: string;
    sub: string;
    hook: string;
    pills: readonly string[];
    metrics: readonly [string, string][];
    playCta: string;
    detailCta: string;
  };
}

export const GAME_CATALOG: readonly GameCatalogCard[] = [
  {
    id: 'panda',
    genre: 'action-roguelite',
    playUrl: GAME_URLS.pandaPlay,
    detailUrl: GAME_URLS.pandaPage,
    coverImg: '/sites/game/panda-bg.webp',
    cutoutImg: '/sites/game/panda-shanlan.webp',
    videoSrc: VIDEOS.panda.src,
    zh: {
      genreLabel: '国风动作肉鸽 · 割草爽游',
      hotTag: '🔥 人气必玩',
      name: '竹林无双',
      sub: '一杖横扫千军 · 十波妖潮越砍越上头',
      hook: '化身三大熊猫侠客杀入腐化竹林！走位自动出招、无敌闪避穿怪，24 件宝物与 5 门兵器随心搭配，觉醒神兵决战腐竹巨灵。',
      pills: ['单局 5-10 分钟', '神兵觉醒进化', 'PC / 手机横屏畅玩'],
      metrics: [
        ['3 位', '特色熊猫侠客'],
        ['24 件', '流派宝物构筑'],
        ['3 把', '传说觉醒神兵'],
        ['10 波', '高燃 Boss 决战'],
      ],
      playCta: '立即免费开玩',
      detailCta: '进入专题 & 攻略',
    },
    en: {
      genreLabel: 'Wuxia Action Roguelite · Horde Slasher',
      hotTag: '🔥 Fan Favorite',
      name: 'Bamboo Guardians',
      sub: 'Sweep the Horde · Awaken Legendary Weapons',
      hook: 'Dash through 10 corrupted waves as three distinct panda martial artists. Draft 24 relics, mix 5 weapons, and evolve your signature gear to fell the Blighted Guardian.',
      pills: ['5-10 Min Runs', 'Weapon Evolutions', 'Desktop & Mobile'],
      metrics: [
        ['3', 'Panda Heroes'],
        ['24', 'Relic Combos'],
        ['3', 'Evolved Weapons'],
        ['10 Waves', 'Epic Boss Finale'],
      ],
      playCta: 'Play Free Now',
      detailCta: 'Game Page & Guides',
    },
  },
  {
    id: 'beacon',
    genre: 'mecha-td',
    playUrl: GAME_URLS.beaconPlay,
    detailUrl: GAME_URLS.beaconPage,
    coverImg: '/sites/game/beacon-shot-cinema.webp',
    videoSrc: VIDEOS.beacon.src,
    zh: {
      genreLabel: '3D 机甲塔防 · 废土生存肉鸽',
      hotTag: '⚡ 高燃 3D 大作',
      name: '最后信标：地球余烬',
      sub: '白天基建狂魔 · 夜晚机甲割草 · 天基光柱清屏',
      hook: '白天探索废土星核密室、一键铺满八大工业炮塔；夜晚驾驶四大炫酷机甲迎战虫潮，穿齐四件套共鸣，按 R 召唤贯天恒星光柱秒杀巨型领主！',
      pills: ['昼夜循环策略', '一键围防蓝图', '每日星穹试炼'],
      metrics: [
        ['4 台', '可驾驶机甲'],
        ['20 件', '实体精炼神装'],
        ['8 种', '满级精通炮塔'],
        ['3 尊', '巨型领主 Boss'],
      ],
      playCta: '立即部署前哨',
      detailCta: '进入专题 & 攻略',
    },
    en: {
      genreLabel: '3D Mecha Tower Defense · Survival Roguelite',
      hotTag: '⚡ 3D Action Hit',
      name: 'Last Beacon: Ashes of Terra',
      sub: 'Build by Day · Shred Swarms by Night · Fire Orbital Beams',
      hook: 'Raid ancient Star Vaults and wire 8 defense turrets by day; pilot 4 armored mechs by night, stack 4-piece set bonuses, and drop a 44m orbital beam on colossal bosses!',
      pills: ['Day/Night Strategy', '1-Click Blueprint', 'Daily Trials'],
      metrics: [
        ['4', 'Playable Mechs'],
        ['20', '3D Gear Pieces'],
        ['8', 'Defense Turrets'],
        ['3', 'Colossal Bosses'],
      ],
      playCta: 'Deploy Free Now',
      detailCta: 'Game Page & Guides',
    },
  },
];

export const PANDA_UNITS = [
  {
    id: 'shanlan' as PandaUnitId,
    img: '/sites/game/panda-shanlan.webp',
    labelZh: '山岚',
    labelEn: 'Shanlan',
    shortZh: '青竹杖 · 旋风吸血',
    shortEn: 'Bamboo Staff · Leech',
    stats: [66, 84, 65] as const,
    zh: {
      name: '山岚 · 近战旋风割草王',
      role: '上手最爽 · 贴脸吸血',
      motto: '“一杖清风起，第四下大旋风直接把怪群扫空回满血！”',
      desc: '手感最扎实的开荒首选。青竹杖 90° 横扫清怪极快，每第 4 次挥杖自动释放 180° 大旋风并回复生命，越打越稳。',
      evolve: '觉醒神兵：盘龙青竹（青竹杖 Lv.5 + 宝物「武道腰带」）',
    },
    en: {
      name: 'Shanlan · Whirlwind Brawler',
      role: 'Best Starter · Sustain',
      motto: '"Every 4th swing unleashes a 180° healing cyclone!"',
      desc: 'Widest melee cleave with built-in sustain. Perfect for aggressive front-line mowing and effortless Wave 10 clears.',
      evolve: 'Evolution: Coiling Dragon Bamboo (Lv.5 Staff + Martial Belt)',
    },
  },
  {
    id: 'qingtuan' as PandaUnitId,
    img: '/sites/game/panda-qingtuan.webp',
    labelZh: '青团',
    labelEn: 'Qingtuan',
    shortZh: '飞叶镖 · 满屏散射',
    shortEn: 'Leaf Darts · Rapid Kite',
    stats: [38, 82, 94] as const,
    zh: {
      name: '青团 · 极速风筝弹幕手',
      role: '走位丝滑 · 远程清屏',
      motto: '“移速拉满边跑边甩镖，满屏翠叶根本停不下来！”',
      desc: '超高移速与远程锁敌，每第 6 发自动分裂 3 枚飞叶。配合额外投射物和攻速强化，后期直接化身移动加特林。',
      evolve: '觉醒神兵：万叶归宗（飞叶镖 Lv.5 + 宝物「风羽」）',
    },
    en: {
      name: 'Qingtuan · Rapid Leaf Strider',
      role: 'High Speed · Ranged',
      motto: '"Kite effortlessly while filling the screen with piercing leaves!"',
      desc: 'Fastest hero in the grove. Every 6th volley splits into 3 darts — stack projectile count and haste for pure bullet-heaven bliss.',
      evolve: 'Evolution: Myriad Leaf Return (Lv.5 Darts + Wind Feather)',
    },
  },
  {
    id: 'shimo' as PandaUnitId,
    img: '/sites/game/panda-shimo.webp',
    labelZh: '石墨',
    labelEn: 'Shimo',
    shortZh: '铁竹盾 · 破盾反震',
    shortEn: 'Iron Shield · Shockwave',
    stats: [96, 58, 42] as const,
    zh: {
      name: '石墨 · 硬核反震重装侠',
      role: '手残福音 · 护盾反杀',
      motto: '“站着让怪撞，盾碎一瞬间直接震飞全屏！”',
      desc: '全角色最高血量与护甲，每 8 秒白嫖护盾，破盾时爆发大范围震荡波。搭配太极玉和荆棘皮毛，怪撞上来自己就没了。',
      evolve: '觉醒神兵：不动如山（铁竹盾 Lv.5 + 宝物「镇岳石」）',
    },
    en: {
      name: 'Shimo · Iron Retaliator',
      role: 'Ultra Tank · Counter',
      motto: '"Let enemies hit you — every shield break blasts the whole pack!"',
      desc: 'Highest HP & armor with a regenerating shield every 8s. Pair with Taiji Jade and Thorn Fur for hilarious walk-through clears.',
      evolve: 'Evolution: Immovable Bear Mountain (Lv.5 Shield + Mountain Stone)',
    },
  },
] as const;

export const BEACON_UNITS = [
  {
    id: 'solaris' as BeaconUnitId,
    img: '/sites/game/beacon-shot-armory.webp',
    labelZh: '曜阳零号',
    labelEn: 'SOLARIS-0',
    code: '星穹指挥官',
    codeEn: 'Dyson Commander',
    stats: [76, 94, 98] as const,
    zh: {
      name: '曜阳零号 · 天基光柱指挥官',
      role: '全图增幅 · 爽感天花板',
      motto: '“戴森光环一开，全图炮塔疯狂超载，天降金光直接清屏！”',
      desc: '专为爽刷党打造的终极指挥机甲。自带穿透大激光与金色增幅塔，凑齐「戴森星穹四件套」后每 12 秒天上自动落一发金光炮！',
      kit: 'Q 穿透大激光 · E 金色增幅塔 · R 天基恒星裂解炮',
    },
    en: {
      name: 'SOLARIS-0 · Dyson Commander',
      role: 'Grid Overclock · Peak Power',
      motto: '"Supercharge every turret on the map and rain golden orbital beams!"',
      desc: 'Commands Dyson halos and prism lances. Equip the 4-piece Dyson Star set to auto-fire golden orbital strikes every 12 seconds!',
      kit: 'Q Piercing Laser · E Solar Amplifier · R Orbital Star-Lance',
    },
  },
  {
    id: 'echo' as BeaconUnitId,
    img: '/sites/game/beacon-hero.webp',
    labelZh: '回声七号',
    labelEn: 'ECHO-7',
    code: '工程先锋',
    codeEn: 'Combat Engineer',
    stats: [72, 78, 92] as const,
    zh: {
      name: '回声七号 · 极速基建先锋',
      role: '新手首选 · 省钱造塔',
      motto: '“别人还在攒钱，我第 2 波就把电磁轨道炮铺满了！”',
      desc: '自带造塔省钱天赋与一键全塔超频维修，容错率极高。前期快速滚雪球铺满防线，新手第一局通关的绝佳拍档。',
      kit: 'Q 天降轰炸 · E 全塔超频维修 · 工兵造塔省钱天赋',
    },
    en: {
      name: 'ECHO-7 · Combat Engineer',
      role: 'Best Starter · Fast Build',
      motto: '"Build full railgun fortresses while others are still farming scrap!"',
      desc: 'Cheaper turret builds plus map-wide overclock repair. Easiest mech for snowballing your economy and clearing Wave 10.',
      kit: 'Q Orbital Barrage · E Overclock Repair · Discounted Turrets',
    },
  },
  {
    id: 'titan' as BeaconUnitId,
    img: '/sites/game/beacon-shot-superlaser.webp',
    labelZh: '泰坦十号',
    labelEn: 'TITAN-X',
    code: '重装堡垒',
    codeEn: 'Heavy Bastion',
    stats: [98, 76, 68] as const,
    zh: {
      name: '泰坦十号 · 不动钢铁堡垒',
      role: '极限肉度 · 护盾穹顶',
      motto: '“展开巨型护盾穹顶，硬吃 Boss 重击纹丝不动！”',
      desc: '血量与护盾双拉满的钢铁巨兽，E 技能展开能量穹顶帮炮塔和基地挡下致命伤害，冲刺无尽高波次的安全感来源。',
      kit: 'Q 重锤震荡 · E 堡垒护盾穹顶 · 重甲守城套装核心',
    },
    en: {
      name: 'TITAN-X · Heavy Bastion',
      role: 'Max Armor · Shield Dome',
      motto: '"Deploy the Fortress Dome and laugh off colossal boss slams!"',
      desc: 'Unmatched armor and shields with a deployable Fortress Dome — built to survive Wave 15 Endless Void Sovereign assaults.',
      kit: 'Q Seismic Slam · E Fortress Dome · Siege Armor Core',
    },
  },
  {
    id: 'valkyrie' as BeaconUnitId,
    img: '/sites/game/beacon-shot-boss.webp',
    labelZh: '女武神九号',
    labelEn: 'VALKYRIE-9',
    code: '幽灵猎手',
    codeEn: 'Phantom Striker',
    stats: [58, 96, 74] as const,
    zh: {
      name: '女武神九号 · 极速猎杀刺客',
      role: '暴击秒杀 · 速刷密室',
      motto: '“满图飞驰抢星核密室，贴脸爆发三秒融化大 Boss！”',
      desc: '极致移速与暴击爆发，白天能在最短时间内扫光废土星核密室和能源中继塔，搭配虚空爆炸套输出直接炸表。',
      kit: 'Q 幻影齐射 · E 过载推进 · 虚空爆炸高爆套装核心',
    },
    en: {
      name: 'VALKYRIE-9 · Phantom Striker',
      role: 'Crit Burst · Vault Raider',
      motto: '"Clear every Star Vault by dusk and melt Bosses in seconds!"',
      desc: 'Blistering speed and lethal crit scaling. Dominates daytime exploration and Void Blast burst builds.',
      kit: 'Q Phantom Volley · E Overdrive Dash · Void Blast Core',
    },
  },
] as const;

export const PANDA_TUTORIAL_STEPS = [
  {
    step: '01',
    img: '/sites/game/panda-combat-live.webp',
    zh: {
      title: '走位拉扯 · 自动出招',
      desc: '电脑按 WASD / 方向键、手机拖左侧摇杆即可移动，角色会自动锁定最近敌人攻击，你只管专注风筝走位和捡满地灵竹与铜钱！',
      tip: '小技巧：别站在原地硬吃红狐冲刺，绕着太极石阵大圈游走最安全。',
    },
    en: {
      title: 'Move & Auto-Attack',
      desc: 'Move with WASD/Arrows or the mobile joystick. Your hero attacks automatically — focus on kiting, dodging, and scooping up Spirit Bamboo & coins!',
      tip: 'Tip: Kite in wide arcs around the central courtyard to herd swarms cleanly.',
    },
  },
  {
    step: '02',
    img: '/sites/game/panda-shimo-shield.webp',
    zh: {
      title: '关键时刻 · 空格无敌闪避',
      desc: '被怪群围死或地上出现红色预警圈时，立刻按 SPACE（手机点右下角大闪避键）！闪避瞬间全身无敌，可以直接穿怪脱身。',
      tip: '小技巧：每波最后 10 秒倒计时变红，稳住闪避撑过时间直接满血进商店！',
    },
    en: {
      title: 'Invincible Spacebar Dash',
      desc: 'Surrounded or standing in a red warning zone? Tap SPACE (or mobile Dash) for instant invincibility frames to phase right through enemies.',
      tip: 'Tip: Hold your dash for the final 10s rush and Boss shockwaves!',
    },
  },
  {
    step: '03',
    img: '/sites/game/panda-shot-upgrade.webp',
    zh: {
      title: '升级三选一 & 战间买宝物',
      desc: '吃满灵竹立即暂停选强化（按 1/2/3 秒选，每波首次刷新免费）；每波打完进竹林补给店，看中贵商品可以先点「锁定」留到下波买！',
      tip: '小技巧：不想要的宝物或副武器可以直接点出售返还 60% 铜钱换核心装。',
    },
    en: {
      title: 'Draft Upgrades & Shop Smart',
      desc: 'Level ups pause combat for 3-card drafts (first reroll each wave is free!). Between waves, Lock expensive core relics so they stay next wave.',
      tip: 'Tip: Sell unwanted gear for 60% coins to rush your signature evolution!',
    },
  },
  {
    step: '04',
    img: '/sites/game/panda-shot-boss.webp',
    zh: {
      title: '合成觉醒神兵 · 决战腐竹巨灵',
      desc: '把专属武器升到 Lv.5 并买到对应的觉醒宝物，立刻触发金光神兵觉醒！第 10 波面对腐竹巨灵，盯紧地面紫红预警圈横移闪避即可通关。',
      tip: '觉醒公式：山岚=武道腰带 ｜ 青团=风羽 ｜ 石墨=镇岳石',
    },
    en: {
      title: 'Awaken Divine Gear & Fell the Boss',
      desc: 'Reach Lv.5 on your signature weapon + its matching relic to trigger a golden Evolution! Dodge the Blighted Guardian’s ground telegraphs on Wave 10 to win.',
      tip: 'Recipes: Shanlan + Martial Belt | Qingtuan + Wind Feather | Shimo + Mountain Stone',
    },
  },
] as const;

export const PANDA_BUILD_GUIDES = [
  {
    tagZh: '新手强烈推荐 · 零门槛通关',
    tagEn: 'Best for Beginners',
    heroZh: '山岚',
    heroEn: 'Shanlan',
    accent: 'jade',
    zh: {
      title: '旋风吸血永动机流',
      core: '青竹杖 Lv.5 + 武道腰带 → 觉醒【盘龙青竹】',
      items: ['武道腰带（必买觉醒）', '食神饭盒（每波回血）', '旋转竹刃（贴身护体）', '竹露丸（拉高血限）'],
      upgrades: ['横扫千军（扩大攻击范围）', '疾风连式（攻速拉满）', '荆棘皮毛（贴脸反伤）'],
      how: '核心思路是把攻速和范围堆上去，让每第 4 下的 180° 旋风吸血高频触发；搭配 2 把旋转竹刃护身，小怪还没摸到你就融化了，Boss 战硬换血都能赢！',
    },
    en: {
      title: 'Whirlwind Leech Juggernaut',
      core: 'Bamboo Staff Lv.5 + Martial Belt → Coiling Dragon Bamboo',
      items: ['Martial Belt (Evolution)', 'Food God Lunchbox', 'Spinning Bamboo Blade', 'Bamboo Dew Pill'],
      upgrades: ['Grand Sweep (Reach)', 'Gale Combo (Attack Speed)', 'Thorn Fur'],
      how: 'Stack attack speed and melee reach to trigger your 4th-hit healing cyclone non-stop while orbiting blades shred anything close.',
    },
  },
  {
    tagZh: '满屏弹幕 · 极度解压',
    tagEn: 'Screen-Filling Bullet Heaven',
    heroZh: '青团',
    heroEn: 'Qingtuan',
    accent: 'cyan',
    zh: {
      title: '满屏飞叶暴雨流',
      core: '飞叶镖 Lv.5 + 风羽 → 觉醒【万叶归宗】',
      items: ['风羽（必买觉醒）', '双生竹（额外投射物）', '竹弩机关（自动火力台）', '碧玉眼罩（暴击拉满）'],
      upgrades: ['竹叶连射（多发齐射）', '疾风连式（攻速）', '沉肩坠肘（全伤害）'],
      how: '青团血少但跑得飞快，前期优先抢双生竹和竹叶连射，再摆两台自动竹弩炮台，你只需满场画圈风筝，满屏自动追踪飞叶能把第 10 波 Boss 直接射成筛子。',
    },
    en: {
      title: 'Leaf Storm Kiting Build',
      core: 'Leaf Darts Lv.5 + Wind Feather → Myriad Leaf Return',
      items: ['Wind Feather (Evolution)', 'Twin Bamboo (+Projectiles)', 'Bamboo Turret', 'Jade Eyepatch'],
      upgrades: ['Leaf Volley', 'Gale Combo', 'Rooted Strike'],
      how: 'Prioritize extra projectiles and deploy auto-targeting Bamboo Turrets. Circle the map while homing leaf storms melt everything.',
    },
  },
  {
    tagZh: '站撸黑科技 · 反震清屏',
    tagEn: 'Tank Counter-Blast',
    heroZh: '石墨',
    heroEn: 'Shimo',
    accent: 'gold',
    zh: {
      title: '铁壁破盾核爆流',
      core: '铁竹盾 Lv.5 + 镇岳石 → 觉醒【不动如山】',
      items: ['镇岳石（必买觉醒）', '太极玉（护盾增/破触发气功波）', '倒刺背甲（接触反伤）', '铁护腕（叠护甲）'],
      upgrades: ['食铁之体（受击临时护甲）', '荆棘皮毛', '竹息养生'],
      how: '石墨专属隐藏黑科技！「太极玉」在护盾生成和破裂时都会炸出 130 范围气功波，配合石墨 8 秒一次的被动护盾，你只要往怪堆里走就能一路炸穿全场！',
    },
    en: {
      title: 'Taiji Shield-Blast Tank',
      core: 'Iron Shield Lv.5 + Mountain Stone → Immovable Bear Mountain',
      items: ['Mountain Stone (Evolution)', 'Taiji Jade (Shield Qi Wave)', 'Barbed Backplate', 'Iron Bracer'],
      upgrades: ['Iron Constitution', 'Thorn Fur', 'Bamboo Vitality'],
      how: 'Taiji Jade triggers an AoE Qi wave whenever Shimo gains or breaks a shield — walk straight into swarms and watch them explode!',
    },
  },
] as const;

export const BEACON_TUTORIAL_STEPS = [
  {
    step: '01',
    img: '/sites/game/beacon-build-towers.webp',
    zh: {
      title: '白天采矿 · 按 B 一键铺防线',
      desc: '白天没有大波怪潮，抓紧出门敲矿石攒废料与晶核！回到前哨直接按 B 键（或点右上角「蓝图 B」），1 秒按黄金环形阵位自动铺好 6 座炮塔与电网！',
      tip: '快捷键：1-8 切换造塔 ｜ B 一键戴森围防蓝图',
    },
    en: {
      title: 'Mine by Day · Press B for 1-Click Base',
      desc: 'Harvest scrap & crystal veins during daylight. Back at Outpost Dawn, press B to snap-deploy a 6-turret defensive ring in one click!',
      tip: 'Hotkeys: 1-8 Turrets | B Instant Dyson Blueprint',
    },
  },
  {
    step: '02',
    img: '/sites/game/beacon-star-vault.webp',
    zh: {
      title: '奇袭星核密室 · 白嫖传说神装',
      desc: '废土外围藏着发光的「古星核密室」方尖碑与中继塔！白天带兵踩亮符文圈干掉 2 名精英守卫，密室破壁直爆海量资源、免费三选一和实体 3D 装备空投！',
      tip: '小技巧：占领废土外围的自动重炮堡和能源塔能白嫖大量电力！',
    },
    en: {
      title: 'Raid Star Vaults for Free Legendaries',
      desc: 'Spot glowing obsidian obelisks out in the dunes? Step into the rune ring, beat 2 elite guards, and loot free relics + 3D gear drops!',
      tip: 'Tip: Capture wasteland energy relays to unlock huge turret power boosts.',
    },
  },
  {
    step: '03',
    img: '/sites/game/beacon-shot-armory.webp',
    zh: {
      title: '360° 装备库 · 凑齐四件套共鸣',
      desc: '按 I 打开实时 3D 装备库，为机甲换上主武器、装甲、背部挂件与芯片！同一套装穿满 4 件立即激活恐怖套装特效，还能把常用配装存进 3 个预设槽位！',
      tip: '小技巧：多余碎片直接点「升星强化 +3」，属性最高翻 1.75 倍！',
    },
    en: {
      title: 'Equip 4-Piece Set Synergies',
      desc: 'Press I to enter the live 3D Armory. Equip 4 matching pieces to awaken massive set bonuses, forge gear up to +3, and save 3 presets.',
      tip: 'Tip: Use "Auto Best Loadout" anytime to instantly equip your strongest combo!',
    },
  },
  {
    step: '04',
    img: '/sites/game/beacon-shot-superlaser.webp',
    zh: {
      title: '夜晚迎战 · 按 R 召唤天基大招',
      desc: '黑夜虫潮与巨型领主来袭时，用 Space 冲刺躲红圈，Z/C/V 切换枪械，等上方戴森方舟环充能完毕，按下 R 键召唤 44 米天基恒星裂解炮一击蒸发 Boss！',
      tip: '小技巧：按 T 随时看实时 DPS 伤害榜，按 H 进入纯净电影拍照模式！',
    },
    en: {
      title: 'Survive Night · Press R for Orbital Beam',
      desc: 'Dash out of red boss slams with Space, swap weapons with Z/C/V, and press R when charged to drop a 44m Star-Lance right on the Boss!',
      tip: 'Tip: Press T for live DPS breakdown, or H for clean Cinema Mode!',
    },
  },
] as const;

export const BEACON_BUILD_GUIDES = [
  {
    tagZh: '全自动清屏 · 终极毕业套',
    tagEn: 'Endgame Auto-Nuke',
    heroZh: '曜阳零号 SOLARIS-0',
    heroEn: 'SOLARIS-0',
    accent: 'gold',
    zh: {
      title: '戴森星穹天基电网流',
      core: '【戴森星穹 4 件套】+ 太阳穿透炮 + 戴森全能光环',
      items: ['电磁轨道炮 Lv.3（远程贯通）', '无人机机库 Lv.3（全图巡航）', '太阳能发电塔（稳住超载电力）'],
      upgrades: ['优先拿电力超载与全塔射速', '白天必抢 2 座能源中继塔', '装备升星优先主武器与光环'],
      how: '这套是全游戏最爽的挂机清屏神装！4 件套每 12 秒自动从天而降一道金光炮，加上全图超载的电磁轨道炮与无人机群，哪怕开满 6 条星穹试炼词缀也能轻松碾压。',
    },
    en: {
      title: 'Dyson Star Orbital Grid',
      core: 'Dyson Star 4-Piece Set + Solar Piercer + Dyson Halo',
      items: ['Railgun Turret Lv.3', 'Drone Hangar Lv.3', 'Solar Power Towers'],
      upgrades: ['Prioritize Grid Overclock & Turret Fire Rate', 'Capture both Energy Relays'],
      how: 'Auto-drops a golden orbital strike every 12s while overclocked Railguns and Drones shred waves even under 6 Stellar Trial mutators.',
    },
  },
  {
    tagZh: '三秒秒杀领主 · 速通最爽',
    tagEn: 'Boss-Melting Burst',
    heroZh: '女武神九号 VALKYRIE-9',
    heroEn: 'VALKYRIE-9',
    accent: 'cyan',
    zh: {
      title: '虚空核爆暴击流',
      core: '【虚空爆炸 4 件套】+ 虚空双发重炮 + 自动轨道激光',
      items: ['等离子迫击炮 Lv.3（范围破甲）', '连锁闪电塔 Lv.3（控场清小怪）', '冰霜减速塔（黏住领主输出）'],
      upgrades: ['暴击率与暴击伤害拉满', '白天极速扫荡 2 座星核密室', '留好 Q+R 双大招秒杀 Boss 二阶段'],
      how: '追求极限数字的爆发流！虚空双发重炮一枪穿怪带超高暴击，配合冰霜塔减速 Boss，女武神贴脸开 Q 接天基大招 R，裂隙巨兽和虚空君主血条直接瞬蒸发。',
    },
    en: {
      title: 'Void Blast Crit Assassin',
      core: 'Void Blast 4-Piece Set + Twin Void Cannon + Auto Orbital Laser',
      items: ['Plasma Mortar Lv.3', 'Tesla Chain Tower Lv.3', 'Frost Slow Tower'],
      upgrades: ['Max Crit Chance & Crit Damage', 'Raid both Star Vaults early'],
      how: 'Slow the Boss with Frost Towers, rush in with Valkyrie Q volley, and finish with R Orbital Star-Lance to delete health bars in seconds.',
    },
  },
  {
    tagZh: '无尽 15 波稳过 · 铁桶防线',
    tagEn: 'Endless Wave 15 Tank',
    heroZh: '泰坦十号 TITAN-X',
    heroEn: 'TITAN-X',
    accent: 'jade',
    zh: {
      title: '重甲冰雷守城堡垒流',
      core: '【重甲守城 4 件套】+ 黄金吸血圣甲 + 合金防爆墙阵列',
      items: ['外圈合金防爆墙 Lv.3', '中圈冰霜减速塔 + 连锁闪电塔', '内圈脉冲机枪塔 + 迫击炮交叉火力'],
      upgrades: ['先点基地血上限与塔防维修', 'Boss 冲锋时立刻按 E 开堡垒穹顶', '每日星穹试炼高难词缀保底神套'],
      how: '主打一个稳如泰山！外圈防爆墙卡死虫潮、冰雷双塔全程减速麻痹，泰坦顶在最前面开 E 穹顶吸收所有 Boss 范围伤害，新手也能轻松通关第 10 波并挑战第 15 波虚空君主！',
    },
    en: {
      title: 'Siege Fortress Endless Tank',
      core: 'Siege Armor 4-Piece Set + Golden Leech Aegis + Blast Wall Ring',
      items: ['Outer Blast Walls Lv.3', 'Frost + Tesla CC Ring', 'Pulse + Mortar Crossfire'],
      upgrades: ['Boost Beacon HP & Auto-Repair', 'Pop E Fortress Dome during Boss slams'],
      how: 'Rock-solid defense ring that traps and slows hordes while Titan absorbs every boss shockwave — ideal for clearing Endless Wave 15.',
    },
  },
] as const;

export const ALL_GALLERY_SHOTS = [
  { id: 'panda-0', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-select.webp', tagZh: '竹林无双', tagEn: 'Bamboo Guardians', titleZh: '三大熊猫侠客 · 自由选人', titleEn: 'Three Panda Heroes', descZh: '山岚、青团、石墨三种截然不同的爽快打击节奏', descEn: 'Three totally different martial arts playstyles' },
  { id: 'panda-1', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-combat-live.webp', tagZh: '竹林无双', tagEn: 'Bamboo Guardians', titleZh: '竹林走位 · 丝滑清怪', titleEn: 'Fluid Grove Combat', descZh: '自动锁敌攻击，满地灵竹与铜钱吸不停', descEn: 'Auto-aiming combat with satisfying bamboo & coin pickups' },
  { id: 'panda-2', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-upgrade.webp', tagZh: '竹林无双', tagEn: 'Bamboo Guardians', titleZh: '升级三选一 · 即时变强', titleEn: 'Level-Up 3-Card Draft', descZh: '清晰展示前后属性变化，每波赠送免费刷新', descEn: 'Instant power spikes with live stat comparisons' },
  { id: 'panda-3', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-shop.webp', tagZh: '竹林无双', tagEn: 'Bamboo Guardians', titleZh: '24 件宝物 · 自由锁定合成', titleEn: '24 Relics & Weapon Shop', descZh: '心仪神装随时锁定，武器升满触发金光觉醒', descEn: 'Lock core relics and upgrade weapons to divine evolutions' },
  { id: 'panda-4', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-boss.webp', tagZh: '竹林无双', tagEn: 'Bamboo Guardians', titleZh: '第 10 波 · 腐竹巨灵降临', titleEn: 'Wave 10 Boss Showdown', descZh: '霸气卷轴登场，多阶段变身与全屏弹幕预警', descEn: 'Multi-phase final boss with dramatic telegraph dodging' },
  { id: 'beacon-0', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-hero.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '曙光前哨 · 3D 废土全景', titleEn: 'Outpost Dawn 3D Vista', descZh: '方舟信标与高空戴森星环，开启末日守卫战', descEn: 'Defend humanity’s last ark beacon under the Dyson ring' },
  { id: 'beacon-1', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-armory.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '360° 机甲装备库 · 实体换装', titleEn: '360° 3D Mech Armory', descZh: '20 件实体挂件实时穿戴，凑齐四件套激活共鸣', descEn: '20 visible 3D attachments and 4 game-changing set bonuses' },
  { id: 'beacon-2', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-superlaser.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '天基恒星裂解炮 · 一击清屏', titleEn: 'Orbital Star-Lance Strike', descZh: '满能按 R 召唤 44 米贯天光柱，瞬间融化泰坦领主', descEn: 'Call down a massive 44m orbital beam on boss waves' },
  { id: 'beacon-3', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-boss.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '虚空君主 · 星蚀级终极挑战', titleEn: 'Void Sovereign Finale', descZh: '八大满级炮塔齐射，挑战无尽第 15 波终极领主', descEn: 'Face the Void Sovereign with 8 maxed defense turrets' },
  { id: 'beacon-4', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-trials.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '星穹试炼 · 每日高难挑战', titleEn: 'Daily Stellar Trials', descZh: '6 条高危词缀自由叠加，每天都有新挑战与丰厚奖励', descEn: 'Stack 6 risk-reward mutators and conquer daily seeds' },
] as const;
