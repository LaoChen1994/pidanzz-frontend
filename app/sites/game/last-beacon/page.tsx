import type { Metadata } from 'next';
import '../game.css';
import { GameDetailServer } from '../components/GameDetailServer';
import { SeoJsonLd } from '../components/SeoJsonLd';
import { BEACON_FAQS, GAME_URLS } from '../components/game-data';

const SITE_URL = 'https://game.pidanzz.com';
const PAGE_URL = `${SITE_URL}/last-beacon/`;

export const metadata: Metadata = {
  title: '《最后信标：地球余烬》官方专题 · 3D 实机视频 / 造塔教学 / 毕业配装攻略',
  description:
    '免费免下载的 3D 机甲塔防生存肉鸽《最后信标：地球余烬》官方专题：昼夜循环基建、奇袭古星核密室、无尽余烬协议、今日星穹试炼、四大机甲四件套共鸣与 44 米天基光柱秒杀巨型领主攻略。',
  keywords: [
    '最后信标',
    '最后信标地球余烬',
    '3D机甲塔防',
    '免费3D网页游戏',
    '星核密室攻略',
    '无尽余烬协议',
    '今日星穹试炼',
    '四件套共鸣配装',
    '44米天基光柱',
    'Last Beacon Ashes of Terra',
    'free 3D mecha tower defense browser game',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    locale: 'zh_CN',
    title: '《最后信标：地球余烬》官方专题 · 3D 机甲塔防 & 天基光柱肉鸽 — 免费即玩',
    description:
      '白天奇袭星核密室一键铺满 8 大炮塔，夜晚驾驶四大机甲触发四件套共鸣、召唤 44 米天基恒星裂解炮，挑战无尽余烬协议与今日星穹试炼！',
    images: [
      {
        url: '/sites/game/beacon-shot-superlaser.webp',
        width: 1280,
        height: 800,
        alt: '《最后信标：地球余烬》44 米天基恒星裂解炮实机清屏截图',
      },
      {
        url: '/sites/game/beacon-shot-armory.webp',
        width: 1280,
        height: 800,
        alt: '《最后信标：地球余烬》360° 3D 机甲装备库与四件套共鸣实机画面',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '《最后信标：地球余烬》官方专题 · 免费 3D 机甲塔防网页游戏',
    description:
      '昼夜循环造塔、星核密室夺宝、四大机甲四件套共鸣与 44 米天基光柱大招，浏览器点开免费部署曙光前哨！',
    images: ['/sites/game/beacon-shot-superlaser.webp'],
  },
};

const beaconJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'VideoGame',
      '@id': `${PAGE_URL}#game`,
      name: '最后信标：地球余烬',
      alternateName: 'Last Beacon: Ashes of Terra',
      url: PAGE_URL,
      description:
        '免费免下载的 3D 机甲塔防生存肉鸽网页游戏。结合昼夜循环策略、一键围防 8 大炮塔蓝图、废土古星核密室奇袭、四大机甲 20 件实体 3D 装备与四件套共鸣、44 米天基恒星裂解炮大招、今日星穹试炼与无尽余烬协议，迎战三大巨型领主。',
      genre: ['3D Tower Defense', 'Mecha Action', 'Survival Roguelite', '3D机甲塔防', '废土生存肉鸽'],
      applicationCategory: 'Game',
      gamePlatform: ['Web Browser', 'WebGL', 'Desktop Web'],
      operatingSystem: 'Web Browser (Windows, macOS, Linux)',
      playMode: 'SinglePlayer',
      inLanguage: ['zh-CN', 'en'],
      isAccessibleForFree: true,
      image: [
        `${SITE_URL}/sites/game/beacon-shot-superlaser.webp`,
        `${SITE_URL}/sites/game/beacon-shot-armory.webp`,
      ],
      character: [
        {
          '@type': 'Person',
          name: '曜阳零号 SOLARIS-0',
          description: '星穹指挥官，戴森光环全图增幅与戴森星穹四件套核心机甲',
        },
        {
          '@type': 'Person',
          name: '回声七号 ECHO-7',
          description: '工程先锋，造塔省钱天赋与全塔超频维修的新手开荒首选',
        },
        {
          '@type': 'Person',
          name: '泰坦十号 TITAN-X',
          description: '重装堡垒，堡垒护盾穹顶与重甲守城套无尽冲波核心',
        },
        {
          '@type': 'Person',
          name: '女武神九号 VALKYRIE-9',
          description: '幽灵猎手，高机动暴击爆发与白天极速扫荡星核密室专家',
        },
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: GAME_URLS.beaconPlay,
      },
      trailer: {
        '@type': 'VideoObject',
        name: '《最后信标：地球余烬》3D 实机高燃宣传片',
        description:
          '展示曙光前哨昼夜循环、一键围防 8 大炮塔、360° 机甲换装与 44 米天基恒星裂解炮秒杀领主实机镜头。',
        thumbnailUrl: `${SITE_URL}/sites/game/beacon-shot-superlaser.webp`,
        contentUrl: `${SITE_URL}/sites/game/videos/last-beacon-trailer.mp4`,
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
          name: '最后信标：地球余烬官方专题',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: BEACON_FAQS.map((item) => ({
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

export default function LastBeaconPage() {
  return (
    <>
      <SeoJsonLd data={beaconJsonLd} />
      <GameDetailServer game="beacon" />
    </>
  );
}
