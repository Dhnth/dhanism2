import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis singleton — hanya satu instance untuk seluruh aplikasi.
 * RAF-nya menumpang di gsap.ticker supaya tidak ada dua loop terpisah.
 */
let instance: Lenis | null = null;
let ticker: ((time: number) => void) | null = null;
let scrollTriggerSync: (() => void) | null = null;
let users = 0;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Konfigurasi Lenis yang optimal untuk semua device termasuk mobile */
const lenisOptions = {
  autoRaf: false,
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.5,
};

/** Inisialisasi smooth scroll; return fungsi cleanup. */
export function initSmoothScroll(): () => void {
  users += 1;

  if (!instance && !prefersReducedMotion()) {
    instance = new Lenis(lenisOptions);

    // Lenis menggerakkan posisi scroll native, jadi ScrollTrigger perlu
    // diberi tahu setiap frame supaya pin/reveal tetap sinkron.
    scrollTriggerSync = () => ScrollTrigger.update();
    instance.on('scroll', scrollTriggerSync);

    ticker = (time) => instance?.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis-active');
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    users -= 1;
    if (users > 0) return;

    if (ticker) gsap.ticker.remove(ticker);
    if (instance && scrollTriggerSync) {
      instance.off('scroll', scrollTriggerSync);
    }
    instance?.destroy();
    instance = null;
    ticker = null;
    scrollTriggerSync = null;
    document.documentElement.classList.remove('lenis-active');
  };
}

/** Hentikan scroll saat menu terbuka / transisi berjalan. */
export function stopScroll(): void {
  instance?.stop();
}

export function startScroll(): void {
  instance?.start();
}

/** Lompat ke atas tanpa animasi — dipakai saat mengganti halaman. */
export function scrollToTopInstant(): void {
  if (instance) {
    instance.scrollTo(0, { immediate: true, force: true });
    // Tinggi halaman baru berbeda — hitung ulang limit setelah commit React.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        instance?.resize();
        ScrollTrigger.refresh();
      });
    });
  } else {
    window.scrollTo(0, 0);
  }
}

/** Scroll halus ke atas (link ke halaman yang sama). */
export function scrollToTopSmooth(): void {
  if (instance) {
    instance.scrollTo(0, { duration: 1, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/** Scroll halus ke anchor, dengan offset untuk header fixed. */
export function scrollToHash(hash: string): void {
  const element = document.getElementById(hash);
  if (!element) return;

  if (instance) {
    instance.scrollTo(element, { offset: -106, duration: 1, force: true });
  } else {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
