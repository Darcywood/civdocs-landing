import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { gladeCivil } from '@/data/case-studies/glade-civil';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(gladeCivil);

export default function Page() {
  return <CaseStudyPage data={gladeCivil} />;
}
