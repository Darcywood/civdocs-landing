import { caseStudyHrefForCompany } from '@/lib/caseStudyLinks';

export default function CaseStudyCardLink({
  company,
  className = 'mt-2 inline-block text-sm font-medium text-[#FF8C32] hover:text-[#e67d2a]',
}: {
  company?: string;
  className?: string;
}) {
  const href = caseStudyHrefForCompany(company);
  if (!href) return null;

  return (
    <a href={href} className={className}>
      Read the case study
    </a>
  );
}
