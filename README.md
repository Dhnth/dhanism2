# Dhanis Fathan Gunawan — Portfolio

Portfolio pribadi Dhanis Fathan Gunawan. Dibangun dengan Vite + React 19 + TypeScript + Tailwind CSS v4.

## Stack

- **Vite 8** + **React 19** + **TypeScript strict**
- **react-router-dom v7** (BrowserRouter, SPA)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- Font self-hosted: EB Garamond (variable) + League Spartan (variable)
- Animasi: **GSAP** (drawer sidebar & page transition dari satu modul `lib/motion.ts`)
- Smooth scroll: **Lenis** satu instance, RAF menumpang di `gsap.ticker`
- Animasi scroll lain: IntersectionObserver (`Reveal`)
- Fluid simulation: WebGL custom (port dari fluidScript.js, diinit setelah idle)

## Cara Menjalankan

```bash
npm install
npm run dev        # dev server di http://localhost:5173
npm run build      # production build ke dist/
npm run preview    # preview build lokal
```

## Environment Variables

Salin `.env.example` ke `.env.local` dan isi:

```env
# URL produksi (untuk canonical, OG, sitemap)
VITE_SITE_URL=https://dhanism.vercel.app

# Web3Forms access key — daftar di https://web3forms.com (gratis)
# Tanpa key ini, form kontak akan membuka aplikasi email (mailto: fallback).
VITE_CONTACT_KEY=
```

**Jangan commit `.env` atau `.env.local` ke repository.**

## Scripts

```bash
node scripts/verify-data.mjs    # Verifikasi integritas data (exit 1 jika ada masalah)
node scripts/sync-data.mjs      # Sinkronisasi path aset ke JSON data
node scripts/optimize-assets.mjs # Optimasi gambar dengan sharp
```

## Deploy

### Vercel (direkomendasikan)
Push ke GitHub, connect di Vercel. `vercel.json` sudah dikonfigurasi untuk SPA fallback.
Tambahkan `VITE_SITE_URL` dan `VITE_CONTACT_KEY` di Environment Variables Vercel.

### Netlify
`public/_redirects` sudah ada untuk SPA fallback. Build command: `npm run build`, publish dir: `dist`.

### GitHub Pages
Set `base` di `vite.config.ts` jika deploy ke subpath. Butuh `404.html` fallback — lihat dokumentasi Vite untuk GitHub Pages.

## Struktur

```
src/
  pages/          HomePage, AboutPage, SummaryPage, ProjectPage, NotFoundPage
  sections/       Pecahan section per halaman (~200 baris/file)
  components/
    layout/       AppShell, SiteHeader, Menu, PageTransition, TransitionProvider,
                  UIProvider, SmoothScroll
    ui/           TransitionLink, Reveal, SectionLabel, icons
    fluid/        FluidCanvas
  lib/            contact, prefetch, routeLabels, useMediaQuery, usePrefersReducedMotion
                  fluid/fluidSimulation.ts
  data/           JSON data + profile.ts + types.ts
  styles/         globals.css, menu.css, transition.css
```

## Catatan

- Form kontak perlu `VITE_CONTACT_KEY` dari [web3forms.com](https://web3forms.com) untuk berfungsi via API. Tanpa key, form membuka aplikasi email pengguna.
- Fluid simulation hanya aktif di desktop (≥768px) dan dihentikan saat tab disembunyikan atau hero tidak terlihat.
- Animasi buka/tutup sidebar memakai `drawerCover`/`drawerReveal` yang sama dengan page transition (3 layer, stagger 50ms) sehingga geraknya identik.
- Lenis tidak diinisialisasi saat `prefers-reduced-motion: reduce`, dan dihentikan saat menu terbuka atau transisi halaman berjalan.
- `prefers-reduced-motion`: fluid dimatikan, drawer menjadi fade singkat 160ms.
