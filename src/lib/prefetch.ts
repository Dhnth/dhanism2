/**
 * Prefetch chunk route agar tidak ada halaman kosong saat overlay reveal.
 * Dynamic import di sini menunjuk modul yang sama dengan React.lazy.
 */
const loaders: Record<string, () => Promise<unknown>> = {
  '/': () => import('../pages/HomePage'),
  '/about': () => import('../pages/AboutPage'),
  '/summary': () => import('../pages/SummaryPage'),
};

export function prefetchRoute(to: string): void {
  const path = to.split('?')[0].split('#')[0];
  const loader = path.startsWith('/projects/') ? () => import('../pages/ProjectPage') : loaders[path];
  if (loader) void loader();
}

export function prefetchAllRoutes(): void {
  prefetchRoute('/');
  prefetchRoute('/about');
  prefetchRoute('/summary');
}
