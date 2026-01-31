import { create } from "zustand";

/**
 * Example Zustand store for game state
 *
 * Zustand is a lightweight state management library.
 * Unlike Redux, it doesn't require providers or context.
 *
 * Usage in components:
 * const score = useGameStore((state) => state.score);
 * const addScore = useGameStore((state) => state.addScore);
 */

interface GameState {
  // Player state
  score: number;
  health: number;

  // Actions
  addScore: (points: number) => void;
  takeDamage: (damage: number) => void;
  reset: () => void;
}

const initialState = {
  score: 0,
  health: 100,
};

export const useGameStore = create<GameState>((set) => ({
  ...initialState,

  addScore: (points) =>
    set((state) => ({
      score: state.score + points,
    })),

  takeDamage: (damage) =>
    set((state) => ({
      health: Math.max(0, state.health - damage),
    })),

  reset: () => set(initialState),
}));
