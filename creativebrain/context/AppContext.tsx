"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type PageId = "home" | "skills" | "projects" | "xp" | "contact";
export type Lang = "fr" | "en";

export const PAGE_COORDS: Record<PageId, { x: number; y: number }> = {
  home: { x: 0.0, y: 0.0 },
  skills: { x: 1.337, y: 0.842 },
  projects: { x: 2.618, y: 1.414 },
  xp: { x: 3.141, y: 2.718 },
  contact: { x: 4.669, y: 3.141 },
};

interface AppState {
  currentPage: PageId;
  isWarping: boolean;
  lang: Lang;
  navigateTo: (page: PageId) => void;
  setLang: (lang: Lang) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageId>("home");
  const [isWarping, setIsWarping] = useState(false);
  const [lang, setLang] = useState<Lang>("fr");

  const navigateTo = useCallback(
    (page: PageId) => {
      if (page === currentPage || isWarping) return;
      setIsWarping(true);
      setTimeout(() => {
        setCurrentPage(page);
        setIsWarping(false);
      }, 1200);
    },
    [currentPage, isWarping],
  );

  return (
    <AppContext.Provider
      value={{ currentPage, isWarping, lang, navigateTo, setLang }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
