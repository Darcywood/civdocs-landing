import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { lawlex } from '@/data/case-studies/lawlex';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(lawlex);

export default function Page() {
  return <CaseStudyPage data={lawlex} />;
}
