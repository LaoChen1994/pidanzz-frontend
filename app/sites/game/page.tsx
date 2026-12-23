import type { Metadata } from 'next';
import './game.css';
import { GamePortalClient } from './components/GamePortalClient';

export const metadata: Metadata = {
  title: '皮蛋游戏厅 · 免费高燃动作肉鸽 & 3D 机甲塔防 — game.pidanzz.com',
  description:
    '免费免下载、无广告弹窗的精品网页游戏大厅！畅玩国风动作肉鸽《竹林无双》与 3D 机甲塔防《最后信标：地球余烬》，含实机视频、萌新教学与大神流派攻略。',
};

export default function GameSitePage() {
  return <GamePortalClient />;
}
