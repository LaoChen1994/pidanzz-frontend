import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://game.pidanzz.com'),
  title: {
    default: '皮蛋游戏厅 · PIDANZZ PLAY — 免费免下载 3D 暗黑 ARPG、动作肉鸽 & 机甲塔防网页游戏',
    template: '%s — 皮蛋游戏厅 PIDANZZ PLAY',
  },
  description:
    '皮蛋游戏厅（game.pidanzz.com）专注零安装、无弹窗的精品免费网页游戏：畅玩 3D 写实暗黑 ARPG《暗影纪元：遗忘圣域》、国风动作肉鸽《竹林无双》与 3D 机甲塔防《最后信标：地球余烬》。',
  applicationName: '皮蛋游戏厅 · PIDANZZ PLAY',
  authors: [{ name: 'PIDANZZ STUDIO', url: 'https://game.pidanzz.com' }],
  creator: 'PIDANZZ STUDIO',
  publisher: '皮蛋游戏厅 · PIDANZZ PLAY',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: '皮蛋游戏厅 · PIDANZZ PLAY',
    locale: 'zh_CN',
    alternateLocale: ['en_US'],
    url: 'https://game.pidanzz.com/',
  },
  twitter: {
    card: 'summary_large_image',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
