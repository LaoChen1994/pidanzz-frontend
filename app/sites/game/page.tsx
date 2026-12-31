import type { Metadata } from 'next';
import './game.css';
import { GamePortalServer } from './components/GamePortalServer';
import { SeoJsonLd } from './components/SeoJsonLd';
import { GAME_URLS, PORTAL_FAQS } from './components/game-data';

const SITE_URL = 'https://game.pidanzz.com';

export const metadata: Metadata = {
  title: {
    absolute: '皮蛋游戏厅 · 免费 3D 暗黑 ARPG《暗影纪元》、动作肉鸽 & 机甲塔防 — game.pidanzz.com',
  },
  description:
    '免费免下载、无广告弹窗的精品网页游戏大厅！3 秒即开 3D 写实暗黑开放世界 ARPG《暗影纪元：遗忘圣域》、国风动作肉鸽《竹林无双》与 3D 机甲塔防《最后信标：地球余烬》。',
  keywords: [
    '暗影纪元',
    '遗忘圣域',
    '免费网页暗黑ARPG',
    '开放世界打怪爆装备',
    '免费网页肉鸽游戏',
    '免下载割草游戏',
    '国风动作肉鸽',
    '3D机甲塔防',
    '竹林无双',
    '最后信标',
    '皮蛋游戏厅',
    'free 3D browser ARPG',
    'free browser roguelite games',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    locale: 'zh_CN',
    title: '皮蛋游戏厅 · 免费高燃动作肉鸽 & 3D 机甲塔防 — 点开即爽',
    description:
      '不用下载、没有弹窗的免费网页肉鸽游戏厅：畅玩《竹林无双》与《最后信标：地球余烬》，看实机视频与神装攻略，3 秒直达战场！',
    images: [
      {
        url: '/sites/game/panda-combat-live.webp',
        width: 1280,
        height: 800,
        alt: '皮蛋游戏厅免费网页肉鸽合集：竹林无双与最后信标实机画面',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '皮蛋游戏厅 · 免费网页动作肉鸽 & 3D 机甲塔防',
    description:
      '零安装、无弹窗的免费精品浏览器肉鸽大厅：《竹林无双》与《最后信标：地球余烬》点开即玩！',
    images: ['/sites/game/panda-combat-live.webp'],
  },
};

const portalJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: '皮蛋游戏厅 · PIDANZZ PLAY',
      alternateName: 'PIDANZZ GAME HALL',
      description:
        '免费免下载的精品网页动作肉鸽与 3D 机甲塔防游戏大厅，收录《竹林无双》与《最后信标：地球余烬》。',
      inLanguage: ['zh-CN', 'en'],
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'PIDANZZ STUDIO',
        url: `${SITE_URL}/`,
      },
    },
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/#collection`,
      url: `${SITE_URL}/`,
      name: '皮蛋游戏厅 — 免费网页动作肉鸽 & 3D 机甲塔防合集',
      description:
        '严选零下载、无广告弹窗的免费浏览器肉鸽游戏，提供官方实机演示、新手上手教学与流派通关攻略。',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#gamelist` },
      inLanguage: 'zh-CN',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#gamelist`,
      name: '皮蛋游戏厅精选免费网页游戏',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'VideoGame',
            name: '暗影纪元：遗忘圣域',
            alternateName: 'Shadow Realm: Forgotten Sanctuary',
            url: `${SITE_URL}${GAME_URLS.shadowPage}`,
            image: `${SITE_URL}/sites/game/shadow-realm-cover.webp`,
            description:
              '免费免下载的 3D 写实暗黑奇幻开放世界 ARPG：狂战士、烈焰法师、暗影召唤师三大职业与 27 节点技能树，4 大无缝生态区、三大世界首领、采药垂钓炼金、15 项成就殿堂与云端多角色账号同步。',
            genre: ['Action RPG', 'Open World ARPG', 'Dark Fantasy', '暗黑刷宝'],
            gamePlatform: ['Web Browser', 'WebGL', 'Desktop Web'],
            operatingSystem: 'Web Browser',
            applicationCategory: 'Game',
            playMode: 'MultiPlayer',
            isAccessibleForFree: true,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: GAME_URLS.shadowPlay,
            },
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'VideoGame',
            name: '竹林无双',
            alternateName: 'Bamboo Guardians',
            url: `${SITE_URL}${GAME_URLS.pandaPage}`,
            image: `${SITE_URL}/sites/game/panda-combat-live.webp`,
            description:
              '免费免下载的国风武侠动作肉鸽割草网页游戏：高清 2D 潮玩手办画风、三大熊猫侠客、竹林武馆永久天赋、无双狂热连斩、24 件宝物与三大觉醒神兵，单局 5–10 分钟激战腐竹巨灵 Boss。',
            genre: ['Action Roguelite', 'Horde Survival', '国风动作肉鸽', '割草游戏'],
            gamePlatform: ['Web Browser', 'Desktop Web', 'Mobile Web'],
            operatingSystem: 'Web Browser',
            applicationCategory: 'Game',
            playMode: 'SinglePlayer',
            isAccessibleForFree: true,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: GAME_URLS.pandaPlay,
            },
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'VideoGame',
            name: '最后信标：地球余烬',
            alternateName: 'Last Beacon: Ashes of Terra',
            url: `${SITE_URL}${GAME_URLS.beaconPage}`,
            image: `${SITE_URL}/sites/game/beacon-shot-superlaser.webp`,
            description:
              '免费免下载的 3D 机甲塔防生存肉鸽网页游戏：昼夜循环探索古星核密室、一键围防 8 大炮塔、四大机甲四件套共鸣、无尽余烬协议与今日星穹试炼，召唤 44 米天基光柱秒杀巨型领主。',
            genre: ['3D Tower Defense', 'Mecha Action', 'Survival Roguelite', '3D机甲塔防'],
            gamePlatform: ['Web Browser', 'WebGL', 'Desktop Web'],
            operatingSystem: 'Web Browser',
            applicationCategory: 'Game',
            playMode: 'SinglePlayer',
            isAccessibleForFree: true,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: GAME_URLS.beaconPlay,
            },
          },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: PORTAL_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.qZh,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.aZh,
        },
      })),
    },
  ],
};

export default function GameSitePage() {
  return (
    <>
      <SeoJsonLd data={portalJsonLd} />
      <GamePortalServer />
    </>
  );
}
