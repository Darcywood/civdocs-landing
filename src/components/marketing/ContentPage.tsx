import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContentPageJsonLd from '@/components/marketing/ContentPageJsonLd';
import ContentPageMarkdown from '@/components/marketing/ContentPageMarkdown';
import type { ContentPageData } from '@/data/pages/types';

const trialButtonClass =
  'inline-flex items-center justify-center px-7 py-3 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.02] transition-all';
const secondaryButtonClass =
  'inline-flex items-center justify-center px-7 py-3 border-2 border-[#FF8C32] text-[#1E1E1E] font-semibold rounded-full hover:bg-[#FFF5ED] transition-all';

function CtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Link href="/signup" className={trialButtonClass}>
        Start Free Trial
      </Link>
      <Link href="/book" className={secondaryButtonClass}>
        Book a Call
      </Link>
    </div>
  );
}

export default function ContentPage({ data }: { data: ContentPageData }) {
  return (
    <div className="min-h-screen bg-[#FFFEFB]">
      <ContentPageJsonLd data={data} />
      <Header />
      <main className="pt-20">
        <section className="bg-[#FFFEFB] py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
              {data.breadcrumb.map((item, index) => {
                const isLast = index === data.breadcrumb.length - 1;
                return (
                  <span key={`${item.name}-${index}`} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">&gt;</span> : null}
                    {item.href && !isLast ? (
                      <Link href={item.href} className="hover:text-[#FF8C32] transition-colors">
                        {item.name}
                      </Link>
                    ) : (
                      <span className={isLast ? 'text-[#1E1E1E] font-medium' : 'text-gray-500'}>{item.name}</span>
                    )}
                  </span>
                );
              })}
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                {data.h1}
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">{data.topAnswer}</p>
              <CtaButtons />
              <p className="mt-4 text-sm text-gray-500">14 day free trial, no credit card required. Set up in a day.</p>
            </div>
          </div>
        </section>

        {data.sections.map((section) => (
          <section key={section.id} id={section.id} className="py-10 sm:py-12 bg-[#FFFEFB] scroll-mt-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                  {section.h2}
                </h2>
                <ContentPageMarkdown content={section.body} />
              </div>
            </div>
          </section>
        ))}

        <section className="py-12 sm:py-16 bg-[#FFFEFB]" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2
                id="faq-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-8"
              >
                Frequently asked questions
              </h2>
              <div className="space-y-6">
                {data.faqs.map((item) => (
                  <div key={item.question} className="border border-orange-100 rounded-2xl bg-white p-5 sm:p-6 shadow-sm">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#1E1E1E] mb-2">{item.question}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {data.relatedLinks && data.relatedLinks.length > 0 ? (
          <section className="py-12 sm:py-16 bg-[#FFFEFB]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <h3 className="text-base font-semibold text-[#1E1E1E]">{link.title}</h3>
                    {link.text ? <p className="mt-1 text-sm text-gray-500 leading-snug">{link.text}</p> : null}
                    <span className="mt-3 inline-block text-xs font-medium text-[#FF8C32]">Learn more</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-[#FFFEFB] py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mb-6">
                {data.cta.h2}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">{data.cta.body}</p>
              <CtaButtons />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
