// Zustand store for media items — backs the dashboard counters so they react
// instantly when items are added/moved/mutated anywhere in the app.
import { create } from "zustand";
import { listItems, type MediaItem } from "@/lib/db";

interface MediaState {
  items: MediaItem[];
  loaded: boolean;
  loading: boolean;
  refresh: () => Promise<void>;
  counts: () => {
    movies: number;
    series: number;
    anime: number;
    movies_watched: number;
    series_completed: number;
    anime_watched: number;
  };
}

export const useMediaStore = create<MediaState>((set, get) => ({
  items: [],
  loaded: false,
  loading: false,
  refresh: async () => {
    if (get().loading) return;
    set({ loading: true });
    try {
      const items = await listItems();
      set({ items, loaded: true });
    } catch {
      set({ loaded: true });
    } finally {
      set({ loading: false });
    }
  },
  counts: () => {
    const it = get().items;
    const by = (cat: MediaItem["category"], watched = false) =>
      it.filter((x) => x.category === cat && (!watched || x.status === "watched")).length;
    return {
      movies: by("movie"),
      series: by("series"),
      anime: by("anime"),
      movies_watched: by("movie", true),
      series_completed: by("series", true),
      anime_watched: by("anime", true),
    };
  },
}));

/** Wire global change events to store refresh — call once in app root. */
export function initMediaStoreListeners() {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    useMediaStore.getState().refresh();
  };
  window.addEventListener("ct:items-changed", handler);
  return () => window.removeEventListener("ct:items-changed", handler);
}
