import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { mscPlantHire } from '@/data/case-studies/msc-plant-hire';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(mscPlantHire);

export default function Page() {
  return <CaseStudyPage data={mscPlantHire} />;
}
