import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { caveEarthworks } from '@/data/case-studies/cave-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(caveEarthworks);

export default function Page() {
  return <CaseStudyPage data={caveEarthworks} />;
}
