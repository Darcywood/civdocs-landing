import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { dmrOnePlantHire } from '@/data/case-studies/dmr-one-plant-hire';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(dmrOnePlantHire);

export default function Page() {
  return <CaseStudyPage data={dmrOnePlantHire} />;
}
