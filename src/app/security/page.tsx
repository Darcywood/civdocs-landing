import Footer from '@/components/Footer';
import Header from '@/components/Header';
import FaqSection from '@/components/marketing/FaqSection';
import type { Faq } from '@/data/faqs/buyerFaqs';
import Link from 'next/link';

const SECURITY_FAQS: Faq[] = [
  {
    question: 'Where is CivDocs data hosted?',
    answer:
      'CivDocs is hosted on Vercel and Supabase, and the database is hosted in Sydney. Some of the services we use may store or process data outside Australia, as explained in our privacy policy.',
  },
  {
    question: 'Is CivDocs data encrypted?',
    answer:
      'Data is encrypted in transit over HTTPS, and data stored with our hosting providers is encrypted at rest by those providers.',
  },
  {
    question: "How is our company's data kept separate in CivDocs?",
    answer:
      "Each company's data is kept separate at the database level, and we've checked and tested that separation.",
  },
  {
    question: 'Can CivDocs staff access our account?',
    answer:
      "We only open a customer's account for support with that customer's permission.",
  },
  {
    question: 'How often is CivDocs data backed up?',
    answer:
      'We run nightly offsite backups of the database and uploaded files, and keep them for 30 days.',
  },
  {
    question: 'Can we export our data after we leave CivDocs?',
    answer:
      'After termination, if you ask within 30 days, we will provide a reasonable opportunity to export your content, unless we are legally required to delete it sooner or continued access would create a security or legal risk. See our terms of service.',
  },
  {
    question: 'What happens to our data if we leave CivDocs?',
    answer:
      'Account and organisation records are kept while the account or subscription is active, and for a reasonable period afterwards so we can close the account, resolve disputes, and meet legal obligations. If you request account deletion, we aim to process it within 7 days of a verified request, subject to backups and legal holds. Deleted data can remain in backups for up to 30 days. Billing records are kept for as long as required by tax and corporations law, generally up to 7 years.',
  },
  {
    question: 'Has CivDocs been penetration tested?',
    answer: 'An independent penetration test of CivDocs has been completed.',
  },
  {
    question: 'Is CivDocs ISO 27001 certified?',
    answer: 'No. CivDocs is working towards ISO 27001 and is not certified.',
  },
  {
    question: 'How do we report a security issue or ask a security question?',
    answer:
      "Email support@civdocs.com.au. If you're reporting an issue, please include what you found and how to reproduce it, and don't access or share other customers' data.",
  },
];

const PROVIDERS = [
  {
    service: 'Supabase',
    detail: 'Database, authentication and file storage. The database is hosted in Sydney.',
  },
  {
    service: 'Vercel',
    detail: 'Hosts the website and application.',
  },
  {
    service: 'Stripe',
    detail: 'Subscription billing and card payments. CivDocs does not store full card numbers.',
  },
  {
    service: 'Resend',
    detail: 'Sends emails such as dockets, sign-off links, invites and reminders.',
  },
  {
    service: 'Twilio',
    detail:
      'Sends SMS messages such as sign-off links and scheduling notices, and phone verification codes.',
  },
  {
    service: 'Xero, MYOB and QuickBooks',
    detail:
      'Accounting and payroll connections. Data is only shared with one of these if your company connects it.',
  },
  {
    service: 'Google Maps',
    detail:
      'Location and distance lookups, such as driving distance between job pins for float fees.',
  },
] as const;

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <div className="pt-20">
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF5ED] pt-4 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="text-[#FF8C32] hover:underline">
                    CivDocs
                  </Link>
                </li>
                <li aria-hidden="true">&gt;</li>
                <li className="text-gray-700">Security</li>
              </ol>
            </nav>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
              CivDocs security and data protection
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              CivDocs is hosted on Vercel and Supabase, and our database is hosted in Sydney. Each
              company&apos;s data is kept separate at the database level, data is encrypted in
              transit over HTTPS, and we run nightly offsite backups of the database and uploaded
              files. This page sets out how we look after your data, who else handles it, and how to
              reach us with a security question.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold text-base rounded-full hover:shadow-lg transition-all duration-300"
              >
                Book a call
              </Link>
              <Link
                href="/privacy"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-[#1E1E1E]/25 text-[#1E1E1E] font-semibold text-base rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-300"
              >
                Read our privacy policy
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Where your data is hosted
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Our database is hosted in Sydney. Supabase provides our database, authentication
                    and file storage, and Vercel hosts the website and application. Some of the
                    services we use may store or process data outside Australia, as explained in our{' '}
                    <Link href="/privacy" className="text-[#FF8C32] hover:underline">
                      privacy policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">Encryption</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Data sent between your browser or the CivDocs app and our servers is encrypted in
                    transit over HTTPS. Data stored with our hosting providers is encrypted at rest
                    by those providers.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Keeping each company&apos;s data separate
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Each company&apos;s data is kept separate at the database level, and we&apos;ve
                    checked and tested that separation.
                  </p>
                  <p>Inside your company, admins invite users and set their roles.</p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Logins and two-factor authentication
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Two-factor authentication is available for every user. Access to CivDocs&apos;
                    own administration area requires two-factor authentication.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  When CivDocs staff access your account
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We only open a customer&apos;s account for support with that customer&apos;s
                    permission.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">Monitoring</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>We monitor security events and we are alerted to suspicious activity.</p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">Backups</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We run nightly offsite backups of the database and uploaded files, and keep them
                    for 30 days.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Exporting your data and leaving CivDocs
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    After termination, if you ask within 30 days, we will provide a reasonable
                    opportunity to export your content, unless we are legally required to delete it
                    sooner or continued access would create a security or legal risk. See our{' '}
                    <Link href="/terms" className="text-[#FF8C32] hover:underline">
                      terms of service
                    </Link>
                    .
                  </p>
                  <p>
                    Account and organisation records are kept while the account or subscription is
                    active, and for a reasonable period afterwards so we can close the account,
                    resolve disputes, and meet legal obligations. If you request account deletion, we
                    aim to process it within 7 days of a verified request, subject to backups and
                    legal holds. Deleted data can remain in backups for up to 30 days. Billing
                    records are kept for as long as required by tax and corporations law, generally
                    up to 7 years. See our{' '}
                    <Link href="/privacy" className="text-[#FF8C32] hover:underline">
                      privacy policy
                    </Link>
                    .
                  </p>
                  <p>
                    To request account deletion, email support@civdocs.com.au from the email address
                    linked to your CivDocs account. We will confirm receipt and process the deletion
                    within 7 days of receiving your email. Please export any data you wish to keep
                    before requesting deletion. See{' '}
                    <Link href="/account-deletion" className="text-[#FF8C32] hover:underline">
                      account deletion
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Independent testing and ISO 27001
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>An independent penetration test of CivDocs has been completed.</p>
                  <p>CivDocs is working towards ISO 27001 and is not certified.</p>
                  <p>
                    Vercel and Supabase hold their own security certifications, including ISO 27001
                    and SOC 2 Type 2. Those certifications belong to Vercel and Supabase, not to
                    CivDocs.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Services that handle customer data
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>These are the main outside services that handle customer data for CivDocs.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th
                            scope="col"
                            className="py-3 pr-3 sm:pr-4 font-semibold text-[#1E1E1E] align-top w-[38%] sm:w-auto"
                          >
                            Service
                          </th>
                          <th scope="col" className="py-3 font-semibold text-[#1E1E1E] align-top">
                            What it does for CivDocs
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {PROVIDERS.map((row) => (
                          <tr key={row.service} className="border-b border-gray-100">
                            <td className="py-3 pr-3 sm:pr-4 font-medium text-[#1E1E1E] align-top">
                              {row.service}
                            </td>
                            <td className="py-3 text-gray-700 align-top">{row.detail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    For more about how we handle personal information, see our{' '}
                    <Link href="/privacy" className="text-[#FF8C32] hover:underline">
                      privacy policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  Security questions and reporting an issue
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    If you have a security question, a security questionnaire, or you think
                    you&apos;ve found a security issue, email{' '}
                    <a
                      href="mailto:support@civdocs.com.au"
                      className="text-[#FF8C32] hover:underline"
                    >
                      support@civdocs.com.au
                    </a>
                    . If you&apos;re reporting an issue, please include what you found and how to
                    reproduce it, and don&apos;t access or share other customers&apos; data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          faqs={SECURITY_FAQS}
          heading="Security FAQs"
          id="security-faq"
          links={[
            { href: '/privacy', label: 'Privacy policy' },
            { href: '/terms', label: 'Terms of service' },
            { href: '/account-deletion', label: 'Account deletion' },
            { href: '/book', label: 'Book a call' },
          ]}
        />
      </div>
      <Footer />
    </div>
  );
}
