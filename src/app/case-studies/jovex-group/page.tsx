import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { jovexGroup } from '@/data/case-studies/jovex-group';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(jovexGroup);

export default function Page() {
  return <CaseStudyPage data={jovexGroup} />;
}
