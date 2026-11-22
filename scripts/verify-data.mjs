/**
 * Verifikasi integritas data setelah migrasi.
 * Exit code 1 jika ada jumlah item, id, atau path aset yang tidak valid.
 *
 * Jalankan: node scripts/verify-data.mjs
 */
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src/data');

const EXPECTED = {
  'projects.home.json': 7,
  'projects.about.json': 15,
  'projects.summary.json': 3,
  'projectDetails.json': 15,
  'certificates.home.json': 7,
  'certificates.summary.json': 15,
};

const errors = [];

async function readJson(name) {
  return JSON.parse(await readFile(path.join(DATA_DIR, name), 'utf8'));
}

function itemsOf(name, data) {
  return Array.isArray(data) ? data : data.projects;
}

function checkDuplicates(name, items) {
  const ids = items.map((item) => String(item.id));
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) errors.push(`${name}: id duplikat "${id}"`);
    seen.add(id);
  }
}

async function checkAsset(label, value) {
  if (!value) return;
  if (/^https?:\/\//i.test(value)) {
    errors.push(`${label}: masih memakai URL remote (${value})`);
    return;
  }
  const filePath = path.join(ROOT, 'public', value.replace(/^\//, ''));
  try {
    await access(filePath);
  } catch {
    errors.push(`${label}: file tidak ditemukan -> ${value}`);
  }
}

const data = {};
for (const name of Object.keys(EXPECTED)) {
  data[name] = await readJson(name);
  const items = itemsOf(name, data[name]);
  if (!Array.isArray(items)) {
    errors.push(`${name}: bukan array / tidak punya field projects`);
    continue;
  }
  if (items.length !== EXPECTED[name]) {
    errors.push(`${name}: ${items.length} item, seharusnya ${EXPECTED[name]}`);
  }
  checkDuplicates(name, items);

  for (const item of items) {
    await checkAsset(`${name} (${item.id}) image`, item.image);
    await checkAsset(`${name} (${item.id}) pdf`, item.pdf);
    await checkAsset(`${name} (${item.id}) preview`, item.preview);
  }
}

for (const image of [
  '/img/menu/home.webp',
  '/img/menu/about.webp',
  '/img/menu/summary.webp',
]) {
  await checkAsset('menu preview', image);
}

const detailIds = new Set(data['projectDetails.json'].projects.map((p) => String(p.id).padStart(2, '0')));
for (const project of data['projects.home.json'].projects) {
  const padded = String(project.id).padStart(2, '0');
  if (!detailIds.has(padded)) {
    errors.push(`projects.home.json: id ${project.id} tidak punya case study (${padded})`);
  }
}

const aboutIds = new Set(data['projects.about.json'].projects.map((p) => String(p.id)));
for (const id of detailIds) {
  if (!aboutIds.has(id)) errors.push(`projectDetails.json: id ${id} tidak ada di projects.about.json`);
}

if (errors.length > 0) {
  console.error('VERIFY GAGAL:');
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

for (const [name, count] of Object.entries(EXPECTED)) {
  console.log(`OK ${name}: ${count} item`);
}
console.log('OK semua path aset ditemukan dan semua id case study lengkap.');
