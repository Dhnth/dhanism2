import gsap from 'gsap';

/**
 * Animasi drawer bersama.
 *
 * Dipakai oleh PageTransition (overlay halaman) DAN Menu (sidebar) supaya
 * keduanya identik: tiga layer masuk berurutan dari kanan dengan stagger
 * yang sama, lalu keluar dengan urutan terbalik.
 *
 * Hanya transform (xPercent) + opacity yang dianimasikan — tetap ringan.
 *
 * CATATAN PENTING:
 * CSS memarkir layer di `translate3d(100%, 0, 0)`. GSAP membaca transform
 * itu sebagai offset piksel (x = lebar elemen), jadi kita SELALU menulis
 * ulang `x: 0` sebelum memakai `xPercent`. Tanpa ini, xPercent menumpuk
 * di atas 100% dan layer berhenti di luar layar (animasi tak terlihat).
 */
export const DRAWER = {
  cover: 0.5,
  reveal: 0.55,
  stagger: 0.05,
  ease: 'power4.inOut',
} as const;

/**
 * Durasi efektif (ms) untuk state machine di TransitionProvider.
 * Keep in sync dengan DRAWER di atas.
 */
export const COVER_MS =
  Math.round((DRAWER.cover + DRAWER.stagger * 2) * 1000) + 40;
export const REVEAL_MS =
  Math.round((DRAWER.reveal + DRAWER.stagger * 2) * 1000) + 40;

const OFFSCREEN = { x: 0, xPercent: 100, force3D: true } as const;

/** Posisikan layer di luar layar kanan tanpa animasi (idle / reset). */
export function drawerReset(layers: HTMLElement[]): void {
  if (!layers.length) return;
  gsap.killTweensOf(layers);
  gsap.set(layers, OFFSCREEN);
}

/** Tutup layar: paper → ink → panel/hitam, stagger sama. */
export function drawerCover(
  layers: HTMLElement[],
  meta?: HTMLElement | null,
): gsap.core.Timeline {
  const timeline = gsap.timeline();
  if (!layers.length) return timeline;

  gsap.killTweensOf(layers);

  timeline.fromTo(
    layers,
    { x: 0, xPercent: 100 },
    {
      x: 0,
      xPercent: 0,
      duration: DRAWER.cover,
      ease: DRAWER.ease,
      stagger: DRAWER.stagger,
      force3D: true,
    },
    0,
  );

  if (meta) {
    timeline.fromTo(
      meta,
      { opacity: 0, y: 21 },
      {
        opacity: 1,
        y: 0,
        duration: 0.34,
        ease: 'power3.out',
        force3D: true,
      },
      DRAWER.cover * 0.6,
    );
  }

  return timeline;
}

/** Buka layar: hitam/panel dulu, lalu ink, lalu paper (urutan terbalik). */
export function drawerReveal(
  layers: HTMLElement[],
  meta?: HTMLElement | null,
): gsap.core.Timeline {
  const timeline = gsap.timeline();
  if (!layers.length) return timeline;

  gsap.killTweensOf(layers);

  if (meta) {
    timeline.to(
      meta,
      { opacity: 0, y: -13, duration: 0.14, ease: 'power2.in' },
      0,
    );
  }

  timeline.fromTo(
    [...layers].reverse(),
    { x: 0, xPercent: 0 },
    {
      x: 0,
      xPercent: 100,
      duration: DRAWER.reveal,
      ease: DRAWER.ease,
      stagger: DRAWER.stagger,
      force3D: true,
    },
    0,
  );

  return timeline;
}
