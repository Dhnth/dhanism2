import { useState } from 'react';
import ProjectsGrid, { type ProjectsGridItem } from '../components/ProjectsGrid';
import IntroGate from '../components/IntroGate';
import { usePageTransition } from '../components/layout/TransitionProvider';
import { TransitionLink } from '../components/ui/TransitionLink';
import { ArrowRight, ArrowUpRight } from '../components/ui/icons';

// 1. Dataset project Dhanis
const projectItems: ProjectsGridItem[] = [
  { link: '/projects/01', text: 'Visitrack', image: '/img/project/visitrack.webp', year: '2025' },
  { link: '/projects/02', text: 'Ratan Bakery', image: '/img/project/ratan-bakery.webp', year: '2025' },
  { link: '/projects/03', text: 'MTK Academy', image: '/img/project/mtk-academy.webp', year: '2025' },
  { link: '/projects/04', text: 'KRP Registration', image: '/img/project/krp-registration.webp', year: '2024' },
  { link: '/projects/06', text: 'Portfolio Website', image: '/img/project/portfolio-website.webp', year: '2024' },
  { link: '/projects/08', text: 'Parallax Landing Page', image: '/img/project/parallax-landing-page.webp', year: '2024' },
  { link: '/projects/15', text: 'Smeatweet', image: '/img/project/smeatweet.webp', year: '2024' },
  { link: '/projects/16', text: 'RPLBox', image: '/img/project/rplbox.webp', year: '2026' },
];

// 2. Dataset demo (placeholder) - gambar lokal dioptimalkan
const demoItems: ProjectsGridItem[] = [
  { link: '#', text: 'Mojave', image: '/img/demo/demo-1.webp' },
  { link: '#', text: 'Sonoma', image: '/img/demo/demo-2.webp' },
  { link: '#', text: 'Monterey', image: '/img/demo/demo-3.webp' },
  { link: '#', text: 'Sequoia', image: '/img/demo/demo-4.webp' },
];

export function TestPage() {
  const { beginRoute } = usePageTransition();
  const [activeDataset, setActiveDataset] = useState<'projects' | 'demo'>('projects');

  const items = activeDataset === 'projects' ? projectItems : demoItems;

  const handleItemClick = (
    item: ProjectsGridItem,
    _index: number,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    if (item.link && item.link !== '#') {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      beginRoute(item.link);
    } else {
      event.preventDefault();
    }
  };

  return (
    // once={false} supaya intro muncul tiap refresh saat testing; ganti ke true untuk produksi
    <IntroGate
      text="DHANIS"
      images={projectItems.map((p) => p.image)}
      shopClassName="bg-paper"
      once={false}
    >
    <section className="on-paper bg-paper py-12 md:py-20" aria-labelledby="work-title">
      <div className="container-page flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="label-mono-sm text-ink/50">EXPANDING GRID SECTION</span>
            <h1
              id="work-title"
              className="mt-2 font-serif text-4xl font-normal leading-none tracking-tight text-ink sm:text-5xl md:text-6xl"
            >
              Selected Projects
            </h1>
          </div>

          <div className="flex items-center gap-1 self-start rounded border border-line bg-surface p-1 sm:self-auto">
            <button
              onClick={() => setActiveDataset('projects')}
              className={`label-mono-sm cursor-pointer px-3 py-1.5 transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 ${
                activeDataset === 'projects'
                  ? 'bg-ink font-semibold text-paper shadow-sm hover:bg-ink/90'
                  : 'text-ink/60 hover:bg-ink/5 hover:text-ink'
              }`}
            >
              Project Saya ({projectItems.length})
            </button>
            <button
              onClick={() => setActiveDataset('demo')}
              className={`label-mono-sm cursor-pointer px-3 py-1.5 transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 ${
                activeDataset === 'demo'
                  ? 'bg-ink font-semibold text-paper shadow-sm hover:bg-ink/90'
                  : 'text-ink/60 hover:bg-ink/5 hover:text-ink'
              }`}
            >
              Demo (4)
            </button>
          </div>
        </div>
      </div>

      {/* Grid full-bleed (di luar container-page supaya bisa melebar sampai tepi layar) */}
      <div className="mt-12 md:mt-20">
        <ProjectsGrid
          key={activeDataset}
          items={items}
          rows={10}
          perRow={15}
          onItemClick={handleItemClick}
          smooth={true}
        />
      </div>

      <div className="container-page mt-12 md:mt-20">
        <div className="flex flex-col gap-4 border-t border-line pt-6 text-xs text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Scroll untuk melebarkan tiap baris. Klik kartu untuk masuk ke case study.</p>
          <div className="flex items-center gap-4">
            <TransitionLink to="/" className="group interactive-hover flex items-center gap-1 text-ink hover:underline">
              Kembali ke Home <ArrowRight className="btn-arrow h-3 w-3" />
            </TransitionLink>
            <TransitionLink to="/about" className="group interactive-hover flex items-center gap-1 text-ink hover:underline">
              About <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
    </IntroGate>
  );
}

export default TestPage;
