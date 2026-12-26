import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { barconEarthworks } from '@/data/case-studies/barcon-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(barconEarthworks);

export default function Page() {
  return <CaseStudyPage data={barconEarthworks} />;
}
