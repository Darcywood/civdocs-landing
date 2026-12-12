'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

const STEPS = [
  {
    title: 'We review your request',
    body: 'We check every request so CivDocs is set up properly for your business.',
  },
  {
    title: "We'll be in touch within 1 business day",
    body: "We'll email or call you to confirm your access.",
  },
  {
    title: 'Your 14-day free trial starts',
    body: 'Once approved, you log in with the email and password you just chose. The 14 days start then, not now.',
  },
];

function TrialSuccessContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const alreadyRequested = searchParams.get('already') === '1';

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#FFFAF7] to-[#FFF5ED] flex items-center justify-center px-6 py-16">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] rounded-full flex items-center justify-center shadow-xl">
            <svg className="w-11 h-11 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl font-semibold text-[#1E1E1E] mb-6 tracking-tight">
          {alreadyRequested ? "You've already requested access" : 'Thanks for requesting access to CivDocs'}
        </h1>

        <p className="text-xl text-gray-600 mb-4 leading-relaxed">
          {alreadyRequested
            ? "Your request is with us. There's no need to send another one."
            : "We'll be in touch within 1 business day to give you access."}
        </p>

        {email && (
          <p className="text-lg text-gray-600 mb-8">
            We&apos;ll contact you at <span className="font-semibold text-[#1E1E1E]">{email}</span>
          </p>
        )}

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8 text-left">
          <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-6 text-center">What happens next?</h2>
          <div className="space-y-5">
            {STEPS.map((step, index) => (
              <div key={step.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] rounded-full flex items-center justify-center text-white font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E1E] mb-1">{step.title}</h3>
                  <p className="text-gray-600">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#FF8C32]/10 to-[#F5B041]/10 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-[#1E1E1E] mb-2">Want to get started sooner?</h3>
          <p className="text-gray-700 mb-4">Book a quick call and we&apos;ll walk you through CivDocs and get you set up.</p>
          <Link
            href="/book"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white font-semibold text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Book a call
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-200 text-[#1E1E1E] font-semibold text-lg rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-300"
          >
            ← Back to home
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-200 text-[#1E1E1E] font-semibold text-lg rounded-full hover:border-[#FF8C32] hover:text-[#FF8C32] transition-all duration-300"
          >
            View pricing
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-8">
          Questions?{' '}
          <a href="mailto:support@civdocs.com.au" className="text-[#FF8C32] hover:underline font-medium">
            support@civdocs.com.au
          </a>{' '}
          or{' '}
          <a href="tel:1300071577" className="text-[#FF8C32] hover:underline font-medium">
            1300 071 577
          </a>
        </p>
      </div>
    </div>
  );
}

export default function TrialSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-b from-white via-[#FFFAF7] to-[#FFF5ED] flex items-center justify-center px-6 py-12">
          <div className="max-w-md w-full text-center">
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      }
    >
      <TrialSuccessContent />
    </Suspense>
  );
}
