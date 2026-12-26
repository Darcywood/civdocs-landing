import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { bgPilingCo } from '@/data/case-studies/bg-piling-co';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(bgPilingCo);

export default function Page() {
  return <CaseStudyPage data={bgPilingCo} />;
}
