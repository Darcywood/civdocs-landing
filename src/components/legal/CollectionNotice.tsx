import Link from 'next/link';

export default function CollectionNotice({
  className = '',
}: {
  className?: string;
}) {
  return (
    <p className={`text-xs leading-relaxed text-gray-500 ${className}`.trim()}>
      CivDocs Pty Ltd collects these contact details to respond to you, set up or support a trial or
      account, and send service messages. We may also send product updates by email or SMS. You can
      opt out of marketing emails or SMS at any time using the unsubscribe link, by replying STOP to
      an SMS, or by emailing{' '}
      <a href="mailto:support@civdocs.com.au" className="text-[#FF8C32] hover:underline">
        support@civdocs.com.au
      </a>
      . See our{' '}
      <Link href="/privacy" className="text-[#FF8C32] hover:underline">
        Privacy Policy
      </Link>{' '}
      and{' '}
      <Link href="/terms" className="text-[#FF8C32] hover:underline">
        Terms of Service
      </Link>
      .
    </p>
  );
}
