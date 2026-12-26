import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { mangoEarthmoving } from '@/data/case-studies/mango-earthmoving';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(mangoEarthmoving);

export default function Page() {
  return <CaseStudyPage data={mangoEarthmoving} />;
}
