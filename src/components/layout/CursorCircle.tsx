import { useEffect, useRef } from 'react';
import { MoveRight } from '../ui/icons';

/**
 * Kursor lingkaran + panah, pola dari portfolio lama.
 * Aktif hanya saat pointer berada di atas elemen .interactive-hover.
 * Memakai transform + CSS animation supaya tetap ringan.
 */
export default function CursorCircle() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { ...pos };
    let active = false;
    let raf = 0;

    const render = () => {
      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;

      pos.x += dx * 0.2;
      pos.y += dy * 0.2;
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        raf = requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const handleMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      kick();
    };

    const setActive = (next: boolean) => {
      if (next === active) return;
      active = next;
      cursor.classList.toggle('is-active', active);
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setActive(!!target?.closest('.interactive-hover'));
    };

    const deactivate = () => setActive(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerover', handleOver, { passive: true });
    window.addEventListener('scroll', deactivate, { passive: true });
    window.addEventListener('blur', deactivate);
    document.addEventListener('mouseleave', deactivate);

    cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerover', handleOver);
      window.removeEventListener('scroll', deactivate);
      window.removeEventListener('blur', deactivate);
      document.removeEventListener('mouseleave', deactivate);
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor-circle" aria-hidden="true">
      <div className="cursor-circle__ring">
        <MoveRight className="cursor-circle__arrow" />
      </div>
    </div>
  );
}
