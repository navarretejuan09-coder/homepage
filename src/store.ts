import { create } from 'zustand'
import type { Destination } from './data'

type GameState = {
  activePanel: Destination | null
  nearby: Destination | null
  discovered: Destination[]
  player: { x: number; z: number }
  setNearby: (nearby: Destination | null) => void
  setPlayer: (x: number, z: number) => void
  openPanel: (panel: Destination) => void
  completePanel: (panel: Destination) => void
  closePanel: () => void
}

export const useGameStore = create<GameState>((set) => ({
  activePanel: null,
  nearby: null,
  discovered: [],
  player: { x: 0, z: 3 },
  setNearby: (nearby) => set({ nearby }),
  setPlayer: (x, z) => set({ player: { x, z } }),
  openPanel: (activePanel) => set({ activePanel }),
  completePanel: (panel) => set((state) => ({
    discovered: state.discovered.includes(panel) ? state.discovered : [...state.discovered, panel],
  })),
  closePanel: () => set({ activePanel: null }),
}))
