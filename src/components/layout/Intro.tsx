import { useEffect, useState } from 'react';

const KEY = 'dfg-intro-played';
const HOLD_MS = 1450;
const EXIT_MS = 820;
const REMOVE_MS = EXIT_MS + 140;

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(KEY) !== '1';
  } catch {
    // Storage diblokir: tetap tampilkan sekali per load.
    return true;
  }
}

/**
 * Intro first-visit.
 *
 * Hanya transform + opacity (compositor), tanpa aset gambar dan tanpa
 * library animasi. Berhenti otomatis, bisa di-skip dengan klik/scroll/
 * tombol apa pun, dan tidak pernah tampil lagi di sesi yang sama.
 */
export default function Intro() {
  const [visible, setVisible] = useState(shouldPlay);
  const [leaving, setLeaving] = useState(false);

  // Tandai sesi + kunci scroll selama overlay tampil.
  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage tidak tersedia */
    }
    const root = document.documentElement;
    root.classList.add('u-lock');
    return () => root.classList.remove('u-lock');
  }, [visible]);

  // Selesai dengan sendirinya.
  useEffect(() => {
    if (!visible || leaving) return;
    const timer = window.setTimeout(() => setLeaving(true), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, leaving]);

  // Lepas overlay setelah panel selesai membuka.
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setVisible(false), REMOVE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  // Skip: klik, sentuh, scroll, atau tombol apa pun.
  useEffect(() => {
    if (!visible || leaving) return;
    const skip = () => setLeaving(true);
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    events.forEach((event) => window.addEventListener(event, skip, { passive: true }));
    return () => events.forEach((event) => window.removeEventListener(event, skip));
  }, [visible, leaving]);

  if (!visible) return null;

  return (
    <div className={`intro${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="intro__panel intro__panel--top" />
      <div className="intro__panel intro__panel--bottom" />

      <div className="intro__content">
        <p className="intro__label">Portfolio — 2026 / ID</p>
        <p className="intro__name">
          <span className="intro__line">
            <span>Dhanis Fathan</span>
          </span>
          <span className="intro__line">
            <span>Gunawan</span>
          </span>
        </p>
        <span className="intro__rule" />
        <p className="intro__meta">Full-Stack Web Developer</p>
      </div>

      <p className="intro__hint">Skip</p>
      <div className="intro__bar">
        <span />
      </div>
    </div>
  );
}
