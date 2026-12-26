import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import CivilContractorsPage from '@/components/marketing/CivilContractorsPage';

const TITLE = 'Civil Contractor Software Australia: Job Costing, Timesheets and Prestarts | CivDocs';
const DESCRIPTION =
  'CivDocs is built for Australian civil contractors. Track machine hours, manage EBA payroll, run prestart checks and see real-time job costs.';

export default function Page() {
  return (
    <>
      <MarketingJsonLd path="/civil-contractors" name={TITLE} description={DESCRIPTION} />
      <CivilContractorsPage />
    </>
  );
}
