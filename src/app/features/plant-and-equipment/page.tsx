import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipment } from '@/data/pages/features-plant-and-equipment';

const pageUrl = "https://www.civdocs.com.au/features/plant-and-equipment";

export const metadata: Metadata = {
  title: featuresPlantAndEquipment.title,
  description: featuresPlantAndEquipment.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresPlantAndEquipment.title,
    description: featuresPlantAndEquipment.description,
    url: "https://www.civdocs.com.au/features/plant-and-equipment",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresPlantAndEquipment.title,
    description: featuresPlantAndEquipment.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipment} />;
}
