import RouteMeta from '../components/layout/RouteMeta';
import { SummaryHero } from '../sections/summary/SummaryHero';
import { SummaryProjects } from '../sections/summary/SummaryProjects';
import { SummaryCertificates } from '../sections/summary/SummaryCertificates';
import { SummarySkills, SummaryTimeline, SummaryCTA } from '../sections/summary/SummarySkillsTimeline';
import { SiteFooter } from '../sections/SiteFooter';
import { SITE_NAME } from '../data/profile';

const DESCRIPTION =
  'A distilled overview of Dhanis Fathan Gunawan — statistics, skills, certificates, project highlights, and timeline.';

export default function SummaryPage() {
  return (
    <>
      <RouteMeta
        title={`Summary — ${SITE_NAME}`}
        description={DESCRIPTION}
        path="/summary"
      />
      <SummaryHero />
      <SummaryProjects />
      <SummaryCertificates />
      <SummarySkills />
      <SummaryTimeline />
      <SummaryCTA />
      <SiteFooter tone="dark" />
    </>
  );
}
