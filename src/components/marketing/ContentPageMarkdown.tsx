import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';
import Link from 'next/link';

const components: Components = {
  p: ({ children }) => (
    <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-700 text-base sm:text-lg">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2 text-gray-700 text-base sm:text-lg">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-[#1E1E1E]">{children}</strong>,
  a: ({ href, children }) => {
    const url = href ?? '#';
    const className = 'text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]';
    if (url.startsWith('/')) {
      return (
        <Link href={url} className={className}>
          {children}
        </Link>
      );
    }
    return (
      <a href={url} className={className}>
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-[#FF8C32]/40 pl-4 text-gray-700 my-4">{children}</blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4">
      <table className="min-w-full text-left text-sm sm:text-base text-gray-700 border border-gray-200 rounded-xl overflow-hidden">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-orange-50/60 text-[#1E1E1E]">{children}</thead>,
  th: ({ children }) => <th className="px-4 py-3 font-semibold border-b border-gray-200">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 border-b border-gray-100 align-top">{children}</td>,
};

export default function ContentPageMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
