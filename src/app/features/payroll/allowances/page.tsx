import ContentPage from '@/components/marketing/ContentPage';
import { featuresPayrollAllowances } from '@/data/pages/features-payroll-allowances';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPayrollAllowances);

export default function Page() {
  return <ContentPage data={featuresPayrollAllowances} />;
}
