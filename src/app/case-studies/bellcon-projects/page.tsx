import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { bellconProjects } from '@/data/case-studies/bellcon-projects';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(bellconProjects);

export default function Page() {
  return <CaseStudyPage data={bellconProjects} />;
}
