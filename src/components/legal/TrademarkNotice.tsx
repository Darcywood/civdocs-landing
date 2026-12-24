export const TRADEMARK_NOTICE =
  'All third-party product names, logos, and brands are trade marks of their respective owners. CivDocs is not affiliated with, endorsed by, or an official partner of any third-party provider mentioned on this page.';

export default function TrademarkNotice({ className = '' }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-gray-500 ${className}`.trim()}>{TRADEMARK_NOTICE}</p>
  );
}
