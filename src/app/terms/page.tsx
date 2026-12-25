import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <div className="pt-20">
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF5ED] pt-4 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                Terms of Service
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">Effective December 2026</p>
              <p className="mt-2 text-base text-gray-500">Last updated: December 2026</p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">1. About these Terms</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    These Terms of Service (&quot;Terms&quot;) are a contract between CivDocs Pty Ltd
                    (ABN 16 691 993 049) (&quot;CivDocs&quot;, &quot;we&quot;, &quot;us&quot;, or
                    &quot;our&quot;) and the person or organisation that uses CivDocs
                    (&quot;you&quot; or &quot;Customer&quot;).
                  </p>
                  <p>
                    By creating an account, starting a trial, or using the CivDocs website, apps, or
                    related services (together, the &quot;Service&quot;), you agree to these Terms. If
                    you use the Service for an organisation, you confirm that you are authorised to
                    bind that organisation.
                  </p>
                  <p>
                    These Terms are the single canonical Terms of Service for CivDocs. If a written
                    order or subscription confirmation conflicts with these Terms, the order prevails
                    only for the commercial details it covers, such as fees and the subscription
                    period.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">2. Definitions</h2>
                <div className="text-gray-700 leading-relaxed space-y-3">
                  <p>
                    <strong>&quot;Account&quot;</strong> means a registered CivDocs account.
                  </p>
                  <p>
                    <strong>&quot;Content&quot;</strong> means data, files, photos, signatures,
                    documents, and other materials uploaded to or generated in the Service.
                  </p>
                  <p>
                    <strong>&quot;Organisation&quot;</strong> means a business or entity that holds a
                    CivDocs subscription or trial.
                  </p>
                  <p>
                    <strong>&quot;Subscription&quot;</strong> means a paid plan for the Service, on
                    the pricing and modules agreed at signup, checkout, or in a written quote.
                  </p>
                  <p>
                    <strong>&quot;Trial&quot;</strong> means any free trial we offer.
                  </p>
                  <p>
                    <strong>&quot;User&quot;</strong> means any person who accesses the Service,
                    including admins, supervisors, employees, and invited users.
                  </p>
                </div>
              </div>

              <div className="mb-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  3. Nature of the Service
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs is software for recording, organising, and displaying operational
                    information for civil contractors, plant hire businesses, and related teams.
                  </p>
                  <p>CivDocs:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>does not provide financial, legal, safety, accounting, payroll, tax, or compliance advice</li>
                    <li>does not replace your professional judgment, WHS system, or payroll obligations</li>
                    <li>does not guarantee that Content is accurate, complete, or legally sufficient</li>
                  </ul>
                  <p>
                    Reports, invoices, timesheets, pre-starts, SWMS, risk assessments, AI outputs, and
                    other documents produced through the Service are tools to help you keep records.
                    You must review and verify them before relying on them.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  4. Accounts and security
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <ul className="list-disc pl-6 space-y-2">
                    <li>You must provide accurate account information and keep it up to date.</li>
                    <li>You must be at least 18 years old, or use the Service under the supervision of an adult authorised by the Organisation.</li>
                    <li>You are responsible for keeping login details confidential and for activity under your Account.</li>
                    <li>Organisation admins are responsible for inviting Users, setting roles, and ensuring Users comply with these Terms.</li>
                    <li>Tell us promptly at support@civdocs.com.au if you suspect unauthorised access.</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  5. Subscriptions, trials, and billing
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">5.1 Plans and fees</h3>
                  <p>
                    CivDocs pricing is set for each business, based on crew size, fleet size, and the
                    modules required. The fees, billing cycle, and inclusions that apply to you are
                    those shown at checkout, in your Account, or in a written quote we send you.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Subscriptions are billed in advance on a recurring monthly or annual cycle, unless we agree otherwise.</li>
                    <li>Payments are processed by Stripe. CivDocs does not store full card numbers.</li>
                    <li>Fees are in Australian dollars unless we state otherwise, and GST is added where required.</li>
                    <li>We may change fees for a future billing period by giving at least 30 days&apos; notice. If you do not agree, you may cancel before the new fees take effect.</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">5.2 Free trial</h3>
                  <p>
                    If we offer a Trial, you may use the Service for the stated trial period. At the
                    end of the Trial you need a paid Subscription to continue, unless we agree
                    otherwise. We may end a Trial if it is misused.
                  </p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">5.3 Failed payment</h3>
                  <p>
                    If a payment fails, we will try to notify you. We may suspend access if the amount
                    remains unpaid after a reasonable reminder. You remain responsible for fees
                    incurred before suspension.
                  </p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">5.4 Cancellation</h3>
                  <p>
                    You may cancel a Subscription at any time. Cancellation takes effect at the end of
                    the current paid billing period, unless we agree an earlier end date. You will
                    keep access until that date.
                  </p>

                  <h3 className="text-xl font-semibold text-[#1E1E1E] mt-6 mb-3">5.5 Refunds</h3>
                  <p>
                    If you cancel, we do not automatically refund fees already paid for the current
                    billing period, except where a refund is required by law or where we agree to one.
                    If the Service has a major failure, or we cancel your Subscription other than for
                    your material breach, we will provide a fair and proportionate refund of unused
                    prepaid fees.
                  </p>
                  <p>
                    Nothing in these Terms excludes, restricts, or modifies any consumer guarantee,
                    right, or remedy under the Australian Consumer Law that cannot be excluded. If the
                    Australian Consumer Law applies and the Service fails to meet a consumer
                    guarantee, you may be entitled to a remedy such as resupply or a refund.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  6. Customer Content and records
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    You retain ownership of Content you upload. You grant CivDocs a non-exclusive,
                    worldwide licence to host, process, transmit, and display that Content only as
                    needed to provide, secure, and support the Service, and as described in our{' '}
                    <Link href="/privacy" className="text-[#FF8C32] hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <p>You are responsible for:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>the accuracy and legality of Content</li>
                    <li>having the rights and notices needed to collect and upload personal information about workers, clients, supervisors, and other people</li>
                    <li>keeping any independent records required by law</li>
                  </ul>
                  <p>You must not upload Content that is unlawful, infringing, malicious, or that you do not have authority to provide.</p>
                  <p>
                    We may remove Content or suspend access if we reasonably believe it breaches these
                    Terms or the law. We do not routinely monitor all Content.
                  </p>
                  <p>
                    We take reasonable care with hosting and backups, but you should keep copies of
                    records that are critical to your business. After termination we will, on request
                    made within 30 days, provide a reasonable opportunity to export Customer Content,
                    unless we are legally required to delete it sooner or continued access would
                    create a security or legal risk.
                  </p>
                </div>
              </div>

              <div className="mb-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  7. AI and automated processing
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    The Service may include AI and automated features, including Crank.ai, invoice and
                    docket matching, SWMS and risk assessment drafting, capability statement drafting,
                    machine specification lookup, and other document processing.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>AI outputs can be incomplete, outdated, or wrong.</li>
                    <li>You must review and verify AI outputs before using them for quoting, safety, payroll, invoicing, tenders, or any other decision.</li>
                    <li>AI features are not a substitute for a competent person, a WHS professional, or a qualified adviser.</li>
                    <li>We may use third-party AI providers to process prompts and relevant Customer Content as described in the Privacy Policy.</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  8. Intellectual property
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    CivDocs and its licensors own the Service, including software, branding, website
                    content, templates, and documentation. These Terms do not transfer that ownership
                    to you.
                  </p>
                  <p>
                    We grant you a limited, non-exclusive, non-transferable licence to use the Service
                    during your Trial or Subscription for your internal business purposes, in
                    accordance with these Terms.
                  </p>
                  <p>You must not:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>copy, modify, reverse engineer, or create derivative works of the Service, except as allowed by law</li>
                    <li>resell, sublicense, or provide the Service to a third party except for Users you authorise</li>
                    <li>remove proprietary notices</li>
                    <li>use CivDocs names or logos except as needed to identify the Service in ordinary business use</li>
                  </ul>
                  <p>
                    If you send feedback, you grant us a perpetual, royalty-free licence to use it to
                    improve the Service, without identifying you publicly unless you agree.
                  </p>
                  <p>
                    Third-party names such as Xero, MYOB, and QuickBooks are trade marks of their
                    owners. CivDocs is not affiliated with those providers unless we say so in
                    writing.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">9. Privacy</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We handle personal information in accordance with our{' '}
                    <Link href="/privacy" className="text-[#FF8C32] hover:underline">
                      Privacy Policy
                    </Link>
                    , the Privacy Act 1988 (Cth), and the Australian Privacy Principles, where they
                    apply.
                  </p>
                  <p>
                    You must ensure that your collection and upload of personal information about
                    workers, clients, site supervisors, and other people is lawful, and that those
                    people have any required notice.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">10. Acceptable use</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>You must not:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>use the Service for unlawful, harmful, or fraudulent purposes</li>
                    <li>interfere with security, probe systems without authorisation, or introduce malware</li>
                    <li>access another Organisation&apos;s data without authority</li>
                    <li>use the Service in a way that unreasonably burdens infrastructure</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12 bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  11. Australian Consumer Law and liability
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Nothing in these Terms excludes, restricts, or modifies any guarantee, right, or
                    remedy under the Australian Consumer Law or any other law that cannot lawfully be
                    excluded.
                  </p>
                  <p>
                    To the extent permitted by law, and subject to the Australian Consumer Law:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>the Service is provided on an as-available basis</li>
                    <li>we do not warrant that the Service will be uninterrupted or error-free</li>
                    <li>we are not liable for decisions you make based on Content or AI outputs that you did not independently verify</li>
                    <li>neither party is liable for indirect or consequential loss, except to the extent that liability cannot be excluded by law, or to the extent the loss was caused by that party&apos;s fraud, wilful misconduct, or breach of confidentiality or privacy obligations</li>
                  </ul>
                  <p>
                    To the extent permitted by law, CivDocs&apos; total aggregate liability arising out
                    of or in connection with the Service is limited to the fees paid by you for the
                    Service in the 12 months before the claim. This cap does not apply to liability
                    that cannot be limited by law, or to loss caused by our fraud or wilful
                    misconduct.
                  </p>
                  <p>
                    If the Australian Consumer Law applies and a consumer guarantee is not met, our
                    liability is limited, where the law allows, to resupplying the Service or paying
                    the cost of resupply.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">12. Indemnity</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Each party indemnifies the other against third-party claims, losses, and
                    reasonable costs to the extent caused by:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>that party&apos;s breach of these Terms</li>
                    <li>that party&apos;s negligence, fraud, or wilful misconduct</li>
                    <li>in your case, Content you upload or your unlawful use of the Service</li>
                    <li>in our case, a claim that the Service, used as permitted, infringes a third party&apos;s intellectual property rights</li>
                  </ul>
                  <p>
                    An indemnity is reduced to the extent the loss was caused by the indemnified
                    party. You are not required to indemnify CivDocs for loss caused by CivDocs&apos;
                    own negligence, breach, or wilful misconduct. We will give prompt notice of a
                    claim and reasonable cooperation. The indemnifying party may control the defence
                    if it accepts the indemnity, provided it does not settle in a way that admits
                    fault by the other party without consent, not to be unreasonably withheld.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">13. Suspension and termination</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>You may stop using the Service and cancel as set out in clause 5.4.</p>
                  <p>
                    Either party may terminate these Terms if the other party materially breaches them
                    and does not remedy the breach within 14 days after receiving written notice,
                    where the breach is capable of remedy.
                  </p>
                  <p>
                    We may suspend or terminate access immediately if we reasonably believe there is
                    an urgent security risk, unlawful use, non-payment after notice, or a legal
                    requirement to do so. Where it is reasonable, we will give notice and a chance to
                    fix the issue first.
                  </p>
                  <p>
                    On termination, your licence to use the Service ends. Clauses that by their nature
                    should survive, including intellectual property, privacy, liability, indemnity,
                    and governing law, continue to apply.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">14. Dispute resolution</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    If a dispute arises, a party must first give written notice describing the
                    dispute. The parties will then try in good faith to resolve it within 30 days,
                    including by a senior representative discussion if needed.
                  </p>
                  <p>
                    If the dispute is not resolved, either party may refer it to mediation in
                    Queensland administered by a mediator agreed by the parties or, failing agreement,
                    appointed by the Resolution Institute. If mediation does not resolve the dispute
                    within 30 days after the mediator is appointed, either party may start court
                    proceedings.
                  </p>
                  <p>
                    Nothing in this clause prevents a party from seeking urgent injunctive relief, or
                    from exercising rights that cannot be delayed under the Australian Consumer Law or
                    other applicable law. This clause does not include a class action waiver.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">15. Governing law</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    These Terms are governed by the laws of Queensland and the Commonwealth of
                    Australia. The parties submit to the non-exclusive jurisdiction of the courts of
                    Queensland and the courts that hear appeals from them.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">16. Changes to these Terms</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    We may update these Terms from time to time. If a change is material and adverse
                    to you, we will give at least 30 days&apos; notice by email or through the
                    Service, unless a shorter period is required for legal, security, or operational
                    reasons.
                  </p>
                  <p>
                    If you do not agree with a material adverse change, you may cancel your
                    Subscription before the change takes effect and, if you have prepaid fees for a
                    period after cancellation, receive a pro rata refund of the unused prepaid amount.
                    Continued use after the effective date means you accept the updated Terms, except
                    where the law requires a different process.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">17. Assignment</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    You may assign these Terms to a successor of your business if you give us prior
                    written notice and the successor agrees to be bound by these Terms. We may assign
                    these Terms to a related body corporate or to a successor of our business, and we
                    will give you notice of that assignment. Neither party may otherwise assign these
                    Terms without the other party&apos;s consent, which must not be unreasonably
                    withheld.
                  </p>
                </div>
              </div>

              <div className="mb-12 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">
                  18. Plant, safety, payroll, and free tools
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Pre-starts, SWMS, risk assessments, fault logs, timesheets, allowances, overtime,
                    invoices, and similar records are based on information entered by Users. CivDocs
                    does not certify those records, enforce safety procedures, interpret awards, or
                    lodge tax or payroll obligations for you.
                  </p>
                  <p>
                    Free website tools, including the CSV to KML converter, machine risk assessment
                    generator, and capability statement generator, are general utilities. They are not
                    surveying, engineering, WHS, legal, or financial advice. You must check every
                    output before using it.
                  </p>
                </div>
              </div>

              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-4">19. General</h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <ul className="list-disc pl-6 space-y-2">
                    <li>If a clause is unenforceable, it is severed to the extent needed and the rest of the Terms continue.</li>
                    <li>A failure to enforce a right is not a waiver of that right.</li>
                    <li>These Terms, the Privacy Policy, and any agreed order form the entire agreement about the Service.</li>
                    <li>Notices to CivDocs may be sent to support@civdocs.com.au. Notices to you may be sent to the email on your Account.</li>
                    <li>Neither party is liable for delay caused by events beyond its reasonable control, except for payment obligations.</li>
                  </ul>
                </div>
              </div>

              <div className="mb-12 mt-16 bg-gray-50 rounded-xl p-8">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1E1E] mb-6">Contact</h2>
                <div className="text-gray-700 leading-relaxed space-y-3">
                  <p>Questions about these Terms can be sent to:</p>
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
                </div>
              </div>

              <div className="border-t-2 border-gray-200 pt-8 mt-12">
                <p className="text-center text-lg font-semibold text-gray-900">
                  By using CivDocs, you acknowledge that you have read and agree to these Terms of
                  Service.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
