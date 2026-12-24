export type LegalDisclaimerKind = 'whs' | 'payroll' | 'ai' | 'freeTool';

const COPY: Record<LegalDisclaimerKind, { title: string; body: string }> = {
  whs: {
    title: 'Safety and compliance notice',
    body: 'CivDocs provides general administrative and record-keeping tools only. It does not provide WHS, legal, or compliance advice. You must independently verify all safety documents, pre-starts, SWMS, risk assessments, and site obligations before relying on them.',
  },
  payroll: {
    title: 'Payroll and timekeeping notice',
    body: 'CivDocs provides administrative timekeeping and payroll export tools only. It does not provide Fair Work, award interpretation, tax, or accounting advice. Employers must verify rates, awards, allowances, overtime, and payroll outputs before using them.',
  },
  ai: {
    title: 'AI output notice',
    body: 'CivDocs AI features, including Crank.ai, invoice and docket matching, SWMS and risk assessment drafting, and automated document processing, produce suggestions only. Review and verify every AI output before you rely on it. CivDocs does not provide legal, WHS, payroll, tax, or accounting advice.',
  },
  freeTool: {
    title: 'Free tool notice',
    body: 'This free tool is a general utility only. It is not surveying, engineering, WHS, legal, financial, or professional advice. Check every output before you use it on a job, tender, or safety document.',
  },
};

export default function LegalDisclaimer({
  kind,
  dataNote,
  className = '',
}: {
  kind: LegalDisclaimerKind;
  dataNote?: string;
  className?: string;
}) {
  const copy = COPY[kind];

  return (
    <aside
      className={`rounded-2xl border border-amber-200 bg-amber-50/80 px-5 py-4 text-sm text-gray-700 ${className}`.trim()}
      role="note"
    >
      <p className="font-semibold text-[#1E1E1E]">{copy.title}</p>
      <p className="mt-1.5 leading-relaxed">{copy.body}</p>
      {dataNote ? <p className="mt-2 leading-relaxed text-gray-600">{dataNote}</p> : null}
    </aside>
  );
}
