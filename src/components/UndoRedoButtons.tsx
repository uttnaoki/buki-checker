'use client';

import { useCallback } from 'react';
import { Undo2, Redo2 } from 'lucide-react';
import { useWeaponCheckStore } from '@/stores/weaponCheckStore';
import { useChangeHistoryStore } from '@/stores/changeHistoryStore';
import { FloatingButton } from './FloatingButton';
import { BOTTOM_NAV_HEIGHT } from './BottomNav';

/** ボタン行の高さ: py-2(8px)*2 + ボタン48px = 64px */
export const UNDO_REDO_HEIGHT = 64;
/** BottomNav + ボタン行の合計高さ(px) */
export const UNDO_REDO_TOTAL_OFFSET = BOTTOM_NAV_HEIGHT + UNDO_REDO_HEIGHT;

export const UndoRedoButtons = () => {
  const toggleCheck = useWeaponCheckStore((s) => s.toggleCheck);
  const { undo, redo, past, future } = useChangeHistoryStore();

  const handleUndo = useCallback(() => {
    const record = undo();
    if (record) toggleCheck(record.weaponId);
  }, [undo, toggleCheck]);

  const handleRedo = useCallback(() => {
    const record = redo();
    if (record) toggleCheck(record.weaponId);
  }, [redo, toggleCheck]);

  return (
    <div
      className="fixed right-0 left-0 pointer-events-none z-10"
      style={{ bottom: BOTTOM_NAV_HEIGHT, paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="max-w-md mx-auto flex justify-end gap-2 px-5 py-2">
        <FloatingButton icon={Undo2} onClick={handleUndo} disabled={past.length === 0} label="戻る" />
        <FloatingButton icon={Redo2} onClick={handleRedo} disabled={future.length === 0} label="進む" />
      </div>
    </div>
  );
};
