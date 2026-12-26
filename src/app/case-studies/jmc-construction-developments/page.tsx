import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { jmcConstructionDevelopments } from '@/data/case-studies/jmc-construction-developments';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(jmcConstructionDevelopments);

export default function Page() {
  return <CaseStudyPage data={jmcConstructionDevelopments} />;
}
