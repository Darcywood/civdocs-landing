import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { mlExcavations } from '@/data/case-studies/ml-excavations';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(mlExcavations);

export default function Page() {
  return <CaseStudyPage data={mlExcavations} />;
}
