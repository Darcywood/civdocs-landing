import CaseStudiesHub from '@/components/marketing/CaseStudiesHub';
import { caseStudiesHubMetadata } from '@/data/case-studies/metadata';

export const metadata = caseStudiesHubMetadata();

export default function Page() {
  return <CaseStudiesHub />;
}
