import Footer from '@/components/Footer';
import Header from '@/components/Header';
import CookiePreferencesButton from '@/components/legal/CookiePreferencesButton';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <div className="pt-20">
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF5ED] pt-4 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                Privacy Policy
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-2">Effective December 2026</p>
              <p className="text-base text-gray-500">Last updated: December 2026</p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">1. Introduction</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs Pty Ltd (ABN 16 691 993 049) (&quot;CivDocs&quot;, &quot;we&quot;,
                    &quot;us&quot;, or &quot;our&quot;) is committed to protecting personal
                    information. This Privacy Policy explains how we collect, hold, use, and disclose
                    personal information when you visit civdocs.com.au, use CivDocs software, contact
                    us, or use our free tools.
                  </p>
                  <p>
                    This policy is aligned with the Privacy Act 1988 (Cth) and the Australian Privacy
                    Principles (APPs). It is the canonical Privacy Policy for CivDocs.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">2. Who we are and how to contact us</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs provides construction management software for Australian civil
                    contractors, plant hire businesses, and related teams. Our privacy contact is:
                  </p>
                  <p>
                    CivDocs Pty Ltd
                    <br />
                    ABN 16 691 993 049
                    <br />
                    Email:{' '}
                    <a href="mailto:support@civdocs.com.au" className="text-[#FF8C32] hover:underline">
                      support@civdocs.com.au
                    </a>
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">3. Personal information we collect</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>We collect personal information that is reasonably necessary for our functions.</p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.1 Account and contact information</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>name, email address, phone number, and password (stored in hashed form)</li>
                    <li>company name, role, and organisation membership</li>
                    <li>billing contact and invoice details</li>
                    <li>messages you send through trial, callback, booking, support, or partner forms</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.2 Work, payroll, and employment information</h3>
                  <p>Depending on how an organisation uses CivDocs, this may include:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>timesheets, leave, allowances, overtime, and pay-related rates entered by the organisation</li>
                    <li>licences, tickets, and qualification documents</li>
                    <li>employee onboarding details, which can include tax file numbers (TFNs), emergency contacts, and bank details where an organisation chooses to collect them for payroll onboarding</li>
                    <li>bank BSB, account number, and account name used to display payment instructions on invoices</li>
                  </ul>
                  <p>
                    TFNs are collected only where an organisation uses onboarding or payroll features
                    that ask for them. We handle TFN information in line with the Privacy (Tax File
                    Number) Rule 2015, and we do not use TFNs for marketing.
                  </p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.3 Site, plant, and operational records</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>pre-start inspections, fault reports, SWMS, risk assessments, and site diaries</li>
                    <li>machine records, logbooks, dockets, photos of sites, plant, and dockets</li>
                    <li>signatures captured on dockets, forms, or trade documents</li>
                    <li>job locations and related operational notes</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.4 Information about people who are not CivDocs users</h3>
                  <p>
                    Organisations may enter or collect information about people who do not have a
                    CivDocs login. This can include site supervisors who sign dockets, client
                    contacts, emergency contacts, and other people listed on jobs, forms, or
                    onboarding records. The organisation is responsible for collecting that
                    information lawfully and giving any required notice. We process it to provide the
                    Service to that organisation.
                  </p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.5 Website, device, and attribution information</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>IP address, browser type, pages visited, and referring URLs</li>
                    <li>campaign parameters such as UTM tags, gclid, and fbclid</li>
                    <li>cookies and similar technologies described in section 8</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">3.6 Free tools and AI inputs</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>CSV files and conversion settings submitted to the free CSV to KML converter</li>
                    <li>machine details, answers, photos, and lead details submitted to the free risk assessment tool</li>
                    <li>business answers, logos, and photos submitted to the capability statement generator</li>
                    <li>prompts, files, and organisation data used with Crank.ai or other AI features</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">4. How we collect personal information</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>We collect personal information:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>directly from you, when you create an account, fill in a form, book a call, or use a free tool</li>
                    <li>from your organisation, when an admin invites you or enters worker or client records</li>
                    <li>from people using the Service on site, such as a supervisor signing a docket</li>
                    <li>automatically through cookies, pixels, and server logs when you use our website</li>
                    <li>from integration partners you or your organisation connect, such as Xero, MYOB, or QuickBooks</li>
                  </ul>
                  <p>
                    If you provide personal information about someone else, you must have authority to
                    do so.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">5. Why we use personal information</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>We use personal information to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>provide, operate, secure, and support CivDocs</li>
                    <li>create trials and accounts, process billing, and provide customer support</li>
                    <li>enable timesheets, dockets, pre-starts, invoicing, payroll export, and related workflows</li>
                    <li>generate documents, reports, and AI-assisted outputs that you ask for</li>
                    <li>respond to enquiries, callbacks, and bookings</li>
                    <li>send service messages and, where permitted, product updates by email or SMS</li>
                    <li>measure website performance, attribute signups, and advertise CivDocs</li>
                    <li>improve the Service and prevent misuse</li>
                    <li>comply with law and respond to lawful requests</li>
                  </ul>
                  <p>
                    You can opt out of marketing emails or SMS at any time by using the unsubscribe
                    link, replying STOP to an SMS, or emailing support@civdocs.com.au. We may still
                    send service messages about your account, trial, booking, or security.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">6. AI and automated processing</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs uses AI and automated processing for more than the Crank.ai assistant.
                    Depending on the feature, this can include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Crank.ai answers based on organisation data you are authorised to see</li>
                    <li>AI-assisted invoice and docket matching</li>
                    <li>AI-assisted SWMS and risk assessment drafting</li>
                    <li>automated document processing, including capability statement drafting and machine specification lookup on free tools</li>
                  </ul>
                  <p>
                    To provide these features, we may send prompts, relevant records, uploaded files,
                    and conversation context to AI providers, currently including OpenAI. Those
                    providers process the data to return an output to CivDocs. We do not use your
                    organisation&apos;s operational data to train general AI models.
                  </p>
                  <p>
                    AI outputs can be wrong or incomplete. Users should review and verify AI outputs
                    before relying on them for safety, quoting, payroll, invoicing, tenders, or any
                    other decision. AI features do not make solely automated decisions that have legal
                    or similarly significant effects without a person remaining responsible for the
                    outcome.
                  </p>
                  <p>
                    APP 1.7 to 1.9 require us to be transparent about computer programs that use
                    personal information to make decisions. Where a CivDocs feature uses personal
                    information in an automated way, the kinds of personal information involved are
                    the records described in section 3 that are relevant to that feature, such as job,
                    docket, timesheet, plant, and prompt data. The kinds of decisions or outputs are
                    suggested matches, draft documents, summaries, and answers for a User to review.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">7. Disclosure and service providers</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>We do not sell personal information. We may disclose it to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>your organisation and Users authorised by that organisation</li>
                    <li>service providers who help us run CivDocs</li>
                    <li>integration partners you choose to connect</li>
                    <li>professional advisers, insurers, or authorities where required or permitted by law</li>
                    <li>a buyer or successor if our business is restructured, subject to this policy</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-8 mb-3">7.1 Service providers and integrations</h3>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Cloud hosting and database</h4>
                    <p>
                      Supabase provides database, authentication, and file storage. Vercel hosts the
                      website and related application infrastructure. These providers may log IP
                      addresses and request metadata for security and operations.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Stripe</h4>
                    <p>Subscription billing and card payments. CivDocs does not store full card numbers.</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Resend</h4>
                    <p>Transactional and product email delivery, including trial, support, and document emails.</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Twilio</h4>
                    <p>
                      SMS delivery for service messages such as sign-off links, booking
                      confirmations, and similar operational texts, where an organisation or user
                      provides a mobile number.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Xero, MYOB, and QuickBooks</h4>
                    <p>
                      If an organisation connects accounting or payroll software, CivDocs may send or
                      receive clients, invoices, employees, timesheets, and related records needed for
                      that integration.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Google Maps</h4>
                    <p>
                      Distance or location lookups, such as float fee driving distance between job
                      pins, may use Google Maps. Google may receive location or address data needed
                      for that lookup.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">Meta and Google advertising</h4>
                    <p>
                      If you choose Accept all in the cookie banner, Meta Pixel and Google Ads tags on
                      civdocs.com.au receive website usage and conversion information for analytics,
                      attribution, and advertising, as described in section 8.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">AI providers</h4>
                    <p>
                      OpenAI and any replacement AI provider we use to generate or process AI outputs,
                      as described in section 6.
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 my-4">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] mb-2">OpenStreetMap</h4>
                    <p>
                      The free CSV to KML map preview loads map tiles from OpenStreetMap. That request
                      may include your IP address and the map area being viewed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">8. Cookies, analytics, and advertising</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    civdocs.com.au uses cookies and similar technologies for essential site functions
                    and for analytics, attribution, and advertising.
                  </p>
                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">8.1 What we use</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>essential cookies and local storage for security, session handling, and remembering your cookie banner choice</li>
                    <li>signup attribution storage, including campaign parameters and first-touch details, so we can understand which visit led to a trial</li>
                    <li>Meta Pixel, which may set cookies such as _fbp and _fbc and collect page views and conversion events</li>
                    <li>Google Ads gtag.js, which may set cookies such as _gcl_aw and collect ad click and conversion events</li>
                  </ul>
                  <p>
                    These advertising and analytics tools help us measure visits, understand which
                    campaigns lead to trials or bookings, and show or measure CivDocs ads. They are
                    not limited to strictly necessary cookies.
                  </p>
                  <p>
                    When you first visit civdocs.com.au, the cookie banner lets you choose Accept all
                    or Accept necessary. Accept all allows Meta Pixel and Google Ads. Accept necessary
                    keeps those advertising tags unloaded. Closing the banner with the close button
                    has the same effect as Accept necessary.
                  </p>
                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">8.2 How to opt out or limit tracking</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      reopen the cookie banner at any time with{' '}
                      <CookiePreferencesButton className="text-[#FF8C32] hover:underline" />
                      {' '}on this page
                    </li>
                    <li>use your browser settings to block or delete cookies, which also clears the saved banner choice so you can choose again</li>
                    <li>
                      adjust Google Ads Settings at{' '}
                      <a
                        href="https://adssettings.google.com"
                        className="text-[#FF8C32] hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        adssettings.google.com
                      </a>
                    </li>
                    <li>
                      adjust Meta Ad Preferences at{' '}
                      <a
                        href="https://www.facebook.com/adpreferences"
                        className="text-[#FF8C32] hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        facebook.com/adpreferences
                      </a>
                    </li>
                  </ul>
                  <p>
                    Blocking cookies may affect attribution and some site features. Essential
                    operation of a logged-in product session may still require necessary cookies.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">9. Free tools data handling</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>Our public free tools handle inputs as follows.</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>CSV to KML converter:</strong> the CSV is sent to CivDocs servers for
                      conversion. The KML and point list are returned to your browser. We do not save
                      the CSV or KML in our database. Hosting logs may still record technical request
                      metadata. The map preview loads tiles from OpenStreetMap.
                    </li>
                    <li>
                      <strong>Machine risk assessment generator:</strong> machine details, answers,
                      optional photos, and contact details are sent to our servers, stored so we can
                      generate and email the PDF, and retained as a lead and report record. Machine
                      specification lookup may send make and model details to an AI provider.
                    </li>
                    <li>
                      <strong>Capability statement generator:</strong> answers, logos, and photos are
                      uploaded to our servers and stored so we can generate and email the PDF. An AI
                      provider may process your answers to draft the statement.
                    </li>
                  </ul>
                  <p>
                    Free tool outputs are general utilities only. They are not surveying, engineering,
                    WHS, legal, or financial advice. See the notices on each tool page and our{' '}
                    <Link href="/terms" className="text-[#FF8C32] hover:underline">
                      Terms of Service
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">10. Overseas disclosure and processing</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Some service providers store or process personal information outside Australia.
                    This can include cloud hosting, email, SMS, payments, maps, advertising, and AI
                    processing. Depending on the provider, locations may include Australia, the United
                    States, and other countries where those providers or their subprocessors operate.
                  </p>
                  <p>
                    AI processing, including OpenAI, may occur outside Australia, commonly in the
                    United States. Advertising providers Meta and Google may also process website
                    data outside Australia.
                  </p>
                  <p>
                    Where APP 8 applies, we take reasonable steps to ensure overseas recipients handle
                    personal information consistently with the APPs, such as by using reputable
                    providers and contractual protections. By using CivDocs, you acknowledge that
                    overseas processing may occur as described in this policy.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">11. Direct marketing</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We may send marketing emails or SMS about CivDocs if you have asked for them, if
                    you are an existing customer and the law allows it, or if you otherwise consented.
                    Every marketing message will identify CivDocs and include a simple way to opt out.
                    We handle electronic marketing in line with the Spam Act 2003 (Cth).
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">12. Security</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We take reasonable technical and organisational steps to protect personal
                    information, including access controls, encryption in transit, and reputable
                    hosting providers. No internet transmission or storage system is completely
                    secure.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">13. Retention</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Account and organisation records are kept while the account or subscription is active, and for a reasonable period afterwards so we can close the account, resolve disputes, and meet legal obligations.</li>
                    <li>If you request account deletion, we aim to process it within 7 days of a verified request, as described on our account deletion page, subject to backups and legal holds.</li>
                    <li>Trial, callback, booking, and support enquiries are kept for as long as needed to respond and manage the sales or support relationship, then deleted or de-identified when no longer required.</li>
                    <li>Free risk assessment and capability statement submissions, including generated PDFs, are kept while needed to deliver the tool, support follow-up, and meet legal or operational needs. Download links are time limited.</li>
                    <li>CSV to KML conversion inputs are processed to return the file and are not stored in our database.</li>
                    <li>Billing records are kept for as long as required by tax and corporations law, generally up to 7 years.</li>
                    <li>Website logs and attribution records are kept for a limited operational period, then deleted or de-identified.</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">14. Access and correction</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    You may ask to access or correct personal information we hold about you. Email{' '}
                    <a href="mailto:support@civdocs.com.au" className="text-[#FF8C32] hover:underline">
                      support@civdocs.com.au
                    </a>
                    . We will respond within a reasonable period, usually 30 days.
                  </p>
                  <p>
                    Some worker or client records are controlled by the organisation that entered
                    them. If your information sits in a customer organisation&apos;s CivDocs account,
                    we may refer you to that organisation or act on its instructions, while still
                    assisting where we are required to do so.
                  </p>
                  <p>
                    If we refuse access or correction, we will tell you why, where the law allows, and
                    how to complain.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">15. Complaints</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    If you have a privacy concern, contact us first at support@civdocs.com.au. Please
                    include your name, contact details, and a description of the issue. We will
                    acknowledge the complaint and aim to respond within 30 days.
                  </p>
                  <p>
                    If you are not satisfied with our response, you can complain to the Office of the
                    Australian Information Commissioner (OAIC):
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      Website:{' '}
                      <a
                        href="https://www.oaic.gov.au"
                        className="text-[#FF8C32] hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        www.oaic.gov.au
                      </a>
                    </li>
                    <li>Phone: 1300 363 992</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">16. Notifiable data breaches</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    If we suspect a data breach involving personal information, we will contain it,
                    assess whether it is likely to result in serious harm, and take remedial action.
                    Where the Notifiable Data Breaches scheme applies, we will notify affected
                    individuals and the OAIC as required, and we will keep records of eligible
                    breaches.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">17. Sensitive information</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs is not designed as a medical records system. Users may still upload
                    information that is sensitive, such as injury notes or licence images, through
                    free-text fields and files. Organisations must only upload sensitive information
                    where they have a lawful basis to do so. We handle it as part of providing the
                    Service.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">18. Changes to this policy</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We may update this Privacy Policy from time to time. The current version will be
                    published on this page with a revised effective date. If a change is material, we
                    will take reasonable steps to notify account holders, such as by email or an
                    in-product notice.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">19. Contact us</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>For privacy questions, access requests, or complaints, contact:</p>
                  <p className="text-lg">
                    <a href="mailto:support@civdocs.com.au" className="text-[#FF8C32] hover:underline font-medium">
                      support@civdocs.com.au
                    </a>
                  </p>
                  <p className="font-medium">
                    CivDocs Pty Ltd
                    <br />
                    ABN 16 691 993 049
                  </p>
                  <p>
                    You can also request account deletion using the steps on our{' '}
                    <Link href="/account-deletion" className="text-[#FF8C32] hover:underline">
                      account deletion
                    </Link>{' '}
                    page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
