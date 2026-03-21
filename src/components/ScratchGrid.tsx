'use client';

import Image from 'next/image';
import { WEAPONS } from '@/data/weapons';

// グリッドの列数
const GRID_COLS = 8;
const GRID_ROWS = Math.ceil(WEAPONS.length / GRID_COLS);
const TOTAL_CELLS = GRID_COLS * GRID_ROWS;

// グリッドセルの種類
type GridCell =
  | { type: 'weapon'; weapon: (typeof WEAPONS)[number] }
  | { type: 'empty' };

// ブキをグリッドに配置し、空きセルを中央に配置する
const createGridCells = (weapons: typeof WEAPONS): GridCell[] => {
  const totalWeapons = weapons.length;
  const emptyCells = TOTAL_CELLS - totalWeapons;

  if (emptyCells <= 0) {
    return weapons.map((weapon) => ({ type: 'weapon', weapon }));
  }

  const weaponsBefore = Math.floor(totalWeapons / 2);
  const cells: GridCell[] = [];

  for (let i = 0; i < weaponsBefore; i++) {
    cells.push({ type: 'weapon', weapon: weapons[i] });
  }

  for (let i = 0; i < emptyCells; i++) {
    cells.push({ type: 'empty' });
  }

  for (let i = weaponsBefore; i < totalWeapons; i++) {
    cells.push({ type: 'weapon', weapon: weapons[i] });
  }

  return cells;
}

const gridCells = createGridCells(WEAPONS);

// インクしぶき画像（3パターン: 元・左右反転・上下反転）
const INK_SPLAT_SRCS = [
  '/images/ink-splat-1.png',
  '/images/ink-splat-2.png',
  '/images/ink-splat-3.png',
];

interface ScratchGridProps {
  checkedIds: Set<string>;
  showCompleteAnimation?: boolean;
}

export const ScratchGrid = ({
  checkedIds,
  showCompleteAnimation = false,
}: ScratchGridProps) => {
  const isChecked = (id: string) => checkedIds.has(id);
  const isComplete = checkedIds.size === WEAPONS.length;

  return (
    <div className="relative bg-gray-100 rounded-xl overflow-hidden shadow-lg">
      {/* ブキアイコングリッド */}
      <div
        className="relative grid gap-0"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
        }}
      >
        {gridCells.map((cell, index) => {
          const isEmpty = cell.type === 'empty';
          const weapon = isEmpty ? null : cell.weapon;
          const checked = !isEmpty && weapon && isChecked(weapon.id);

          return (
            <div
              key={isEmpty ? `empty-${index}` : weapon!.id}
              className="relative aspect-square"
            >
              {isEmpty ? (
                <div className="absolute inset-0 bg-gray-800/90 m-[1px] flex items-center justify-center">
                  <Image
                    src="/icons/golden-egg.png"
                    alt="金イクラ"
                    fill
                    className="object-contain p-0.5"
                  />
                </div>
              ) : (
                <div className="absolute inset-0 bg-gray-800/90 m-[1px]">
                  <Image
                    src={weapon!.iconUrl || '/images/weapons/placeholder.png'}
                    alt={weapon!.name}
                    fill
                    className="object-contain p-0.5"
                  />
                  {/* インクしぶきオーバーレイ */}
                  {checked && (
                    <div className="absolute inset-0 animate-ink-stamp pointer-events-none">
                      <Image
                        src={INK_SPLAT_SRCS[index % INK_SPLAT_SRCS.length]}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* コンプリート時のオーバーレイ（アニメーション） */}
      {isComplete && (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            showCompleteAnimation ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className={`bg-black/50 px-6 py-3 rounded-full transition-transform duration-500 ${
              showCompleteAnimation ? 'scale-100' : 'scale-75'
            }`}
          >
            <span className="text-white text-2xl font-bold tracking-wider">
              COMPLETE!
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
