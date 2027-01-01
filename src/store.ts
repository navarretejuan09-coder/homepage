import { create } from 'zustand'
import type { Destination } from './data'

type GameState = {
  activePanel: Destination | null
  nearby: Destination | null
  setNearby: (nearby: Destination | null) => void
  openPanel: (panel: Destination) => void
  closePanel: () => void
}

export const useGameStore = create<GameState>((set) => ({
  activePanel: null,
  nearby: null,
  setNearby: (nearby) => set({ nearby }),
  openPanel: (activePanel) => set({ activePanel }),
  closePanel: () => set({ activePanel: null }),
}))
