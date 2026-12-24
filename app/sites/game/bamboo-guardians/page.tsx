import type { Metadata } from 'next';
import '../game.css';
import { GameDetailClient } from '../components/GameDetailClient';
import { SeoJsonLd } from '../components/SeoJsonLd';
import { GAME_URLS, PANDA_FAQS } from '../components/game-data';

const SITE_URL = 'https://game.pidanzz.com';
const PAGE_URL = `${SITE_URL}/bamboo-guardians/`;

export const metadata: Metadata = {
  title: '《竹林无双》官方专题 · 宣传片 / 新手教学 / 神兵觉醒攻略',
  description:
    '免费免下载的国风动作肉鸽《竹林无双》官方专题：高清 2D 潮玩手办质感，三大熊猫侠客、竹林武馆永久天赋、12 项江湖功勋、无双狂热连斩、三大模式、神兵觉醒公式与第 10 波腐竹巨灵 Boss 通关攻略。',
  keywords: [
    '竹林无双',
    '竹林无双攻略',
    '国风动作肉鸽',
    '免费网页割草游戏',
    '竹林武馆永久天赋',
    '神兵觉醒公式',
    '无双狂热连斩',
    '腐竹巨灵Boss',
    '熊猫肉鸽游戏',
    'Bamboo Guardians',
    'free browser roguelite game',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    locale: 'zh_CN',
    title: '《竹林无双》官方专题 · 高清 2D 潮玩国风割草肉鸽 — 免费免下载即玩',
    description:
      '体验竹林武馆永久天赋、12 项江湖功勋、5 阶无双狂热连斩与三大神兵觉醒，30 秒上手迎战第 10 波腐竹巨灵 Boss！',
    images: [
      {
        url: '/sites/game/panda-combat-live.webp',
        width: 1280,
        height: 800,
        alt: '《竹林无双》高清 2D 潮玩手办画风实机割草战斗截图',
      },
      {
        url: '/sites/game/panda-shot-boss.webp',
        width: 1280,
        height: 800,
        alt: '《竹林无双》第 10 波腐竹巨灵 Boss 决战实机画面',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '《竹林无双》官方专题 · 免费国风动作肉鸽网页游戏',
    description:
      '三大熊猫侠客、竹林武馆永久天赋、无双狂热连斩与神兵觉醒，浏览器点开 3 秒免费开砍！',
    images: ['/sites/game/panda-combat-live.webp'],
  },
};

const pandaJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'VideoGame',
      '@id': `${PAGE_URL}#game`,
      name: '竹林无双',
      alternateName: 'Bamboo Guardians',
      url: PAGE_URL,
      description:
        '免费免下载的国风武侠动作肉鸽网页游戏。采用高清 2D 潮玩手办视觉表现，包含山岚、青团、石墨三大熊猫侠客、竹林武馆 6 大永久天赋、12 项江湖功勋、5 阶连斩与 8 秒无双狂热机制、三大挑战模式、24 件宝物与三大觉醒神兵，决战第 10 波腐竹巨灵 Boss。',
      genre: ['Action Roguelite', 'Horde Survival', 'Wuxia', '国风动作肉鸽', '割草游戏'],
      applicationCategory: 'Game',
      gamePlatform: ['Web Browser', 'Desktop Web', 'Mobile Web'],
      operatingSystem: 'Web Browser (Windows, macOS, iOS, Android)',
      playMode: 'SinglePlayer',
      inLanguage: ['zh-CN', 'en'],
      isAccessibleForFree: true,
      image: [
        `${SITE_URL}/sites/game/panda-combat-live.webp`,
        `${SITE_URL}/sites/game/panda-shot-boss.webp`,
      ],
      character: [
        {
          '@type': 'Person',
          name: '山岚',
          description: '青竹杖近战旋风吸血侠客，觉醒神兵「盘龙青竹」',
        },
        {
          '@type': 'Person',
          name: '青团',
          description: '飞叶镖极速风筝远程侠客，觉醒神兵「万叶归宗」',
        },
        {
          '@type': 'Person',
          name: '石墨',
          description: '铁竹盾护盾反震重装侠客，觉醒神兵「不动如山」',
        },
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: GAME_URLS.pandaPlay,
      },
      trailer: {
        '@type': 'VideoObject',
        name: '《竹林无双》官方实机混剪宣传片',
        description:
          '展示三大熊猫侠客走位割草、无双狂热连斩、神兵觉醒进化与第 10 波腐竹巨灵 Boss 决战实机画面。',
        thumbnailUrl: `${SITE_URL}/sites/game/panda-shot-boss.webp`,
        contentUrl: `${SITE_URL}/sites/game/videos/bamboo-guardians-trailer.mp4`,
        uploadDate: '2026-04-01T00:00:00+08:00',
        inLanguage: 'zh-CN',
      },
      publisher: {
        '@type': 'Organization',
        name: '皮蛋游戏厅 · PIDANZZ PLAY',
        url: `${SITE_URL}/`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '皮蛋游戏厅首页',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '竹林无双官方专题',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: PANDA_FAQS.map((item) => ({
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

export default function BambooGuardiansPage() {
  return (
    <>
      <SeoJsonLd data={pandaJsonLd} />
      <GameDetailClient game="panda" />
    </>
  );
}
