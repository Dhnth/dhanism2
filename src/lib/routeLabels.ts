export interface RouteMetaInfo {
  index: string;
  title: string;
  label: string;
}

const STATIC_ROUTES: Record<string, RouteMetaInfo> = {
  '/': { index: '01 / HOME', title: 'Home', label: 'Home' },
  '/about': { index: '02 / ABOUT', title: 'About', label: 'About' },
  '/summary': { index: '03 / SUMMARY', title: 'Summary', label: 'Summary' },
};

export function getRouteMeta(pathname: string): RouteMetaInfo {
  const staticRoute = STATIC_ROUTES[pathname];
  if (staticRoute) return staticRoute;

  if (pathname.startsWith('/projects/')) {
    return {
      index: '04 / CASE STUDY',
      title: 'Case Study',
      label: 'Case Study',
    };
  }

  return { index: '05 / 404', title: 'Not Found', label: 'Not Found' };
}
