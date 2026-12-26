import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { castleEquipment } from '@/data/case-studies/castle-equipment';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(castleEquipment);

export default function Page() {
  return <CaseStudyPage data={castleEquipment} />;
}
