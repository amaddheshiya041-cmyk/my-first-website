import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "dark" | "light" | "cyber" | "midnight";
export type Font = "sans" | "sci" | "mono";

interface AppearanceState {
  theme: Theme;
  font: Font;
  setTheme: (t: Theme) => void;
  setFont: (f: Font) => void;
}

const Ctx = createContext<AppearanceState | null>(null);

const THEMES: Theme[] = ["dark", "light", "cyber", "midnight"];
const FONTS: Font[] = ["sans", "sci", "mono"];

function readInitial<T extends string>(key: string, allowed: T[], fallback: T): T {
  if (typeof document === "undefined") return fallback;
  const v = document.documentElement.dataset[key] as T | undefined;
  return v && allowed.includes(v) ? v : fallback;
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [font, setFontState] = useState<Font>("sans");

  // Hydrate from localStorage (appearance only — content stays in IndexedDB)
  useEffect(() => {
    try {
      const t = localStorage.getItem("ct-theme") as Theme | null;
      const f = localStorage.getItem("ct-font") as Font | null;
      if (t && THEMES.includes(t)) setThemeState(t);
      if (f && FONTS.includes(f)) setFontState(f);
    } catch {}
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    THEMES.forEach((t) => root.classList.remove(`theme-${t}`));
    root.classList.add(`theme-${theme}`);
    // dark variant on for everything except light
    root.classList.toggle("dark", theme !== "light");
    root.style.colorScheme = theme === "light" ? "light" : "dark";
    try {
      localStorage.setItem("ct-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    FONTS.forEach((f) => root.classList.remove(`font-${f}`));
    root.classList.add(`font-${font}`);
    try {
      localStorage.setItem("ct-font", font);
    } catch {}
  }, [font]);

  return (
    <Ctx.Provider value={{ theme, font, setTheme: setThemeState, setFont: setFontState }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAppearance() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppearance must be used inside AppearanceProvider");
  return v;
}
