import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import FreeToolsPage from '@/components/marketing/FreeToolsPage';

const TITLE = 'Free Tools for Civil Contractors | CivDocs';
const DESCRIPTION =
  'Free utilities for Australian civil contractors and plant hire. Open a tool to start. Each one lives on its own page.';

export default function Page() {
  return (
    <>
      <MarketingJsonLd path="/free-tools" name={TITLE} description={DESCRIPTION} />
      <FreeToolsPage />
    </>
  );
}
