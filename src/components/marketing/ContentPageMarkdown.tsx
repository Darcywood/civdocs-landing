import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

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
  h3: ({ children }) => (
    <h3 className="text-xl sm:text-2xl font-semibold text-[#1E1E1E] leading-tight tracking-tight mt-8 mb-3">
      {children}
    </h3>
  ),
  a: ({ href, children }) => {
    const url = href ?? '#';
    const className = 'text-[#FF8C32] font-medium underline underline-offset-2 hover:text-[#e67d2a]';
    const isExternal = url.startsWith('http');
    return (
      <a
        href={url}
        className={className}
        {...(isExternal ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50/40 px-5 py-4 text-gray-700 my-5 shadow-sm">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-5 rounded-2xl border border-orange-100 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm sm:text-base text-gray-700">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-orange-50/70 text-[#1E1E1E]">{children}</thead>,
  th: ({ children }) => <th className="px-4 py-3 font-semibold border-b border-orange-100">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 border-b border-gray-100 align-top">{children}</td>,
};

export default function ContentPageMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
