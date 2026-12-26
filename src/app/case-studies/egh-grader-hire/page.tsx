import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { eghGraderHire } from '@/data/case-studies/egh-grader-hire';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(eghGraderHire);

export default function Page() {
  return <CaseStudyPage data={eghGraderHire} />;
}
