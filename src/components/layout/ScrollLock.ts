import { useEffect } from 'react';
import { startScroll, stopScroll } from '../../lib/smoothScroll';

let lockCount = 0;

export function lockScroll(): void {
  lockCount += 1;
  document.documentElement.classList.add('u-lock');
  stopScroll();
}

export function unlockScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.classList.remove('u-lock');
    startScroll();
  }
}

/** Kunci scroll selama `active`, aman untuk beberapa pemakai bersamaan. */
export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    lockScroll();
    return () => unlockScroll();
  }, [active]);
}
