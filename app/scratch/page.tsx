'use client';

import { useState, useEffect, useMemo } from 'react';
import { WEAPONS } from '@/data/weapons';
import { useWeaponCheckStore } from '@/stores/weaponCheckStore';
import { BottomNav } from '@/components/BottomNav';
import { ScratchGrid } from '@/components/ScratchGrid';
import { ProgressBar } from '@/components/ProgressBar';

export default function ScratchPage() {
  const { hasHydrated, checkedIndices } = useWeaponCheckStore();
  const [showCompleteAnimation, setShowCompleteAnimation] = useState(false);

  // checkedIndicesからcheckedIds (Set<string>) を生成
  const checkedIds = useMemo(() => {
    const ids = new Set<string>();
    for (const weapon of WEAPONS) {
      if (checkedIndices.has(weapon.index)) {
        ids.add(weapon.id);
      }
    }
    return ids;
  }, [checkedIndices]);

  const totalWeapons = WEAPONS.length;
  const checkedCount = checkedIds.size;
  const isComplete = checkedCount === totalWeapons;

  // コンプリート時のアニメーション表示
  useEffect(() => {
    if (hasHydrated && isComplete) {
      const showTimer = setTimeout(() => {
        setShowCompleteAnimation(true);
      }, 0);
      const hideTimer = setTimeout(() => {
        setShowCompleteAnimation(false);
      }, 2000);
      return () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [hasHydrated, isComplete]);

  if (!hasHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* メインコンテンツ */}
      <main className="max-w-md mx-auto p-4 pb-32">
        <ProgressBar
          checkedCount={checkedCount}
          totalCount={totalWeapons}
          label="達成度"
        />

        <ScratchGrid
          checkedIds={checkedIds}
          showCompleteAnimation={showCompleteAnimation}
        />

        {/* 説明テキスト */}
        <p className="text-center text-sm text-gray-500 mt-4">
          {isComplete && '全てのブキを支給されました！'}
        </p>
      </main>

      <BottomNav />
    </div>
  );
}
