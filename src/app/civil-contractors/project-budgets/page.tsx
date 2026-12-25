import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsProjectBudgets } from '@/data/pages/civil-contractors-project-budgets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsProjectBudgets);

export default function Page() {
  return <ContentPage data={civilContractorsProjectBudgets} />;
}
