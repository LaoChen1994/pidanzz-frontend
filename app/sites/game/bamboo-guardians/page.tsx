import type { Metadata } from 'next';
import '../game.css';
import { GameDetailClient } from '../components/GameDetailClient';

export const metadata: Metadata = {
  title: '《竹林无双》官方专题 · 宣传片 / 新手教学 / 神兵觉醒攻略 — 皮蛋游戏厅',
  description:
    '免费免下载的国风武侠动作肉鸽《竹林无双》官方专题页：观看实机宣传片、掌握三大熊猫侠客流派、30 秒上手教学、神兵觉醒公式与第 10 波腐竹巨灵 Boss 通关攻略。',
};

export default function BambooGuardiansPage() {
  return <GameDetailClient game="panda" />;
}
