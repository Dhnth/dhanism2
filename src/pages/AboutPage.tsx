import RouteMeta from '../components/layout/RouteMeta';
import { AboutHero } from '../sections/about/AboutHero';
import { AboutProjects } from '../sections/about/AboutProjects';
import { AboutSkills, AboutTrajectory } from '../sections/about/AboutSkills';
import { SiteFooter } from '../sections/SiteFooter';
import { SITE_NAME } from '../data/profile';

const DESCRIPTION =
  'Learn about Dhanis Fathan Gunawan — profile, parameters, featured projects, skills, and current trajectory.';

export default function AboutPage() {
  return (
    <>
      <RouteMeta
        title={`About — ${SITE_NAME}`}
        description={DESCRIPTION}
        path="/about"
      />
      <AboutHero />
      <AboutProjects />
      <AboutSkills />
      <AboutTrajectory />
      <SiteFooter tone="dark" />
    </>
  );
}
