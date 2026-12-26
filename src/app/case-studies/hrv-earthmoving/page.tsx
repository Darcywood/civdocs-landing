import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { hrvEarthmoving } from '@/data/case-studies/hrv-earthmoving';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(hrvEarthmoving);

export default function Page() {
  return <CaseStudyPage data={hrvEarthmoving} />;
}
