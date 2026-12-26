import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { dirtTechNt } from '@/data/case-studies/dirt-tech-nt';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(dirtTechNt);

export default function Page() {
  return <CaseStudyPage data={dirtTechNt} />;
}
