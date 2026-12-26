import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { hlmEarthworks } from '@/data/case-studies/hlm-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(hlmEarthworks);

export default function Page() {
  return <CaseStudyPage data={hlmEarthworks} />;
}
