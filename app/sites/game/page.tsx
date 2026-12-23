import type { Metadata } from 'next';
import './game.css';
import { GamePortalClient } from './components/GamePortalClient';

export const metadata: Metadata = {
  title: '皮蛋工坊 · PIDANZZ ARCADE — 精品网页游戏官网',
  description:
    '皮蛋工坊 PIDANZZ ARCADE — 浏览器即点即玩的 Steam 3A 级独立游戏宇宙：《竹林无双》国风武侠动作肉鸽 & 《最后信标：地球余烬》3D 机甲塔防肉鸽。',
};

export default function GameSitePage() {
  return <GamePortalClient />;
}
