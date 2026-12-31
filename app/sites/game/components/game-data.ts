export type Lang = 'zh' | 'en';
export type Realm = 'dual' | 'panda' | 'beacon' | 'shadow';
export type GenreFilter = 'all' | 'open-world-arpg' | 'action-roguelite' | 'mecha-td';
export type PandaUnitId = 'shanlan' | 'qingtuan' | 'shimo';
export type BeaconUnitId = 'solaris' | 'echo' | 'titan' | 'valkyrie';

export const GAME_URLS = {
  shadowPlay: 'https://game.pidanzz.com/shadow-realm/',
  pandaPlay: 'https://game.pidanzz.com/panda/',
  beaconPlay: 'https://game.pidanzz.com/wasteland-survival/',
  shadowPage: '/abyss-chronicle/',
  pandaPage: '/bamboo-guardians/',
  beaconPage: '/last-beacon/',
  pandaGuide: '/guides/bamboo-guardians-builds/',
  beaconGuide: '/guides/last-beacon-defense/',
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
  id: 'shadow' | 'panda' | 'beacon';
  genre: 'open-world-arpg' | 'action-roguelite' | 'mecha-td';
  playUrl: string;
  detailUrl: string;
  coverImg: string;
  cutoutImg?: string;
  videoSrc?: string;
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
    id: 'shadow',
    genre: 'open-world-arpg',
    playUrl: GAME_URLS.shadowPlay,
    detailUrl: GAME_URLS.shadowPage,
    coverImg: '/sites/game/shadow-realm-cover.webp',
    zh: {
      genreLabel: '3D 写实暗黑 ARPG · 无缝开放世界',
      hotTag: '🆕 全新大作上线',
      name: '暗影纪元：遗忘圣域',
      sub: '传奇暗黑刷宝 · 三职业 27 节点技能树 · 云端账号存档',
      hook: '浏览器直开 3D 写实 PBR 暗黑奇幻开放世界！化身狂战士、烈焰法师或暗影召唤师，纵横勇者庇护城、翡翠古林、幽冥矿洞与赤月熔岩魔窟；挑战腐朽古树王、白骨领主与深渊领主，狂爆暗金套装、冲层无尽秘境、体验采药垂钓炼金与 15 项成就殿堂，更支持云端账号同步、多角色共享仓库与全服行会拍卖行！',
      pills: ['三职业 & 27 节点技能树', '3D 写实首领 & 暗金神装', '采药钓鱼炼金 · 云端存档'],
      metrics: [
        ['3 大', '职业 & 技能树'],
        ['4 大', '无缝开放生态区'],
        ['8 章', '主线 & 支线成就'],
        ['云端', '账号多角 & 行会'],
      ],
      playCta: '立即踏入遗忘圣域',
      detailCta: '查看玩法 & 职业专题',
    },
    en: {
      genreLabel: '3D Photoreal Dark Fantasy ARPG · Open World',
      hotTag: '🆕 Brand New Launch',
      name: 'Shadow Realm: Forgotten Sanctuary',
      sub: 'Diablo-Style Loot ARPG · 3 Classes & Skill Trees · Cloud Accounts',
      hook: 'Launch a photoreal PBR 3D open-world dark fantasy ARPG right in your browser! Play Warrior, Flame Mage, or Shadow Summoner across Sanctuary, Darkwood, Bonegrave Mine, and Lava Cavern. Slay world bosses for legendary sets, push Endless Rifts, gather herbs, fish & brew elixirs, unlock 15 achievements, and sync your roster in the cloud!',
      pills: ['3 Classes & 27-Node Trees', 'Photoreal Bosses & Loot Beams', 'Herbalism/Fishing · Cloud Save'],
      metrics: [
        ['3', 'Classes & Skill Trees'],
        ['4', 'Seamless 3D Biomes'],
        ['8 Ch.', 'Story & Side Quests'],
        ['Cloud', 'Accounts & Guilds'],
      ],
      playCta: 'Enter Shadow Realm Free',
      detailCta: 'Classes & Features',
    },
  },
  {
    id: 'panda',
    genre: 'action-roguelite',
    playUrl: GAME_URLS.pandaPlay,
    detailUrl: GAME_URLS.pandaPage,
    coverImg: '/sites/game/panda-bg.webp',
    cutoutImg: '/sites/game/panda-shanlan.webp',
    videoSrc: VIDEOS.panda.src,
    zh: {
      genreLabel: '国风高清 2D 动作肉鸽 · 割草爽游',
      hotTag: '🔥 v2.0 焕新上线',
      name: '竹林无双',
      sub: '高清 2D 潮玩手办 · 竹林武馆永久变强 · 8 秒无双狂热',
      hook: '全新高清 2D 潮玩手办画风秒开不卡顿！化身 3 位熊猫侠客迎战十波妖潮，连斩 5 阶触发 8 秒无双狂热爆发，每波抢悬赏、波末全屏磁吸，12 项实时江湖功勋领不停；战后进竹林武馆修习 6 大永久秘技，输了也攒灵竹魄越打越强，还能挑战无双狂潮（+35%）与宗师修罗（+60%），配齐 24 件宝物决战第 10 波腐竹巨灵 Boss！',
      pills: ['竹林武馆 6 大永久秘技', '5 阶连斩 & 8 秒狂热', '三大试炼 · 波末全屏磁吸'],
      metrics: [
        ['6 大', '武馆永久秘技'],
        ['3 大', '高奖试炼模式'],
        ['24 件', '宝物 + 神兵觉醒'],
        ['12 项', '实时江湖功勋'],
      ],
      playCta: '立即免费开玩',
      detailCta: '进入专题 & 攻略',
    },
    en: {
      genreLabel: 'HD 2D Wuxia Action Roguelite · Horde Slasher',
      hotTag: '🔥 v2.0 Now Live',
      name: 'Bamboo Guardians',
      sub: 'HD 2D Toy-Figure Art · Permanent Dojo · 8s Fever Mode',
      hook: 'Crisp HD 2D vinyl-toy visuals that launch instantly with zero lag! Play 3 panda heroes across 10 waves: chain 5 combo tiers into 8s Fever Mode, clear wave bounties with end-of-wave full-screen magnet, and unlock 12 live Martial Deeds. Spend Spirit Bamboo Souls on 6 permanent Bamboo Dojo skills, tackle 3 Trial Modes (+35% / +60% rewards), draft 24 relics, and fell Wave 10’s Blighted Guardian Boss!',
      pills: ['6 Permanent Dojo Skills', '5-Tier Combo & 8s Fever', '3 Trial Modes · Full Magnet'],
      metrics: [
        ['6', 'Dojo Perm Skills'],
        ['3', 'Trial Difficulties'],
        ['24', 'Relics & Evolutions'],
        ['12', 'Live Martial Deeds'],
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
      hotTag: '⚡ 无尽余烬大更新',
      name: '最后信标：地球余烬',
      sub: '昼夜循环策略 · 机甲形态进化 · 44 米天基光柱清屏',
      hook: '白天采矿铺设八大工业炮塔、奇袭废土星核密室夺宝；夜晚驾驶 4 台可进化机甲迎战虫潮，凑齐四件套共鸣，按 R 召唤 44 米天基恒星裂解炮一击清屏！迎战巨型近战领主、星蚀暗影领主与终极虚空领主二阶段狂暴，征服今日星穹试炼与无尽余烬协议！',
      pills: ['昼夜循环 · 星核密室夺宝', '机甲形态进化 & 四件套', '今日星穹试炼 & 无尽余烬'],
      metrics: [
        ['4 台', '可进化武装机甲'],
        ['44 米', '天基恒星裂解炮'],
        ['3 尊', '二阶段狂暴领主'],
        ['无尽', '星穹试炼 & 余烬协议'],
      ],
      playCta: '立即部署前哨',
      detailCta: '进入专题 & 攻略',
    },
    en: {
      genreLabel: '3D Mecha Tower Defense · Survival Roguelite',
      hotTag: '⚡ Endless Embers Live',
      name: 'Last Beacon: Ashes of Terra',
      sub: 'Day/Night Strategy · Mech Evolution · 44m Orbital Star-Lance',
      hook: 'Mine resources, snap-build 8 defense turrets, and raid Star-Core Vaults by day; pilot 4 evolving mechs with 4-piece set synergies by night, and press R to drop a 44m Orbital Star-Lance! Outlast phase-2 enrages from the Colossal Melee Lord, Eclipse Shadow Lord, and Void Sovereign across Daily Stellar Trials and Endless Embers Protocol!',
      pills: ['Day/Night & Star Vaults', 'Mech Evolution & 4-Pc Sets', 'Daily Trials & Endless Embers'],
      metrics: [
        ['4', 'Evolving Mechs'],
        ['44m', 'Orbital Star-Lance'],
        ['3', '2-Phase Giant Bosses'],
        ['Endless', 'Trials & Embers Mode'],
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
      desc: '专为爽刷党打造的终极指挥机甲。自带穿透大激光与金色增幅塔，机甲形态进化后火力再度飙升，凑齐「戴森星穹四件套」每 12 秒天上自动落一发金光炮！',
      kit: 'Q 穿透大激光 · E 金色增幅塔 · R 44 米天基恒星裂解炮',
    },
    en: {
      name: 'SOLARIS-0 · Dyson Commander',
      role: 'Grid Overclock · Peak Power',
      motto: '"Supercharge every turret on the map and rain golden orbital beams!"',
      desc: 'Commands Dyson halos and prism lances with dramatic mech evolution stages. Equip the 4-piece Dyson Star set to auto-fire golden orbital strikes every 12 seconds!',
      kit: 'Q Piercing Laser · E Solar Amplifier · R 44m Orbital Star-Lance',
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
      desc: '自带造塔省钱天赋与一键全塔超频维修，容错率极高。前期快速滚雪球铺满防线，新手第一局通关并挺进无尽余烬协议的绝佳拍档。',
      kit: 'Q 天降轰炸 · E 全塔超频维修 · 工兵造塔省钱天赋',
    },
    en: {
      name: 'ECHO-7 · Combat Engineer',
      role: 'Best Starter · Fast Build',
      motto: '"Build full railgun fortresses while others are still farming scrap!"',
      desc: 'Cheaper turret builds plus map-wide overclock repair. Easiest mech for snowballing your economy, clearing Wave 10, and launching into Endless Embers.',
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
      motto: '“展开巨型护盾穹顶，硬吃领主二阶段狂暴重击纹丝不动！”',
      desc: '血量与护盾双拉满的钢铁巨兽，E 技能展开能量穹顶帮炮塔和基地挡下三大领主的狂暴重击，冲刺无尽余烬协议高波次的安全感来源。',
      kit: 'Q 重锤震荡 · E 堡垒护盾穹顶 · 重甲守城套装核心',
    },
    en: {
      name: 'TITAN-X · Heavy Bastion',
      role: 'Max Armor · Shield Dome',
      motto: '"Deploy the Fortress Dome and laugh off phase-2 boss enrages!"',
      desc: 'Unmatched armor and shields with a deployable Fortress Dome — built to survive phase-2 boss slams and deep Endless Embers waves.',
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
      motto: '“满图飞驰抢光星核密室，贴脸爆发三秒融化狂暴领主！”',
      desc: '极致移速与暴击爆发，白天能在最短时间内扫光废土星核密室和能源中继塔，搭配虚空爆炸四件套在领主二阶段瞬间灌满爆发伤害。',
      kit: 'Q 幻影齐射 · E 过载推进 · 虚空爆炸高爆套装核心',
    },
    en: {
      name: 'VALKYRIE-9 · Phantom Striker',
      role: 'Crit Burst · Vault Raider',
      motto: '"Clear every Star-Core Vault by dusk and melt enraged Bosses in seconds!"',
      desc: 'Blistering speed and lethal crit scaling. Dominates daytime Star-Core Vault raids and Void Blast burst kills.',
      kit: 'Q Phantom Volley · E Overdrive Dash · Void Blast Core',
    },
  },
] as const;

export const PANDA_TUTORIAL_STEPS = [
  {
    step: '01',
    img: '/sites/game/panda-combat-live.webp',
    zh: {
      title: '走位连斩 · 触发 8 秒无双狂热',
      desc: '电脑用 WASD / 方向键、手机拖左侧摇杆走位，侠客自动锁定妖物出招！保持连续击杀冲上 5 阶连斩段位，即可点燃八角金焰气场进入 8 秒「无双狂热」，攻速与伤害全面暴涨！',
      tip: '小技巧：每波结束会自动全屏磁吸所有遗落灵竹与铜钱，放心追怪续连斩，别为了回头捡钱断连击！',
    },
    en: {
      title: 'Chain Combos into 8s Fever Mode',
      desc: 'Move with WASD/Arrows or the mobile joystick while your hero auto-attacks. Keep slaying to climb 5 combo ranks and ignite 8s golden Fever Mode for massive speed and damage boosts!',
      tip: 'Tip: End-of-wave full-screen magnet scoops up every drop automatically — stay aggressive and keep your combo alive!',
    },
  },
  {
    step: '02',
    img: '/sites/game/panda-v2-dash.webp',
    zh: {
      title: '踏风无敌闪避 · 顺手抢悬赏功勋',
      desc: '被妖潮包夹或脚下出现红圈预警时，立刻按 SPACE（手机点右下角闪避键）拉出翠玉残影，闪避瞬间全身无敌直接穿怪脱身！留意左上角每波悬赏挑战，达成后直领额外赏金与 12 项江湖功勋！',
      tip: '小技巧：闪避不仅能保命，还能贴脸抢杀高价值悬赏怪、第一时间续上连斩计时。',
    },
    en: {
      title: 'Invincible Dash & Wave Bounties',
      desc: 'Tap SPACE (or mobile Dash) whenever surrounded or facing red telegraphs — you turn invincible and phase straight through enemies! Complete each wave’s Bounty Challenge for bonus coins and 12 live Martial Deeds.',
      tip: 'Tip: Use dash offensively to snipe bounty targets and extend your Fever timer!',
    },
  },
  {
    step: '03',
    img: '/sites/game/panda-v2-dojo.webp',
    zh: {
      title: '竹林武馆 6 大秘技 · 输了也越打越强',
      desc: '每局结束都会按波次、击杀与功勋结算「灵竹魄」，就算翻车也不白打！回大厅进竹林武馆永久升级 6 大秘技，实力稳了再去挑战「无双狂潮（+35%）」与「宗师修罗（+60%）」高倍刷魄！',
      tip: '加点优先级：开荒先点生命与攻击稳过前 5 波，再点铜钱收益与暴击，后期爽感直接起飞。',
    },
    en: {
      title: 'Bamboo Dojo: 6 Permanent Skills',
      desc: 'Every run — win or lose — awards Spirit Bamboo Souls! Spend them in the Bamboo Dojo to permanently upgrade 6 core skills, then jump into Unrivaled Frenzy (+35%) and Grandmaster Asura (+60%) for faster gains.',
      tip: 'Priority: Level Max HP & Attack first for smooth early clears, then Coin Gain & Crit to snowball.',
    },
  },
  {
    step: '04',
    img: '/sites/game/panda-shot-boss.webp',
    zh: {
      title: '神兵觉醒 · 决战第 10 波腐竹巨灵',
      desc: '战间商店看中核心宝物可先点「锁定」，把专属主武器升到 Lv.5 并集齐对应觉醒宝物立刻触发金光觉醒！第 10 波面对腐竹巨灵 Boss，盯紧地面预警圈闪避穿插无双狂热即可通关封神。',
      tip: '觉醒公式：山岚=武道腰带 ｜ 青团=风羽 ｜ 石墨=镇岳石',
    },
    en: {
      title: 'Awaken Divine Gear & Fell Wave 10 Boss',
      desc: 'Lock key relics in the shop and reach Lv.5 on your signature weapon + matching relic to awaken golden Divine Gear! Dodge the Blighted Guardian’s ground rings on Wave 10 and burst it down during Fever Mode.',
      tip: 'Recipes: Shanlan + Martial Belt | Qingtuan + Wind Feather | Shimo + Mountain Stone',
    },
  },
] as const;

export const PANDA_BUILD_GUIDES = [
  {
    tagZh: '新手强烈推荐 · 武馆开荒神流',
    tagEn: 'Best Starter & Dojo Farmer',
    heroZh: '山岚',
    heroEn: 'Shanlan',
    accent: 'jade',
    zh: {
      title: '狂热旋风吸血永动机流',
      core: '青竹杖 Lv.5 + 武道腰带 → 觉醒【盘龙青竹】',
      items: ['武道腰带（必买觉醒）', '食神饭盒（每波回血）', '旋转竹刃（贴身续连斩）', '竹露丸（拉高血限）'],
      upgrades: ['武馆优先：气血 + 攻击 + 铜钱收益', '局内必拿：横扫千军 + 疾风连式', '荆棘皮毛（贴脸反伤保连斩）'],
      how: '山岚大范围横扫最容易一路维持 5 阶连斩！一旦触发 8 秒无双狂热，每第 4 下的 180° 旋风吸血直接拉满频率；搭配旋转竹刃贴身清怪，波末全屏磁吸稳稳发育，开荒通关和刷无双狂潮（+35%）灵竹魄都极度安逸。',
    },
    en: {
      title: 'Fever Whirlwind Leech Juggernaut',
      core: 'Bamboo Staff Lv.5 + Martial Belt → Coiling Dragon Bamboo',
      items: ['Martial Belt (Evolution)', 'Food God Lunchbox', 'Spinning Bamboo Blade', 'Bamboo Dew Pill'],
      upgrades: ['Dojo Priority: Max HP + Attack + Coin Gain', 'In-Run: Grand Sweep + Gale Combo', 'Thorn Fur'],
      how: 'Shanlan’s wide cleave easily holds a 5-tier combo into 8s Fever Mode, rapidly triggering his 4th-hit healing cyclone. Effortless for Wave 10 clears and farming +35% Unrivaled Frenzy souls.',
    },
  },
  {
    tagZh: '连斩冲榜 · 极度解压',
    tagEn: 'High-Combo Bullet Heaven',
    heroZh: '青团',
    heroEn: 'Qingtuan',
    accent: 'cyan',
    zh: {
      title: '无双狂热飞叶暴雨流',
      core: '飞叶镖 Lv.5 + 风羽 → 觉醒【万叶归宗】',
      items: ['风羽（必买觉醒）', '双生竹（额外投射物）', '竹弩机关（自动火力台）', '碧玉眼罩（暴击拉满）'],
      upgrades: ['武馆优先：暴击 + 移速 + 攻击', '局内必拿：竹叶连射 + 疾风连式', '沉肩坠肘（全伤害拉爆）'],
      how: '青团跑得最快，全图远程锁敌几乎不会断连斩，是刷「无双狂热」与每波悬赏挑战的绝顶好手！前期抢双生竹配自动竹弩，进狂热后满屏追踪翠叶瞬间融化第 6 波精英妖群与第 10 波腐竹巨灵。',
    },
    en: {
      title: 'Fever Leaf-Storm Kiting Build',
      core: 'Leaf Darts Lv.5 + Wind Feather → Myriad Leaf Return',
      items: ['Wind Feather (Evolution)', 'Twin Bamboo (+Projectiles)', 'Bamboo Turret', 'Jade Eyepatch'],
      upgrades: ['Dojo Priority: Crit + Move Speed + Attack', 'In-Run: Leaf Volley + Gale Combo', 'Rooted Strike'],
      how: 'Qingtuan’s non-stop ranged locking keeps combos maxed for constant 8s Fever Mode bursts. Stack projectiles and Bamboo Turrets to melt Wave 6 elites and the Wave 10 Boss.',
    },
  },
  {
    tagZh: '宗师修罗 +60% · 反震清屏',
    tagEn: 'Grandmaster Asura (+60%) Tank',
    heroZh: '石墨',
    heroEn: 'Shimo',
    accent: 'gold',
    zh: {
      title: '铁壁破盾核爆修罗流',
      core: '铁竹盾 Lv.5 + 镇岳石 → 觉醒【不动如山】',
      items: ['镇岳石（必买觉醒）', '太极玉（护盾增/破触发气功波）', '倒刺背甲（接触反伤）', '铁护腕（叠护甲）'],
      upgrades: ['武馆优先：气血 + 护甲韧性 + 攻击', '局内必拿：食铁之体 + 荆棘皮毛', '竹息养生（稳血线）'],
      how: '征服「宗师修罗（+60% 灵竹魄）」模式的王牌逃课套路！石墨每 8 秒自带护盾，搭配「太极玉」在生盾与破盾瞬间各炸一次大范围气功波，越高压的怪海反而越快帮石墨叠满狂热连斩，站撸 Boss 毫无压力。',
    },
    en: {
      title: 'Taiji Shield-Blast Asura Tank',
      core: 'Iron Shield Lv.5 + Mountain Stone → Immovable Bear Mountain',
      items: ['Mountain Stone (Evolution)', 'Taiji Jade (Shield Qi Wave)', 'Barbed Backplate', 'Iron Bracer'],
      upgrades: ['Dojo Priority: Max HP + Defense + Attack', 'In-Run: Iron Constitution + Thorn Fur', 'Bamboo Vitality'],
      how: 'The safest way to conquer Grandmaster Asura (+60% Soul reward). Taiji Jade blasts AoE Qi waves every time Shimo gains or breaks his 8s shield, turning dense hordes into instant Fever fuel!',
    },
  },
] as const;

export const BEACON_TUTORIAL_STEPS = [
  {
    step: '01',
    img: '/sites/game/beacon-build-towers.webp',
    zh: {
      title: '昼夜循环策略 · 按 B 一键铺防线',
      desc: '白天没有大波虫潮，抓紧出门采矿攒废料与晶核！回到曙光前哨直接按 B 键（或点右上角「蓝图 B」），1 秒按黄金环形阵位自动铺好 6 座炮塔与电网，省时又稳固。',
      tip: '快捷键：1-8 切换八大炮塔 ｜ B 一键戴森围防蓝图',
    },
    en: {
      title: 'Day/Night Loop · Press B for 1-Click Base',
      desc: 'Mine scrap & crystal veins before nightfall. Back at Outpost Dawn, press B to snap-deploy a 6-turret golden defensive ring in a single click!',
      tip: 'Hotkeys: 1-8 Defense Turrets | B Instant Dyson Blueprint',
    },
  },
  {
    step: '02',
    img: '/sites/game/beacon-star-vault.webp',
    zh: {
      title: '奇袭星核密室 · 抢传说实体神装',
      desc: '废土外围藏着发光的「古星核密室」方尖碑与能源中继塔！趁白天踩亮符文圈干掉 2 名精英守卫，密室破壁直爆海量晶核、免费三选一与传说级 3D 装备空投！',
      tip: '小技巧：先占领能源中继塔给全图炮塔增压，再顺路清完 2 座星核密室，第 3 夜起直接滚雪球！',
    },
    en: {
      title: 'Raid Star-Core Vaults for Legendaries',
      desc: 'Spot glowing obsidian Star-Core Vaults out in the dunes? Step into the rune ring during daylight, defeat 2 elite guards, and loot massive crystals, free upgrades, and 3D legendary gear!',
      tip: 'Tip: Claim Energy Relays first to supercharge turrets, then sweep both Star-Core Vaults early.',
    },
  },
  {
    step: '03',
    img: '/sites/game/beacon-shot-armory.webp',
    zh: {
      title: '机甲形态进化 · 凑齐四件套共鸣',
      desc: '按 I 打开 360° 装备库，为机甲穿戴实体武器、护甲、挂件与核心芯片！升级解锁炫酷的机甲形态进化，同套装穿满 4 件立即激活恐怖共鸣特效，还能把常用配装存进 3 个预设槽位！',
      tip: '小技巧：多余碎片直接点「升星强化 +3」，属性最高翻 1.75 倍，还能一键「自动最强配装」。',
    },
    en: {
      title: 'Mech Evolution & 4-Piece Set Synergies',
      desc: 'Press I for the 360° Armory to equip visible weapons, armor, wings, and cores! Evolve your mech form as you power up, complete 4-piece sets for huge passive procs, and save 3 presets.',
      tip: 'Tip: Forge gear up to +3 for 1.75× stats, or click Auto Best Loadout anytime!',
    },
  },
  {
    step: '04',
    img: '/sites/game/beacon-shot-superlaser.webp',
    zh: {
      title: '44 米天基裂解炮 · 迎战无尽余烬',
      desc: '巨型近战领主、星蚀暗影领主与终极虚空领主均拥有「二阶段狂暴」！冲刺躲开红圈，等戴森环满能按 R 轰出 44 米天基恒星裂解炮一击融化！守住第 10 波后继续挑战「今日星穹试炼」与「无尽余烬协议」！',
      tip: '小技巧：把 R 天基大招留到领主进入二阶段狂暴瞬间释放，直接打断攻势一锤定音！',
    },
    en: {
      title: '44m Star-Lance & Endless Embers Protocol',
      desc: 'All 3 colossal lords trigger fierce Phase-2 enrages! Dash out of red zones and press R when charged to fire a 44m Orbital Star-Lance. Beat Wave 10 to push Daily Stellar Trials and Endless Embers Protocol!',
      tip: 'Tip: Save your R Orbital Beam for a Boss’s Phase-2 enrage to melt it before it overwhelms your walls!',
    },
  },
] as const;

export const BEACON_BUILD_GUIDES = [
  {
    tagZh: '全自动清屏 · 星穹试炼毕业套',
    tagEn: 'Daily Trials Endgame Auto-Nuke',
    heroZh: '曜阳零号 SOLARIS-0',
    heroEn: 'SOLARIS-0',
    accent: 'gold',
    zh: {
      title: '戴森星穹天基电网流',
      core: '【戴森星穹 4 件套】+ 太阳穿透炮 + 戴森全能光环',
      items: ['电磁轨道炮 Lv.3（远程贯通）', '无人机机库 Lv.3（全图巡航）', '太阳能发电塔（稳住超载电力）'],
      upgrades: ['白天必抢 2 座星核密室与能源中继塔', '优先机甲形态进化与全塔电力超载', '留好 R 44 米天基炮专秒领主二阶段'],
      how: '全游戏最爽的挂机清屏毕业套！四件套共鸣每 12 秒自动天降金光炮，加上全图超载的电磁轨道炮与无人机群，哪怕在「今日星穹试炼」叠满 6 条词缀也能从容碾压三大领主。',
    },
    en: {
      title: 'Dyson Star Orbital Grid',
      core: 'Dyson Star 4-Piece Set + Solar Piercer + Dyson Halo',
      items: ['Railgun Turret Lv.3', 'Drone Hangar Lv.3', 'Solar Power Towers'],
      upgrades: ['Raid 2 Star-Core Vaults & Energy Relays early', 'Prioritize Mech Evolution & Grid Overclock', 'Hold R Star-Lance for Boss Phase 2'],
      how: 'Auto-drops a golden orbital strike every 12s while overclocked Railguns and Drones shred waves — even under all 6 Daily Stellar Trial mutators.',
    },
  },
  {
    tagZh: '三秒融化狂暴领主 · 速刷密室',
    tagEn: 'Phase-2 Boss-Melting Burst',
    heroZh: '女武神九号 VALKYRIE-9',
    heroEn: 'VALKYRIE-9',
    accent: 'cyan',
    zh: {
      title: '星核密室速掠 · 虚空暴击流',
      core: '【虚空爆炸 4 件套】+ 虚空双发重炮 + 自动轨道激光',
      items: ['等离子迫击炮 Lv.3（范围破甲）', '连锁闪电塔 Lv.3（控场清小怪）', '冰霜减速塔（黏住星蚀暗影领主）'],
      upgrades: ['第 1-2 白天极速清光全部星核密室', '暴击率、暴击伤害与武器升星拉满', '领主二阶段狂暴瞬间交 Q + R 双连爆发'],
      how: '女武神超高移速能把白天每一秒压榨到极致，比别人早两波凑齐虚空爆炸四件套！冰霜塔黏住高速突进的星蚀暗影领主后，贴脸开 Q 接 44 米天基炮 R，二阶段血条直接瞬蒸发。',
    },
    en: {
      title: 'Vault-Raider Void Crit Assassin',
      core: 'Void Blast 4-Piece Set + Twin Void Cannon + Auto Orbital Laser',
      items: ['Plasma Mortar Lv.3', 'Tesla Chain Tower Lv.3', 'Frost Slow Tower'],
      upgrades: ['Sweep all Star-Core Vaults on Days 1-2', 'Max Crit & weapon +3 forging', 'Combo Q + R on Boss Phase-2 enrage'],
      how: 'Valkyrie’s speed clears Star-Core Vaults faster than any mech. Slow the Eclipse Shadow Lord with Frost Towers, then unleash Q + 44m Star-Lance to erase Phase 2 in seconds.',
    },
  },
  {
    tagZh: '无尽余烬协议 · 铁桶冲榜阵',
    tagEn: 'Endless Embers Protocol Tank',
    heroZh: '泰坦十号 TITAN-X',
    heroEn: 'TITAN-X',
    accent: 'jade',
    zh: {
      title: '重甲冰雷堡垒 · 无尽余烬流',
      core: '【重甲守城 4 件套】+ 黄金吸血圣甲 + 合金防爆墙阵列',
      items: ['外圈合金防爆墙 Lv.3（硬吃近战领主）', '中圈冰霜减速塔 + 连锁闪电塔', '内圈脉冲机枪塔 + 迫击炮交叉火力'],
      upgrades: ['先按 B 蓝图起阵，再补双层外墙与维修', '领主二阶段狂暴立刻按 E 开堡垒穹顶', '无尽余烬协议优先拿基地上限与减速词条'],
      how: '专攻「无尽余烬协议」高波次的铁桶神阵！外圈防爆墙卡死虫潮与巨型近战领主，冰雷双塔全程减速麻痹，泰坦顶在阵前开 E 堡垒穹顶替炮塔吃下终极虚空领主的全屏轰炸，稳稳刷新无尽记录！',
    },
    en: {
      title: 'Siege Fortress Endless Embers Tank',
      core: 'Siege Armor 4-Piece Set + Golden Leech Aegis + Blast Wall Ring',
      items: ['Outer Blast Walls Lv.3', 'Frost + Tesla CC Ring', 'Pulse + Mortar Crossfire'],
      upgrades: ['Start with B Blueprint, then reinforce outer walls', 'Pop E Fortress Dome during Boss Phase 2', 'Prioritize Beacon HP & slow perks in Endless Embers'],
      how: 'Built specifically for deep Endless Embers Protocol runs. Outer blast walls and Frost+Tesla rings stall waves while Titan’s E Dome absorbs Void Sovereign nukes.',
    },
  },
] as const;

export const ALL_GALLERY_SHOTS = [
  { id: 'panda-0', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-combat-live.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '高清 2D 无双狂热 · 28× 连斩金焰', titleEn: 'HD 2D Fever Mode · 28× Golden Flame', descZh: '连斩冲上高段位爆发 8 秒无双狂热，八角金焰气场横扫竹林', descEn: 'Chain combos into 8s Fever Mode with blazing octagonal golden aura' },
  { id: 'panda-1', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-boss.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '第 10 波 · 石墨迎战腐竹巨灵 Boss', titleEn: 'Wave 10 · Shimo vs. Blighted Guardian', descZh: '终极 Boss 降临配每波悬赏贺榜，铁竹盾正面硬撼多阶段弹幕', descEn: 'Final boss showdown with live bounty banners and shield-counter combat' },
  { id: 'panda-2', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-v2-dojo.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '竹林武馆 · 6 大永久秘技养成', titleEn: 'Bamboo Dojo · 6 Permanent Skills', descZh: '每局结算灵竹魄跨局升级，输了也攒成长、越打越无双', descEn: 'Spend Spirit Bamboo Souls across runs to grow permanently stronger' },
  { id: 'panda-3', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-shot-select.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '出战大厅 · 功勋与三大试炼模式', titleEn: 'Hero Hall · Deeds & 3 Trial Modes', descZh: '灵竹魄余额、12 项江湖功勋与标准 / 无双狂潮 / 宗师修罗自由切换', descEn: 'Track Souls, 12 Martial Deeds, and Standard / +35% / +60% Trial Modes' },
  { id: 'panda-4', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-v2-wave6.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '第 6 波 · 青团迎战五大妖物群像', titleEn: 'Wave 6 · Qingtuan vs. 5 Demon Types', descZh: '潮玩手办质感拉满，青团高速风筝漫天飞叶清扫特色妖潮', descEn: 'Crisp toy-figure monsters swarmed by Qingtuan’s homing leaf barrages' },
  { id: 'panda-5', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-v2-dash.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '山岚踏风无敌闪避 · 翠玉残影', titleEn: 'Shanlan Wind-Step Invincible Dash', descZh: '空格一键无敌穿怪，翠玉残影丝滑脱身反手旋风吸血', descEn: 'Phase straight through dense packs leaving jade afterimages behind' },
  { id: 'panda-6', game: 'panda' as const, href: GAME_URLS.pandaPlay, img: '/sites/game/panda-v2-result.webp', tagZh: '竹林无双 v2.0', tagEn: 'Bamboo Guardians v2.0', titleZh: '战后灵竹魄结算 · 清晰升级进度', titleEn: 'Post-Run Soul Breakdown & Dojo Progress', descZh: '透明展示波次、击杀与试炼加成，直指下一级武馆秘技目标', descEn: 'Clear breakdown of wave, kill, and trial bonuses toward your next skill' },
  { id: 'beacon-0', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-hero.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '曙光前哨 · 3D 废土全景', titleEn: 'Outpost Dawn 3D Vista', descZh: '方舟信标与高空戴森星环，开启末日守卫战', descEn: 'Defend humanity’s last ark beacon under the Dyson ring' },
  { id: 'beacon-1', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-armory.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '360° 机甲装备库 · 形态进化与换装', titleEn: '360° 3D Mech Armory & Evolution', descZh: '20 件实体挂件实时穿戴，凑齐四件套激活共鸣特效', descEn: '20 visible 3D attachments, mech evolutions, and 4-piece set bonuses' },
  { id: 'beacon-2', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-superlaser.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '44 米天基恒星裂解炮 · 一击清屏', titleEn: '44m Orbital Star-Lance Strike', descZh: '满能按 R 召唤贯天光柱，瞬间融化狂暴领主', descEn: 'Call down a massive 44m orbital beam on enraged bosses' },
  { id: 'beacon-3', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-shot-boss.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '三大巨型领主 · 二阶段狂暴决战', titleEn: '3 Colossal Lords · Phase-2 Showdown', descZh: '八大满级炮塔齐射，决战终极虚空领主与无尽余烬协议', descEn: 'Face the Void Sovereign and Endless Embers with 8 maxed turrets' },
  { id: 'beacon-4', game: 'beacon' as const, href: GAME_URLS.beaconPlay, img: '/sites/game/beacon-trials.webp', tagZh: '最后信标：地球余烬', tagEn: 'Last Beacon', titleZh: '今日星穹试炼 · 无尽高难挑战', titleEn: 'Daily Stellar Trials & Endless Mode', descZh: '6 条高危词缀自由叠加，每天都有新挑战与丰厚神装奖励', descEn: 'Stack 6 risk-reward mutators and conquer fresh daily challenges' },
] as const;

export interface UpdatePatchNote {
  id: string;
  game: 'shadow' | 'panda' | 'beacon';
  version: string;
  date: string;
  playUrl: string;
  detailUrl: string;
  guideUrl?: string;
  zh: {
    tag: string;
    title: string;
    highlights: readonly string[];
    cta: string;
  };
  en: {
    tag: string;
    title: string;
    highlights: readonly string[];
    cta: string;
  };
}

export const LATEST_UPDATES: readonly UpdatePatchNote[] = [
  {
    id: 'shadow-v1-launch',
    game: 'shadow',
    version: 'v1.0 公测上线',
    date: '2026-12',
    playUrl: GAME_URLS.shadowPlay,
    detailUrl: GAME_URLS.shadowPage,
    zh: {
      tag: '暗影纪元 · 重磅新游公测',
      title: '3D 写实暗黑开放世界、采药垂钓炼金 & 云端联机全面上线',
      highlights: [
        '3D 写实 PBR 角色、武装怪物与三大世界首领（古树王、白骨领主、深渊领主）震撼登场',
        '狂战士 / 烈焰法师 / 暗影召唤师三大职业，配 27 节点技能树、流派码分享与卡奈魔盒萃取',
        '新增采药、圣域翡翠池垂钓、炼金工坊 6 大秘药料理、15 项成就殿堂与 8 章史诗主线',
        '独立云端通行证（本地 3 秒缓存 + 云端 60 秒智能对账），支持多角色共享仓库、拍卖行与行会',
      ],
      cta: '立即开荒暗影纪元',
    },
    en: {
      tag: 'Shadow Realm · Grand Launch',
      title: 'Photoreal 3D Open-World ARPG, Life Skills & Cloud Progression Live',
      highlights: [
        'Photoreal PBR heroes, armed monsters, and 3 colossal World Bosses across 4 seamless biomes',
        'Warrior, Flame Mage & Shadow Summoner with 27-node skill trees, build codes & Kanai extraction',
        'Herbalism, Sanctuary Pier Fishing, 6 Alchemy Elixirs/Dishes, 15 Achievements & 8-Chapter Story',
        'Cloud account sync (3s local cache + 60s cloud reconcile), 4-slot roster, Shared Stash, Market & Guilds',
      ],
      cta: 'Play Shadow Realm Now',
    },
  },
  {
    id: 'panda-v2-0',
    game: 'panda',
    version: 'v2.0',
    date: '2026-12',
    playUrl: GAME_URLS.pandaPlay,
    detailUrl: GAME_URLS.pandaPage,
    guideUrl: GAME_URLS.pandaGuide,
    zh: {
      tag: '竹林无双 · 重磅焕新',
      title: 'v2.0 高清 2D 潮玩画风 & 竹林武馆永久养成上线',
      highlights: [
        '全新高清 2D 潮玩手办美术：电脑与手机秒开不卡顿，角色残影与技能特效更清晰爽快',
        '竹林武馆 6 大永久秘技：每局结算「灵竹魄」，输了也攒成长、越打越轻松',
        '5 阶连斩段位 & 8 秒无双狂热：燃起八角金焰气场，攻速伤害全面飙升',
        '12 项实时江湖功勋 + 每波悬赏挑战 + 波末全屏磁吸，爽感与正反馈拉满',
        '三大试炼模式开放：标准 / 无双狂潮（+35%）/ 宗师修罗（+60%）高倍刷魄',
      ],
      cta: '立即体验竹林无双 v2.0',
    },
    en: {
      tag: 'Bamboo Guardians · Major Update',
      title: 'v2.0 HD 2D Toy-Figure Art & Permanent Bamboo Dojo',
      highlights: [
        'Brand-new HD 2D vinyl-toy visuals that load instantly and run silky-smooth on desktop & mobile',
        'Bamboo Dojo with 6 permanent skills: earn Spirit Bamboo Souls every run, even on defeat',
        '5-tier combo meter & 8s Fever Mode: ignite a golden flame aura for huge speed & damage surges',
        '12 live Martial Deeds, per-wave Bounty Challenges, and automatic end-of-wave full-screen magnet',
        '3 Trial Modes unlocked: Standard, Unrivaled Frenzy (+35% Souls), and Grandmaster Asura (+60%)',
      ],
      cta: 'Play Bamboo Guardians v2.0',
    },
  },
  {
    id: 'beacon-endless-embers',
    game: 'beacon',
    version: 'Endless Embers',
    date: '2026-12',
    playUrl: GAME_URLS.beaconPlay,
    detailUrl: GAME_URLS.beaconPage,
    guideUrl: GAME_URLS.beaconGuide,
    zh: {
      tag: '最后信标 · 无尽余烬更新',
      title: '无尽余烬协议、三大领主二阶段狂暴 & 机甲形态进化',
      highlights: [
        '全新「无尽余烬协议」与「今日星穹试炼」：守住第 10 波后继续深入无尽高波次冲榜',
        '三大巨型领主全面进化：巨型近战领主、星蚀暗影领主与终极虚空领主均带二阶段狂暴技能',
        '机甲形态进化 & 四件套共鸣：穿戴 20 件实体装备升级外形与特效，一键切换 3 套预设',
        '白天星核密室奇袭夺宝 + 按 B 一键戴森围防蓝图，策略节奏丝滑紧凑',
        '44 米天基恒星裂解炮震撼升级：满能按 R 贯天清屏，一击蒸发狂暴领主',
      ],
      cta: '立即挑战无尽余烬协议',
    },
    en: {
      tag: 'Last Beacon · Endless Embers',
      title: 'Endless Embers Protocol, 2-Phase Giant Bosses & Mech Evolution',
      highlights: [
        'New Endless Embers Protocol & Daily Stellar Trials: push past Wave 10 into escalating endgame runs',
        '3 Colossal Bosses with Phase-2 enrages: Colossal Melee Lord, Eclipse Shadow Lord, and Void Sovereign',
        'Mech Form Evolutions & 4-piece set bonuses across 20 visible 3D gear pieces with 3 saved presets',
        'Daytime Star-Core Vault raids paired with 1-click B-key Dyson defense blueprints',
        '44m Orbital Star-Lance superweapon: press R at full charge to vaporize enraged bosses',
      ],
      cta: 'Deploy into Endless Embers',
    },
  },
];

export interface FaqEntry {
  qZh: string;
  aZh: string;
  qEn: string;
  aEn: string;
}

export const PORTAL_FAQS: readonly FaqEntry[] = [
  {
    qZh: '这三款游戏需要下载安装或收费吗？',
    aZh: '全部 100% 免费，无需下载安装包！直接在浏览器点击「立即开玩」几秒即达战场，没有强制弹窗或氪金门槛。《竹林无双》和《最后信标》免注册直接本地存档；《暗影纪元：遗忘圣域》既可游客秒玩，也可免费注册云端通行证，跨设备同步多角色与装备仓库！',
    qEn: 'Do I need to download or pay to play these three games?',
    aEn: 'All three games are 100% free in your browser with zero downloads or ad popups! Bamboo Guardians and Last Beacon auto-save locally with zero sign-up, while Shadow Realm supports both instant guest play and free cloud accounts for cross-device roster syncing.',
  },
  {
    qZh: '手机和平板可以玩吗？操作顺手吗？',
    aZh: '三款游戏均支持电脑键鼠与移动端触屏体验！《竹林无双》v2.0 专为触屏优化左侧摇杆与高清 2D 潮玩画面；《最后信标》与《暗影纪元：遗忘圣域》均配备触屏虚拟按键与智能辅助挂机，随时随地都能刷一局。',
    qEn: 'Can I play on mobile or tablet?',
    aEn: 'Yes! All three titles support desktop keyboard+mouse and mobile touch controls — Bamboo Guardians shines on mobile landscape, while Last Beacon and Shadow Realm include touch buttons and smart auto-combat helpers.',
  },
  {
    qZh: '我的装备、武馆秘技、云端角色和通关记录会丢失吗？',
    aZh: '不会！《暗影纪元：遗忘圣域》采用本地 3 秒实时缓存 + 云端 60 秒自动对账与关闭页面保存提醒，注册账号后换电脑也能完整继承 4 个角色槽与 24 格共享仓库；《竹林无双》与《最后信标》的进度也自动持久化在浏览器中。',
    qEn: 'Will my heroes, gear, Dojo skills, and records be saved?',
    aEn: 'Never! Shadow Realm uses 3s local autosave + 60s cloud reconciliation with leave-page protection so your 4-character roster and 24-slot Shared Stash follow your account anywhere; Bamboo Guardians and Last Beacon auto-save locally every run.',
  },
  {
    qZh: '三款游戏的长期耐玩点分别是什么？',
    aZh: '《暗影纪元》主打暗黑刷宝与开放世界长线养成（3 职业 27 节点技能树、无尽秘境冲层、采药钓鱼炼金、15 项成就与行会拍卖行）；《竹林无双》主打 5-10 分钟极速割草与竹林武馆永久变强；《最后信标》主打昼夜塔防策略、机甲形态进化与无尽余烬协议！',
    qEn: 'What makes each of the three games replayable?',
    aEn: 'Shadow Realm delivers deep open-world ARPG progression (3 classes, Endless Rifts, Herbalism/Fishing/Alchemy, 15 Achievements & Guilds); Bamboo Guardians offers punchy 5-10 min slashing with permanent Dojo growth; Last Beacon blends day/night tower defense with 3D mech evolution!',
  },
  {
    qZh: '第一次来，先玩哪一款更合适？',
    aZh: '喜欢传奇/暗黑打怪爆暗金神装、探索开放世界和采药垂钓炼金，首推全新大作《暗影纪元：遗忘圣域》；想 5 分钟极速解压割草选《竹林无双》；喜欢白天造塔夺宝、夜晚开 3D 机甲放 44 米天基大炮选《最后信标：地球余烬》！',
    qEn: 'Which game should I try first?',
    aEn: 'Love Diablo-style open-world looting, bosses, and alchemy? Start with our newest release, Shadow Realm! Want 5-minute arcade horde slashing? Pick Bamboo Guardians. Prefer 3D mecha tower defense and orbital beams? Deploy into Last Beacon!',
  },
  {
    qZh: '可以和朋友联机互动或比拼成绩吗？',
    aZh: '当然可以！《暗影纪元：遗忘圣域》内置全服战力排行榜、公开配装查看、世界聊天频道、跨服冰霜魔龙世界首领、装备拍卖行与圣域行会；《竹林无双》与《最后信标》也支持晒通关战报与每日试炼同台竞速！',
    qEn: 'Can I play or compete with friends?',
    aEn: 'Yes! Shadow Realm features server leaderboards with build inspection, world chat, shared World Boss raids, an Auction Market, and Guilds — while Bamboo Guardians and Last Beacon let you share run summaries and race Daily Trials!',
  },
];

export const PANDA_FAQS: readonly FaqEntry[] = [
  {
    qZh: '《竹林无双》里的武器怎么觉醒成传说神兵？',
    aZh: '把当前侠客的专属武器升级到 Lv.5，并在竹林商店买到对应的觉醒宝物，即可立刻触发金光神兵觉醒！三大觉醒公式：山岚「青竹杖 + 武道腰带」→ 盘龙青竹；青团「飞叶镖 + 风羽」→ 万叶归宗；石墨「铁竹盾 + 镇岳石」→ 不动如山。',
    qEn: 'How do I evolve weapons in Bamboo Guardians?',
    aEn: 'Upgrade your hero’s signature weapon to Lv.5 and buy its matching Evolution Relic in the shop! Recipes: Shanlan (Bamboo Staff + Martial Belt → Coiling Dragon Bamboo), Qingtuan (Leaf Darts + Wind Feather → Myriad Leaf Return), Shimo (Iron Shield + Mountain Stone → Immovable Bear Mountain).',
  },
  {
    qZh: '竹林武馆怎么玩？灵竹魄优先点哪几个永久秘技？',
    aZh: '每局打完（即使中途战败）都会根据波次、击杀、江湖功勋和试炼倍率结算「灵竹魄」。回到大厅进入竹林武馆即可永久升级 6 大秘技！开荒期建议优先点「生命」和「攻击」稳过第 10 波，接着拉高「铜钱收益」和「暴击」，就能轻松进军无双狂潮（+35%）和宗师修罗（+60%）高效刷魄。',
    qEn: 'How does the Bamboo Dojo work and what should I upgrade first?',
    aEn: 'Every run rewards Spirit Bamboo Souls based on waves cleared, kills, Deeds, and Trial Mode bonus — even if you lose! Spend them in the Bamboo Dojo on 6 permanent skills. Upgrade Max HP and Attack first for reliable clears, then Coin Gain and Crit to farm +35% and +60% Trial Modes.',
  },
  {
    qZh: '怎么触发 8 秒「无双狂热」爆发？连斩断了怎么办？',
    aZh: '持续击杀妖物即可不断提升 5 阶连斩段位，连斩槽蓄满后会自动爆发 8 秒「无双狂热」，脚下出现炫酷八角金焰气场，攻速与伤害大幅跃升！每波结束会自动触发全屏磁吸把遗落灵竹和铜钱吸进背包，所以战斗中千万别为了回头捡东西停下输出，大胆往前追怪就能无缝续连斩。',
    qEn: 'How do I trigger 8-second Fever Mode?',
    aEn: 'Keep slaying enemies without pausing to climb through all 5 combo ranks — once filled, you ignite 8 seconds of golden Fever Mode with huge attack speed and damage buffs! Don’t backtrack for drops mid-wave: end-of-wave full-screen magnet collects everything automatically.',
  },
  {
    qZh: '三位熊猫侠客新手选谁最容易通关？',
    aZh: '新手第一局闭眼选「山岚」！青竹杖 90° 宽幅横扫手感极爽，每第 4 下还自带 180° 旋风回血，容错率最高；喜欢极速走位和满屏追踪飞叶选「青团」；想挑战宗师修罗（+60%）体验站撸反震清屏，选「石墨」配太极玉有奇效。',
    qEn: 'Which panda hero is best for beginners?',
    aEn: 'Start with Shanlan! His Bamboo Staff has the widest sweep and heals with a 180° cyclone every 4th swing. Pick Qingtuan for rapid ranged kiting, or Shimo + Taiji Jade for an ultra-safe shield-blast tank in Grandmaster Asura mode.',
  },
  {
    qZh: '第 10 波腐竹巨灵 Boss 怎么打才稳过？',
    aZh: '进第 10 波前尽量把专属神兵觉醒并凑出保命宝物（如食神饭盒、竹露丸或太极玉）。开战后盯紧地面紫红预警圈，Boss 砸地或放弹幕瞬间按 SPACE（手机点闪避键）利用无敌帧穿出范围；顺手清理 Boss 召唤的小怪续出无双狂热，两轮狂热爆发即可稳稳收割！',
    qEn: 'Any tips for beating the Wave 10 Blighted Guardian Boss?',
    aEn: 'Awaken your signature weapon before Wave 10 and keep your Dash ready. Watch for purple-red ground telegraphs and phase out with SPACE invincibility frames. Slay summoned adds to ignite Fever Mode and melt the boss during its recovery windows!',
  },
];

export const BEACON_FAQS: readonly FaqEntry[] = [
  {
    qZh: '怎么释放 44 米「天基恒星裂解炮」大招？',
    aZh: '夜晚击杀虫潮、占领能源中继塔以及装备戴森套装都能给上方方舟光环充能。充能满 100% 后，把准星对准巨型领主或最密集的怪群按下 R 键，即可召唤 44 米贯天光柱瞬间清屏！最赚的时机是等领主进入二阶段狂暴时一发定胜负。',
    qEn: 'How do I fire the 44m Orbital Star-Lance?',
    aEn: 'Eliminating swarms, capturing Energy Relays, and wearing Dyson gear charges the Ark Ring at the top of the screen. Once at 100%, aim at a boss or dense horde and press R to call down the 44m beam — ideally right as a boss hits Phase-2 enrage!',
  },
  {
    qZh: '「无尽余烬协议」怎么开启？有什么特别挑战？',
    aZh: '成功守住第 10 波战役并击退领主后，即可直接转入「无尽余烬协议」！无尽模式中虫潮密度与三大巨型领主（巨型近战领主、星蚀暗影领主、终极虚空领主）的二阶段狂暴会节节攀升，同时产出更丰厚的实体神装与养成资源，非常适合验证毕业四件套与冲击极限波次。',
    qEn: 'How does Endless Embers Protocol work?',
    aEn: 'After clearing the 10-wave campaign, you can continue straight into Endless Embers Protocol! Wave intensity and Phase-2 boss enrages scale relentlessly while dropping richer 3D gear and upgrades — the ultimate test for your 4-piece sets and turret grid.',
  },
  {
    qZh: '废土「星核密室」怎么打？什么时候去最划算？',
    aZh: '白天探索废土外围发光的黑色方尖碑就能找到星核密室！踩入密室符文圈会唤醒 2 名精英守卫，击杀后密室破壁，直接白嫖海量晶核、免费三选一强化和传说级 3D 实体神装！建议第 1-3 个白天就优先清空，前期直接拉开装备代差。',
    qEn: 'How do I raid Star-Core Vaults and when should I do it?',
    aEn: 'Explore the outer dunes during daylight to find glowing obsidian Star-Core Vaults. Step inside the rune ring, beat the 2 elite guardians, and claim crystals, free upgrades, and 3D legendary gear drops! Raiding them on Days 1–3 snowballs your whole run.',
  },
  {
    qZh: '四台机甲新手选哪台最稳？机甲形态怎么进化？',
    aZh: '开荒第一局推荐「回声七号 ECHO-7」，造塔省钱还能一键全塔超频维修，前哨防线最快成型；随着局内升级与穿戴高阶装备，每台机甲都会解锁更霸气的形态进化与战力跃升！熟手强推「曜阳零号」玩戴森全图金光炮，或用「泰坦十号」死守无尽高波次。',
    qEn: 'Which mech is best for beginners and how do mechs evolve?',
    aEn: 'Start with ECHO-7 for discounted turrets and map-wide overclock repair. As you level up and equip higher-tier gear in the Armory, your mech unlocks evolved visual forms and power spikes! Veterans love SOLARIS-0 for orbital auto-strikes and TITAN-X for deep Endless waves.',
  },
  {
    qZh: '防线炮塔怎么摆最省心？蓝图功能怎么用？',
    aZh: '懒得一座座手摆炮塔？回到曙光前哨直接按 B 键（或点右上角「蓝图 B」），1 秒自动按黄金环形阵位铺好 6 座核心炮塔与电力网络！中后期按「外圈合金防爆墙 + 中圈冰霜减速与连锁闪电塔 + 内圈电磁轨道炮与无人机机库」补强，三尊领主都冲不破你的铁桶阵。',
    qEn: 'What is the easiest turret layout and how do blueprints work?',
    aEn: 'Stand near Outpost Dawn and press B to snap-build a balanced 6-turret defensive ring in one click! Later, layer outer Blast Walls, mid-ring Frost + Tesla towers for crowd control, and inner Railguns + Drone Hangars to shred every boss wave.',
  },
];
