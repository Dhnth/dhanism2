/**
 * Sinkronisasi path aset di seluruh JSON data ke nama file hasil optimasi.
 * Jalankan setelah optimize-assets.
 *
 * Jalankan: node scripts/sync-data.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), 'src/data');

function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\[|\]|\(|\)/g, '-')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-')
    .toLowerCase();
}

const PROJECT_IMAGE_BY_TITLE = {
  Visitrack: '/img/project/visitrack.webp',
  'Ratan Bakery': '/img/project/ratan-bakery.webp',
  'MTK Academy': '/img/project/mtk-academy.webp',
  'Mtk Academy': '/img/project/mtk-academy.webp',
  'KRP Registration': '/img/project/krp-registration.webp',
  'Buku Tamu Simple': '/img/project/buku-tamu-simple.webp',
  'Portfolio Website': '/img/project/portfolio-website.webp',
  'Student List': '/img/project/student-list.webp',
  'Parallax Landing Page': '/img/project/parallax-landing-page.webp',
  'Simple Landing Page': '/img/project/simple-landing-page.webp',
  'Literasi KRP': '/img/project/literasi-krp.webp',
  'Siswa Pintar': '/img/project/siswa-pintar.webp',
  'Woodland Guardian': '/img/project/woodland-guardian.webp',
  Riloka: '/img/project/riloka.webp',
  GapS: '/img/project/gaps.webp',
  Smeatweet: '/img/project/smeatweet.webp',
  RPLBox: '/img/project/rplbox.webp',
};

function normalizeProject(project) {
  const image = PROJECT_IMAGE_BY_TITLE[project.title];
  if (image) project.image = image;
  return project;
}

function normalizeCertificate(cert) {
  const pdfBase = path.basename(cert.pdf, path.extname(cert.pdf));
  const pdfSlug = slugify(pdfBase);
  const isImage = /\.(png|jpe?g)$/i.test(cert.pdf);
  cert.pdf = `/certificates/${pdfSlug}.${isImage ? 'webp' : 'pdf'}`;

  const previewBase = path.basename(cert.preview, path.extname(cert.preview));
  cert.preview = `/preview/${slugify(previewBase)}.webp`;
  return cert;
}

async function readJson(name) {
  return JSON.parse(await readFile(path.join(DATA_DIR, name), 'utf8'));
}

async function writeJson(name, data) {
  await writeFile(path.join(DATA_DIR, name), `${JSON.stringify(data, null, 2)}\n`);
}

const projectsHome = await readJson('projects.home.json');
projectsHome.projects = projectsHome.projects.map(normalizeProject);
await writeJson('projects.home.json', projectsHome);

const projectsAbout = await readJson('projects.about.json');
projectsAbout.projects = projectsAbout.projects.map(normalizeProject);
await writeJson('projects.about.json', projectsAbout);

const projectsSummary = await readJson('projects.summary.json');
projectsSummary.projects = projectsSummary.projects.map(normalizeProject);
await writeJson('projects.summary.json', projectsSummary);

const projectDetails = await readJson('projectDetails.json');
projectDetails.projects = projectDetails.projects.map(normalizeProject);
await writeJson('projectDetails.json', projectDetails);

const certHome = await readJson('certificates.home.json');
await writeJson('certificates.home.json', certHome.map(normalizeCertificate));

const certSummary = await readJson('certificates.summary.json');
await writeJson('certificates.summary.json', certSummary.map(normalizeCertificate));

console.log('Path aset di src/data berhasil disinkronkan.');
