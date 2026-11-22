import { usePageTransition } from '../../components/layout/TransitionProvider';
import ProjectsGrid, { type ProjectsGridItem } from '../../components/ProjectsGrid';
import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import projectsData from '../../data/projects.home.json';
import { HOME_SECTIONS } from '../../data/profile';

const projects = projectsData.projects;

const gridItems: ProjectsGridItem[] = projects.map((project) => ({
  link: `/projects/${String(project.id).padStart(2, '0')}`,
  text: project.title,
  image: project.image,
}));

export function SelectedWork() {
  const { beginRoute } = usePageTransition();

  const handleItemClick = (
    item: ProjectsGridItem,
    _index: number,
    event: React.MouseEvent<HTMLElement>,
  ) => {
    if (item.link && item.link !== '#') {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      beginRoute(item.link);
    }
  };

  return (
    <section className="bg-black py-16 md:py-24" aria-labelledby="work-title">
      <div className="container-page">
        <Reveal
          stagger
          className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <SectionLabel index="02" label={HOME_SECTIONS.workLabel} tone="paper" />
            <h2
              id="work-title"
              className="mt-3 font-serif leading-none tracking-[-0.04em] text-paper"
              style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 400 }}
            >
              {HOME_SECTIONS.workTitle}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/60 md:max-w-sm">
            {HOME_SECTIONS.workDescription}
          </p>
        </Reveal>

        <div className="hairline-dark mb-8 md:mb-12" />
      </div>

      {/* Grid full-bleed — kartu melebar mengikuti scroll */}
      <div className="mt-12 md:mt-20">
        <ProjectsGrid
          items={gridItems}
          rows={8}
          perRow={11}
          onItemClick={handleItemClick}
          smooth={true}
        />
      </div>
    </section>
  );
}
