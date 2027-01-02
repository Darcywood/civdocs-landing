import OptimizedImage from '@/components/OptimizedImage';
import CookiePreferencesButton from '@/components/legal/CookiePreferencesButton';
import FooterReviewRatings from '@/components/marketing/FooterReviewRatings';

export default function Footer() {
  return (
    <footer className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Footer Card */}
        <div className="bg-gray-50 rounded-2xl p-8 sm:p-12 lg:p-16 border border-gray-200">
          {/* Footer Links - Two Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Product */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Product</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/plant-hire" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Plant Hire
                    </a>
                  </li>
                  <li>
                    <a href="/plant-hire/operated-plant-hire-software" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Operated plant hire software
                    </a>
                  </li>
                  <li>
                    <a href="/civil-contractors" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Civil Contractors
                    </a>
                  </li>
                  <li>
                    <a href="/industries/quarries" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Quarries
                    </a>
                  </li>
                  <li>
                    <a href="/industries/earthmoving" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Earthmoving
                    </a>
                  </li>
                  <li>
                    <a href="/industries/trucks-and-haulage" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Trucks & Haulage
                    </a>
                  </li>
                  <li>
                    <a href="/civil-contractors/job-cost-tracking" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Job cost tracking
                    </a>
                  </li>
                  <li>
                    <a href="/civil-contractors/timesheets" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Civil contractor timesheets
                    </a>
                  </li>
                  <li>
                    <a href="/civil-contractors/crew-scheduling-software" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Crew scheduling software
                    </a>
                  </li>
                  <li>
                    <a href="/crank-ai" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Crank.ai
                    </a>
                  </li>
                  <li>
                    <a href="/pricing" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Pricing
                    </a>
                  </li>
                </ul>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Features</h3>
                <ul className="grid grid-cols-2 gap-2">
                  <li>
                    <a href="/features/logbook" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Logbook
                    </a>
                  </li>
                  <li>
                    <a href="/features/logbook/day-dockets" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Day dockets
                    </a>
                  </li>
                  <li>
                    <a href="/features/invoicing" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Invoicing
                    </a>
                  </li>
                  <li>
                    <a href="/features/prestarts" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Prestarts
                    </a>
                  </li>
                  <li>
                    <a href="/features/plant-and-equipment" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Plant and equipment
                    </a>
                  </li>
                  <li>
                    <a href="/features/payroll" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Payroll
                    </a>
                  </li>
                  <li>
                    <a href="/features/dashboard" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Dashboard
                    </a>
                  </li>
                  <li>
                    <a href="/features/forms-and-safety" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Forms and safety
                    </a>
                  </li>
                  <li>
                    <a href="/features/scheduling" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Scheduling
                    </a>
                  </li>
                  <li>
                    <a href="/features/jobs" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Jobs
                    </a>
                  </li>
                  <li>
                    <a href="/features/clients" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Clients
                    </a>
                  </li>
                  <li>
                    <a href="/features/site-diary" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Site diary
                    </a>
                  </li>
                  <li>
                    <a href="/features/truck-tracking" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Truck tracking
                    </a>
                  </li>
                  <li>
                    <a href="/features/site-docs" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Site docs
                    </a>
                  </li>
                  <li>
                    <a href="/features/timesheets-and-leave" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Timesheets and leave
                    </a>
                  </li>
                  <li>
                    <a href="/features/employees-and-onboarding" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Employees and onboarding
                    </a>
                  </li>
                  <li>
                    <a href="/features/quarry" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Quarry
                    </a>
                  </li>
                  <li>
                    <a href="/features/site-equipment" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Site equipment
                    </a>
                  </li>
                  <li>
                    <a href="/features/purchase-orders" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Purchase orders
                    </a>
                  </li>
                  <li>
                    <a href="/features/suppliers" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Suppliers
                    </a>
                  </li>
                  <li>
                    <a href="/features/pipeline-leads" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Pipeline &amp; Leads
                    </a>
                  </li>
                  <li>
                    <a href="/integrations" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Integrations
                    </a>
                  </li>
                  <li>
                    <a href="/integrations/xero" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Xero integration
                    </a>
                  </li>
                  <li>
                    <a href="/integrations/myob" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      MYOB
                    </a>
                  </li>
                  <li>
                    <a href="/integrations/quickbooks" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      QuickBooks
                    </a>
                  </li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Resources</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/compare" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Compare
                    </a>
                  </li>
                  <li>
                    <a href="/alternatives" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Software Alternatives
                    </a>
                  </li>
                  <li>
                    <a href="/best/plant-hire-software-australia" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Best Plant Hire Software
                    </a>
                  </li>
                  <li>
                    <a href="/best/operated-plant-hire-software-australia" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Best Operated Plant Hire Software
                    </a>
                  </li>
                  <li>
                    <a href="/best/civil-cost-tracking-software-australia" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Best Civil Cost Tracking Software
                    </a>
                  </li>
                  <li>
                    <a href="/best/civil-invoicing-software-australia" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Best Civil Invoicing Software
                    </a>
                  </li>
                  <li>
                    <a href="/best/plant-maintenance-and-service-history-software-australia" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Best Plant Maintenance Software
                    </a>
                  </li>
                  <li>
                    <a href="/case-studies" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Case studies
                    </a>
                  </li>
                  <li>
                    <a href="/guides" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Guides
                    </a>
                  </li>
                  <li>
                    <a href="/free-tools" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Free tools
                    </a>
                  </li>
                  <li>
                    <a href="/free-tools/templates" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Free templates
                    </a>
                  </li>
                  <li>
                    <a href="/free-tools/calculators" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Free calculators
                    </a>
                  </li>
                  <li>
                    <a href="/blog" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/video-tutorials" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Video Tutorials
                    </a>
                  </li>
                  <li>
                    <a href="/affiliate-partners" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Affiliate Partners
                    </a>
                  </li>
                  <li>
                    <a href="/crank-ai-cheat-sheet" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Crank.ai Cheat Sheet
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div className="grid grid-cols-2 gap-8">
              {/* Policies */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Policies</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/terms" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="/privacy" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="/security" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Security
                    </a>
                  </li>
                  <li>
                    <CookiePreferencesButton className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm" />
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Support</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/support" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Support & Feedback
                    </a>
                  </li>
                  <li>
                    <a href="/book" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Book a call
                    </a>
                  </li>
                  <li>
                    <a href="/get-a-callback" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Get a call back
                    </a>
                  </li>
                  <li>
                    <a href="/signup" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Start a free trial
                    </a>
                  </li>
                  <li>
                    <a href="/start-trial" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      Start trial
                    </a>
                  </li>
                  <li>
                    <a href="tel:1300071577" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      1300 071 577
                    </a>
                  </li>
                  <li>
                    <a href="mailto:support@civdocs.com.au" className="text-gray-600 hover:text-[#FF8C32] transition-colors text-sm">
                      support@civdocs.com.au
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* App Store Downloads */}
          <div className="border-t border-gray-200 pt-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* App Store Badge */}
              <a
                href="https://apps.apple.com/au/app/civ-docs/id6756803850"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                style={{ height: '40px' }}
              >
                <svg width="20" height="24" viewBox="0 0 20 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] font-light">Download on the</span>
                  <span className="text-sm font-semibold -mt-0.5">App Store</span>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="https://play.google.com/store/apps/details?id=com.civdocs.app&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-black border-2 border-white text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                style={{ height: '40px' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Green triangle (top-left) */}
                  <path d="M1 1L1 9L9 1L1 1Z" fill="#48B352"/>
                  {/* Yellow triangle (middle-left) */}
                  <path d="M1 9L1 15L9 9L1 9Z" fill="#FBC02D"/>
                  {/* Red triangle (bottom-left) */}
                  <path d="M1 15L1 23L9 15L1 15Z" fill="#E53935"/>
                  {/* Blue triangle (right side) */}
                  <path d="M9 1L23 12L9 23L9 1Z" fill="#4285F4"/>
                </svg>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-[9px] font-normal tracking-wide">GET IT ON</span>
                  <span className="text-base font-medium -mt-0.5">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Review ratings */}
          <FooterReviewRatings />

          {/* Copyright */}
          <div className="border-t border-gray-200 pt-8">
            <p className="text-gray-500 text-sm text-center">
              © 2026 CivDocs. All rights reserved.
              <span className="mx-2 text-gray-300" aria-hidden>
                ·
              </span>
              <a href="/blog" className="text-gray-400 hover:text-[#FF8C32] transition-colors">
                Blog
              </a>
              <span className="mx-2 text-gray-300" aria-hidden>
                ·
              </span>
              <a href="/case-studies" className="text-gray-400 hover:text-[#FF8C32] transition-colors">
                Case studies
              </a>
              <span className="mx-2 text-gray-300" aria-hidden>
                ·
              </span>
              <a href="/about" className="text-gray-400 hover:text-[#FF8C32] transition-colors">
                About
              </a>
              <span className="mx-2 text-gray-300" aria-hidden>
                ·
              </span>
              <a href="/darcy-wood" className="text-gray-400 hover:text-[#FF8C32] transition-colors">
                Founder
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}







