import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useScrollLock } from './ScrollLock';

interface UIContextValue {
  menuOpen: boolean;
  menuInstant: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  closeMenuInstant: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuInstant, setMenuInstant] = useState(false);
  const instantTimer = useRef<number | null>(null);

  useScrollLock(menuOpen);

  const openMenu = useCallback(() => {
    if (instantTimer.current !== null) {
      window.clearTimeout(instantTimer.current);
      instantTimer.current = null;
    }
    setMenuInstant(false);
    setMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuInstant(false);
    setMenuOpen(false);
  }, []);

  const closeMenuInstant = useCallback(() => {
    setMenuInstant(true);
    setMenuOpen(false);
    if (instantTimer.current !== null) clearTimeout(instantTimer.current);
    instantTimer.current = setTimeout(() => {
      setMenuInstant(false);
      instantTimer.current = null;
    }, 80) as unknown as number;
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuInstant(false);
    setMenuOpen((value) => !value);
  }, []);

  useEffect(() => {
    return () => {
      if (instantTimer.current !== null) window.clearTimeout(instantTimer.current);
    };
  }, []);

  const value = useMemo(
    () => ({ menuOpen, menuInstant, openMenu, closeMenu, toggleMenu, closeMenuInstant }),
    [menuOpen, menuInstant, openMenu, closeMenu, toggleMenu, closeMenuInstant],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI harus dipakai di dalam UIProvider');
  return context;
}
