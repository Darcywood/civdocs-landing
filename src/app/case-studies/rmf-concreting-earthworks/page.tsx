import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { rmfConcretingEarthworks } from '@/data/case-studies/rmf-concreting-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(rmfConcretingEarthworks);

export default function Page() {
  return <CaseStudyPage data={rmfConcretingEarthworks} />;
}
