import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafetyQrCodeSwmsSignOn } from '@/data/pages/features-forms-and-safety-qr-code-swms-sign-on';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafetyQrCodeSwmsSignOn);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafetyQrCodeSwmsSignOn} />;
}
