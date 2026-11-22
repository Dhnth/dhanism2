import IntroGate from '../components/IntroGate';
import RouteMeta from '../components/layout/RouteMeta';
import { Hero } from '../sections/home/Hero';
import { SelectedWork } from '../sections/home/SelectedWork';
import { SkillsSection } from '../sections/home/SkillsSection';
import { CertificatesSection } from '../sections/home/CertificatesSection';
import { EducationSection } from '../sections/home/EducationSection';
import { ContactSection } from '../sections/home/ContactSection';
import { SiteFooter } from '../sections/SiteFooter';
import { SITE_TITLE, SITE_DESCRIPTION } from '../data/profile';
import introData from '../data/intro.json';

const introImages: string[] = introData.images.map((img) => img.src);

export default function HomePage() {
  return (
    <IntroGate
      text="DHANIS"
      images={introImages}
      bgColor="#000000"
      wordColor="#fbf9f9"
      uiColor="#fbf9f9"
      shopClassName="bg-black"
    >
      <RouteMeta title={SITE_TITLE} description={SITE_DESCRIPTION} path="/" />
      <Hero />
      <SelectedWork />
      <SkillsSection />
      <CertificatesSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter tone="dark" />
    </IntroGate>
  );
}