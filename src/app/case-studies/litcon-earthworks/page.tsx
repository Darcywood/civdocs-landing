import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { litconEarthworks } from '@/data/case-studies/litcon-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(litconEarthworks);

export default function Page() {
  return <CaseStudyPage data={litconEarthworks} />;
}
