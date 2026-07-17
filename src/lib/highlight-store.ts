import { create } from "zustand";

interface HighlightState {
  /** Project id currently receiving the border-beam, or null. */
  highlightedId: string | null;
  /** Pulse a project card: sets the beam target and auto-clears after `ms`. */
  pulse: (id: string, ms?: number) => void;
}

let clearTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Tiny cross-component bridge: the tech carousel triggers a `pulse(projectId)`
 * to (a) Lenis-scroll to that card and (b) light its border beam briefly.
 * The Projects/cards subscribe to `highlightedId` to toggle the beam class.
 */
export const useHighlight = create<HighlightState>((set) => ({
  highlightedId: null,
  pulse: (id, ms = 3200) => {
    if (clearTimer) clearTimeout(clearTimer);
    set({ highlightedId: id });
    clearTimer = setTimeout(() => {
      set({ highlightedId: null });
      clearTimer = null;
    }, ms);
  },
}));
