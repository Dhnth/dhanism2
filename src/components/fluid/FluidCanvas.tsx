import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import type { FluidInstance } from '../../lib/fluid/fluidSimulation';

/**
 * Perangkat dengan RAM/CPU kecil lebih baik memakai fallback CSS daripada
 * menjalankan simulasi WebGL yang berat.
 */
function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    hardwareConcurrency?: number;
  };
  const memory = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;
  return memory <= 4 || cores <= 2;
}

/**
 * Canvas WebGL fluid simulation — hanya di-init di desktop/tablet.
 * Mobile (<768px), reduced motion, atau perangkat low-power menampilkan
 * fallback CSS.
 */
export default function FluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const instanceRef = useRef<FluidInstance | null>(null);
  const visibleRef = useRef(true);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = usePrefersReducedMotion();
  const lowPower = isLowPowerDevice();

  const shouldRenderFallback = isMobile || reducedMotion || lowPower;

  useEffect(() => {
    if (shouldRenderFallback) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let instance: FluidInstance | null = null;

    // Init setelah idle — tidak blocking LCP
    const init = () => {
      import('../../lib/fluid/fluidSimulation').then(({ setupFluidSimulation }) => {
        if (!canvasRef.current) return;

        // Pilih kualitas berdasarkan ukuran layar
        const isTablet = window.innerWidth < 1024;
        instance = setupFluidSimulation(canvasRef.current, {
          SIM_RESOLUTION: isTablet ? 48 : 64,
          DYE_RESOLUTION: isTablet ? 256 : 384,
          PRESSURE_ITERATIONS: isTablet ? 10 : 12,
          DENSITY_DISSIPATION: 3.4,
          VELOCITY_DISSIPATION: 1.8,
          CURL: 24,
          SPLAT_RADIUS: 0.12,
          SPLAT_FORCE: 5200,
          SHADING: false,
          BLOOM: false,
          SUNRAYS: false,
          TRANSPARENT: false,
          BACK_COLOR: { r: 0, g: 0, b: 0 },
        });
        instanceRef.current = instance;
        // Instance bisa selesai di-init setelah hero keluar layar.
        if (!visibleRef.current) instance.pause();
      });
    };

    let idleId: number | undefined;
    if ('requestIdleCallback' in window) {
      idleId = (window as Window & { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(init, { timeout: 1200 });
    } else {
      const timer = setTimeout(init, 900);
      return () => clearTimeout(timer);
    }

    // IntersectionObserver: pause saat hero tidak terlihat
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        visibleRef.current = entry.intersectionRatio >= 0.05;
        if (visibleRef.current) {
          instanceRef.current?.resume();
        } else {
          instanceRef.current?.pause();
        }
      },
      { threshold: [0, 0.05] },
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    // Pause saat tab tersembunyi
    const handleVisibility = () => {
      if (document.hidden) {
        instanceRef.current?.pause();
      } else {
        instanceRef.current?.resume();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (idleId !== undefined) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [shouldRenderFallback]);

  if (shouldRenderFallback) {
    return (
      <div
        className="fluid-fallback absolute inset-0"
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fluid-canvas absolute inset-0 h-full w-full"
      style={{ touchAction: 'pan-y', zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
