import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { maxxCivil } from '@/data/case-studies/maxx-civil';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(maxxCivil);

export default function Page() {
  return <CaseStudyPage data={maxxCivil} />;
}
