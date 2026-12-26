import CaseStudyPage from '@/components/marketing/CaseStudyPage';
import { bonosExcavations } from '@/data/case-studies/bonos-excavations';
import { caseStudyMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudyMetadata(bonosExcavations);

export default function Page() {
  return <CaseStudyPage data={bonosExcavations} />;
}
