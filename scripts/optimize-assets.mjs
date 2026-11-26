/**
 * Optimasi aset sekali jalan.
 *
 * - Project images  : max 1600px, WebP q78
 * - Preview images  : max 640px,  WebP q72
 * - Credential image: max 1200px, WebP q80
 * - Menu preview    : max 640px,  WebP q78
 * - PDF             : dipertahankan, nama file di-slug
 * - OG image        : dibuat statis 1200x630
 *
 * Jalankan: node scripts/optimize-assets.mjs
 */
import { mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PROJECT_DIR = path.join(ROOT, 'public/img/project');
const PREVIEW_DIR = path.join(ROOT, 'public/preview');
const MENU_DIR = path.join(ROOT, 'public/img/menu');
const CERT_DIR = path.join(ROOT, 'public/certificates');

// Nama project sengaja dipetakan manual supaya slug mudah dibaca.
const PROJECT_SLUGS = {
  Visitrack: 'visitrack',
  RatanBakery: 'ratan-bakery',
  mtkacademy: 'mtk-academy',
  krpregistration: 'krp-registration',
  bukutamusimple: 'buku-tamu-simple',
  portfoliowebsite: 'portfolio-website',
  'student-list': 'student-list',
  'parallax-landing-page': 'parallax-landing-page',
  'simple-landing-page': 'simple-landing-page',
  pekasi: 'literasi-krp',
  siswapintar: 'siswa-pintar',
  game: 'woodland-guardian',
  riloka: 'riloka',
  GapS: 'gaps',
  smeatweet: 'smeatweet',
  rplbox: 'rplbox',
};

export function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\[|\]|\(|\)/g, '-')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-')
    .toLowerCase();
}

async function optimizeImage(input, output, width, quality) {
  await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: 'inside' })
    .webp({ quality, effort: 5 })
    .toFile(output);
}

async function processProjects() {
  const files = await readdir(PROJECT_DIR);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
    if (file.endsWith('.webp') && PROJECT_SLUGS[path.basename(file, ext)]) {
      // File webp hasil unduhan remote (student-list, parallax, simple) tetap
      // diproses ulang agar ukurannya konsisten.
    }
    const base = path.basename(file, path.extname(file));
    const slug = PROJECT_SLUGS[base] ?? slugify(base);
    const input = path.join(PROJECT_DIR, file);
    const output = path.join(PROJECT_DIR, `${slug}.webp`);
    if (path.resolve(input) === path.resolve(output)) {
      const tmp = path.join(PROJECT_DIR, `.tmp-${slug}.webp`);
      await optimizeImage(input, tmp, 1600, 78);
      await rename(tmp, output);
    } else {
      await optimizeImage(input, output, 1600, 78);
      await rm(input, { force: true });
    }
  }
}

async function processPreviews() {
  const files = await readdir(PREVIEW_DIR);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
    const base = path.basename(file, path.extname(file));
    const slug = slugify(base);
    const input = path.join(PREVIEW_DIR, file);
    const output = path.join(PREVIEW_DIR, `${slug}.webp`);
    if (path.resolve(input) === path.resolve(output)) {
      const tmp = path.join(PREVIEW_DIR, `.tmp-${slug}.webp`);
      await optimizeImage(input, tmp, 640, 72);
      await rename(tmp, output);
    } else {
      await optimizeImage(input, output, 640, 72);
      await rm(input, { force: true });
    }
  }
}

async function processMenuPreviews() {
  const files = await readdir(MENU_DIR);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;
    const base = path.basename(file, path.extname(file));
    const slug = slugify(base);
    const input = path.join(MENU_DIR, file);
    const output = path.join(MENU_DIR, `${slug}.webp`);
    if (path.resolve(input) === path.resolve(output)) {
      const tmp = path.join(MENU_DIR, `.tmp-${slug}.webp`);
      await optimizeImage(input, tmp, 640, 78);
      await rename(tmp, output);
    } else {
      await optimizeImage(input, output, 640, 78);
      await rm(input, { force: true });
    }
  }
}

async function processCertificates() {
  const files = await readdir(CERT_DIR);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, path.extname(file));
    const slug = slugify(base);
    const input = path.join(CERT_DIR, file);

    if (ext === '.pdf') {
      const output = path.join(CERT_DIR, `${slug}.pdf`);
      if (path.resolve(input) !== path.resolve(output)) await rename(input, output);
    } else if (['.png', '.jpg', '.jpeg'].includes(ext)) {
      const output = path.join(CERT_DIR, `${slug}.webp`);
      await optimizeImage(input, output, 1200, 80);
      await rm(input, { force: true });
    }
  }
}

async function makeOgImage() {
  const svg = `
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#000000"/>
    <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#3a3a3a" stroke-width="1"/>
    <text x="80" y="300" fill="#fbf9f9" font-family="Georgia, serif" font-size="170" letter-spacing="-6">DHANIS</text>
    <text x="84" y="380" fill="#a8a2a2" font-family="monospace" font-size="22" letter-spacing="8">FULL STACK DEVELOPER</text>
    <text x="84" y="540" fill="#6f6a6a" font-family="monospace" font-size="15" letter-spacing="4">PORTFOLIO 2026 / BANJAR, WEST JAVA, ID</text>
    <text x="1120" y="540" fill="#6f6a6a" font-family="monospace" font-size="15" letter-spacing="4" text-anchor="end">DHANISM.VERCEL.APP</text>
  </svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(ROOT, 'public/og.jpg'));
}

async function report() {
  const dirs = ['public/img/project', 'public/img/menu', 'public/preview', 'public/certificates'];
  for (const dir of dirs) {
    let total = 0;
    for (const file of await readdir(path.join(ROOT, dir))) {
      total += (await stat(path.join(ROOT, dir, file))).size;
    }
    console.log(`${dir}: ${(total / 1024 / 1024).toFixed(2)} MB`);
  }
}

await mkdir(PREVIEW_DIR, { recursive: true });
await mkdir(MENU_DIR, { recursive: true });
await mkdir(CERT_DIR, { recursive: true });
await processProjects();
await processPreviews();
await processMenuPreviews();
await processCertificates();
await makeOgImage();
await report();
console.log('Aset selesai dioptimasi.');
