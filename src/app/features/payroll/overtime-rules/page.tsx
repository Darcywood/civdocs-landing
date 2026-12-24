import ContentPage from '@/components/marketing/ContentPage';
import { featuresPayrollOvertimeRules } from '@/data/pages/features-payroll-overtime-rules';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPayrollOvertimeRules);

export default function Page() {
  return <ContentPage data={featuresPayrollOvertimeRules} />;
}
