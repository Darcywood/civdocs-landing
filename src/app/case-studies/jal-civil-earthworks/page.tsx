import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { jalCivilEarthworks } from '@/data/case-studies/jal-civil-earthworks';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(jalCivilEarthworks);

export default function Page() {
  return <CaseStudyPage data={jalCivilEarthworks} />;
}
