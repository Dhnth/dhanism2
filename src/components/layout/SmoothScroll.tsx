import { useEffect } from 'react';
import { initSmoothScroll } from '../../lib/smoothScroll';

/**
 * Mengaktifkan Lenis smooth scroll sekali untuk seluruh aplikasi.
 * Otomatis nonaktif saat `prefers-reduced-motion: reduce`.
 */
export default function SmoothScroll() {
  useEffect(() => initSmoothScroll(), []);
  return null;
}
