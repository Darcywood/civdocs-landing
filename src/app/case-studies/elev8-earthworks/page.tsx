import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { elev8Earthworks } from '@/data/case-studies/elev8-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(elev8Earthworks);

export default function Page() {
  return <CaseStudyPage data={elev8Earthworks} />;
}
