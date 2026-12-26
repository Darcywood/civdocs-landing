import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { texFoxLandscapes } from '@/data/case-studies/tex-fox-landscapes';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(texFoxLandscapes);

export default function Page() {
  return <CaseStudyPage data={texFoxLandscapes} />;
}
