import ContentPage from '@/components/marketing/ContentPage';
import { featuresPayroll } from '@/data/pages/features-payroll';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPayroll);

export default function Page() {
  return <ContentPage data={featuresPayroll} />;
}
