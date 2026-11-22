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
import { useLocation, useNavigate } from 'react-router-dom';
import { useUI } from './UIProvider';
import { useScrollLock } from './ScrollLock';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import { getRouteMeta, type RouteMetaInfo } from '../../lib/routeLabels';
import { prefetchAllRoutes } from '../../lib/prefetch';
import { COVER_MS, REVEAL_MS } from '../../lib/motion';
import { scrollToTopInstant } from '../../lib/smoothScroll';

export type Phase = 'idle' | 'covering' | 'covered' | 'revealing';
export type Variant = 'drawer' | 'fade';

interface TransitionContextValue {
  phase: Phase;
  variant: Variant;
  meta: RouteMetaInfo;
  beginRoute: (to: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

// COVER_MS / REVEAL_MS dihitung dari DRAWER di lib/motion — sumber yang sama
// dengan timeline GSAP, jadi state machine dan animasi selalu sinkron.
const HOLD_MS         = 80;
const FADE_COVER_MS   = 120;
const FADE_REVEAL_MS  = 240;
const REDUCED_FADE_MS = 80;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [variant, setVariant] = useState<Variant>('drawer');
  const [target, setTarget] = useState<string | null>(null);
  const [meta, setMeta] = useState<RouteMetaInfo>(() => getRouteMeta(window.location.pathname));
  const [liveMessage, setLiveMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { closeMenuInstant } = useUI();
  const reducedMotion = usePrefersReducedMotion();
  const hasTransitioned = useRef(false);

  useScrollLock(phase !== 'idle');

  const beginRoute = useCallback(
    (to: string) => {
      if (phase !== 'idle') return;
      const current = `${location.pathname}${location.search}`;
      if (to === current) return;
      setVariant(reducedMotion ? 'fade' : 'drawer');
      setTarget(to);
      setMeta(getRouteMeta(to.split('?')[0].split('#')[0]));
      setPhase('covering');
    },
    [phase, location.pathname, location.search, reducedMotion],
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (phase === 'covering') {
      const coverMs =
        variant === 'fade' ? (reducedMotion ? REDUCED_FADE_MS : FADE_COVER_MS) : COVER_MS;
      timer = setTimeout(() => {
        if (variant === 'drawer' && target) navigate(target);
        closeMenuInstant();
        scrollToTopInstant();
        // Aguarda dois frames para o browser pintar a nova página antes de revelar
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setPhase('covered');
          });
        });
      }, coverMs);
    } else if (phase === 'covered') {
      const holdMs = variant === 'fade' ? 0 : HOLD_MS;
      timer = setTimeout(() => setPhase('revealing'), holdMs);
    } else if (phase === 'revealing') {
      const revealMs =
        variant === 'fade' ? (reducedMotion ? REDUCED_FADE_MS : FADE_REVEAL_MS) : REVEAL_MS;
      timer = setTimeout(() => {
        setPhase('idle');
        setTarget(null);
        if (!hasTransitioned.current) hasTransitioned.current = true;
        requestAnimationFrame(() => {
          document.getElementById('main')?.focus({ preventScroll: true });
          setLiveMessage(`${meta.label} page loaded`);
        });
      }, revealMs);
    }

    return () => clearTimeout(timer);
  }, [phase, variant, reducedMotion, target, navigate, closeMenuInstant, meta.label]);

  // Back/forward browser: fade singkat, tanpa navigate ulang.
  useEffect(() => {
    const onPopState = () => {
      if (phase !== 'idle') return;
      setVariant('fade');
      setMeta(getRouteMeta(window.location.pathname));
      scrollToTopInstant();
      setPhase('covering');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [phase]);

  // Prefetch semua chunk route saat idle.
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(() => prefetchAllRoutes(), { timeout: 2200 });
      return () => (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(id);
    }
    const timer = setTimeout(() => prefetchAllRoutes(), 1200);
    return () => clearTimeout(timer);
  }, []);

  const value = useMemo(
    () => ({
      phase,
      variant,
      meta,
      beginRoute,
      isTransitioning: phase !== 'idle',
    }),
    [phase, variant, meta, beginRoute],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div className="sr-only" role="status" aria-live="polite">
        {liveMessage}
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition(): TransitionContextValue {
  const context = useContext(TransitionContext);
  if (!context) throw new Error('usePageTransition harus dipakai di dalam TransitionProvider');
  return context;
}
