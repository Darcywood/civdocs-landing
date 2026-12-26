import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { shineExcavations } from '@/data/case-studies/shine-excavations';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(shineExcavations);

export default function Page() {
  return <CaseStudyPage data={shineExcavations} />;
}
