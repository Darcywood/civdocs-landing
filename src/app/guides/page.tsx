import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import GuidesIndexPage from '@/components/marketing/GuidesIndexPage';

const TITLE = 'Getting Started Guides | CivDocs';
const DESCRIPTION =
  'Step-by-step guides to set up CivDocs for your civil contracting or plant hire business.';

export default function Page() {
  return (
    <>
      <MarketingJsonLd path="/guides" name={TITLE} description={DESCRIPTION} />
      <GuidesIndexPage />
    </>
  );
}
