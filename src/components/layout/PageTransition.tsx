import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePageTransition } from './TransitionProvider';
import { drawerCover, drawerReset, drawerReveal } from '../../lib/motion';

/**
 * Overlay sidebar page transition.
 *
 * Animasi sepenuhnya dijalankan GSAP memakai `drawerCover` / `drawerReveal`
 * dari lib/motion — fungsi yang sama dipakai Menu, sehingga buka/tutup
 * sidebar dan perpindahan halaman punya gerak yang identik.
 */
export default function PageTransition() {
  const { phase, variant, meta } = usePageTransition();
  const overlayRef = useRef<HTMLDivElement>(null);

  const getLayers = () => {
    const root = overlayRef.current;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>('.pt__layer'));
  };

  // Posisi awal: semua layer di luar layar kanan, tanpa animasi.
  useEffect(() => {
    drawerReset(getLayers());
    return () => {
      gsap.killTweensOf(getLayers());
    };
  }, []);

  useEffect(() => {
    // Varian fade (back/forward & reduced motion) ditangani CSS.
    if (variant === 'fade') return;

    const layers = getLayers();
    if (!layers.length) return;
    const metaEl = overlayRef.current?.querySelector<HTMLElement>('.pt__meta') ?? null;

    if (phase === 'covering') {
      drawerCover(layers, metaEl);
    } else if (phase === 'covered') {
      gsap.set(layers, { xPercent: 0 });
    } else if (phase === 'revealing') {
      drawerReveal(layers, metaEl);
    } else {
      drawerReset(layers);
    }
  }, [phase, variant]);

  return (
    <div
      ref={overlayRef}
      className="pt"
      data-phase={phase}
      data-variant={variant}
      aria-hidden="true"
    >
      <div className="pt__layer" data-layer="paper" />
      <div className="pt__layer" data-layer="ink" />
      <div className="pt__layer" data-layer="black">
        <div className="pt__edge" />
        <div className="pt__meta">
          <span className="pt__index">{meta.index}</span>
          <span className="pt__title">{meta.title}</span>
          <div className="pt__footer">
            <span>PORTFOLIO 2026</span>
            <span>DIGITAL EXPERIENCE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
