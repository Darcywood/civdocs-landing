import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { campbellEarthmoving } from '@/data/case-studies/campbell-earthmoving';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(campbellEarthmoving);

export default function Page() {
  return <CaseStudyPage data={campbellEarthmoving} />;
}
