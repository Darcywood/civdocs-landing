import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { bghCivil } from '@/data/case-studies/bgh-civil';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(bghCivil);

export default function Page() {
  return <CaseStudyPage data={bghCivil} />;
}
