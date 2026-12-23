import type { Metadata } from 'next';
import '../game.css';
import { GameDetailClient } from '../components/GameDetailClient';

export const metadata: Metadata = {
  title: '《最后信标：地球余烬》官方专题 · 3D 实机视频 / 造塔教学 / 毕业配装攻略 — 皮蛋游戏厅',
  description:
    '免费免下载的 3D 机甲塔防生存肉鸽《最后信标：地球余烬》官方专题页：观看天基光柱高燃宣传片、四大机甲解析、60 秒防线速成教学、四件套毕业流派与三大领主通关攻略。',
};

export default function LastBeaconPage() {
  return <GameDetailClient game="beacon" />;
}
