import { useEffect } from 'react';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../../data/profile';

interface RouteMetaProps {
  title: string;
  description?: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

/**
 * Manajer <head> untuk SPA.
 *
 * index.html sudah memuat meta default untuk crawler non-JS. Komponen ini
 * MEMPERBARUI elemen yang sudah ada (bukan menambah baru), sehingga tidak
 * pernah ada dua canonical/OG yang saling bertentangan saat navigasi.
 */
function upsertMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string): void {
  document.head
    .querySelector(`meta[${attribute}="${key}"]`)
    ?.remove();
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

function upsertJsonLd(json: string): void {
  const existing = document.getElementById('route-jsonld');
  if (!json) {
    existing?.remove();
    return;
  }
  const script =
    (existing as HTMLScriptElement | null) ??
    (() => {
      const element = document.createElement('script');
      element.id = 'route-jsonld';
      element.type = 'application/ld+json';
      document.head.appendChild(element);
      return element;
    })();
  script.textContent = json;
}

export default function RouteMeta({
  title,
  description = SITE_DESCRIPTION,
  path,
  image = '/og.jpg',
  imageAlt,
  type = 'website',
  noindex = false,
  jsonLd,
}: RouteMetaProps) {
  const json = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
    const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    const alt = imageAlt ?? SITE_NAME;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', alt);
    if (image === '/og.jpg') {
      upsertMeta('property', 'og:image:width', '1200');
      upsertMeta('property', 'og:image:height', '630');
    } else {
      removeMeta('property', 'og:image:width');
      removeMeta('property', 'og:image:height');
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);
    upsertMeta('name', 'twitter:image:alt', alt);

    upsertCanonical(canonical);
    upsertJsonLd(json);
  }, [title, description, path, image, imageAlt, type, noindex, json]);

  return null;
}
