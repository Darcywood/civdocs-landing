import type { Metadata } from 'next';

const TITLE = 'Civil Contractor Software Australia: Job Costing, Timesheets and Prestarts | CivDocs';
const DESCRIPTION =
  'CivDocs is built for Australian civil contractors. Track machine hours, manage EBA payroll, run prestart checks and see real-time job costs. Free 14 day trial, no credit card required.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.civdocs.com.au/civil-contractors' },
  openGraph: {
    title: TITLE,
    description:
      'Track machine hours, manage EBA payroll, run prestart checks and see real-time job costs. Built for Australian civil contractors.',
    url: 'https://www.civdocs.com.au/civil-contractors',
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Civil Contractor Software Australia | CivDocs',
    description: 'Track machine hours, EBA payroll, prestarts and real-time job costs. Built for Australian civil contractors.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
