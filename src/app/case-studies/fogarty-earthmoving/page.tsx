import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { fogartyEarthmoving } from '@/data/case-studies/fogarty-earthmoving';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(fogartyEarthmoving);

export default function Page() {
  return <CaseStudyPage data={fogartyEarthmoving} />;
}
