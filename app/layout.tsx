import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '皮蛋工坊 · PIDANZZ STUDIO — 官方站点矩阵',
  description:
    'PIDANZZ 官方多站点前端架构（Next.js App Router + Cloudflare Workers），统一承载 game.pidanzz.com 等多款精品项目官网。',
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
