import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { freemanGroupMiningCivil } from '@/data/case-studies/freeman-group-mining-civil';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(freemanGroupMiningCivil);

export default function Page() {
  return <CaseStudyPage data={freemanGroupMiningCivil} />;
}
