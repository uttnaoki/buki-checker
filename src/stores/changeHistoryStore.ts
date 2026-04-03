import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_HISTORY = 10;

export interface ChangeRecord {
  weaponId: string;
  weaponName: string;
  action: 'check' | 'uncheck';
}

interface ChangeHistoryStore {
  past: ChangeRecord[];
  future: ChangeRecord[];
  addRecord: (record: ChangeRecord) => void;
  undo: () => ChangeRecord | null;
  redo: () => ChangeRecord | null;
  clearHistory: () => void;
}

export const useChangeHistoryStore = create<ChangeHistoryStore>()(
  persist(
    (set, get) => ({
      past: [],
      future: [],

      addRecord: (record) => {
        set((state) => ({
          past: [record, ...state.past].slice(0, MAX_HISTORY),
          future: [],
        }));
      },

      undo: () => {
        const { past } = get();
        if (past.length === 0) return null;
        const [latest, ...rest] = past;
        set({ past: rest, future: [latest, ...get().future].slice(0, MAX_HISTORY) });
        return latest;
      },

      redo: () => {
        const { future } = get();
        if (future.length === 0) return null;
        const [latest, ...rest] = future;
        set({ future: rest, past: [latest, ...get().past].slice(0, MAX_HISTORY) });
        return latest;
      },

      clearHistory: () => {
        set({ past: [], future: [] });
      },
    }),
    {
      name: 'change-history',
    }
  )
);
