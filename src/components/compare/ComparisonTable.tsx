import type { ComparisonRow } from '@/data/comparisons/types';

interface ComparisonTableProps {
  rows: ComparisonRow[];
  competitorName: string;
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-[#1E1E1E]">
          {bold[1]}
        </strong>
      );
    }
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <a key={i} href={match[2]} className="text-[#FF8C32] hover:underline">
        {match[1]}
      </a>
    );
  });
}

function CellContent({ value, note }: { value: string; note?: string }) {
  const isVerify = value.startsWith('{{VERIFY');

  const displayValue = isVerify ? (
    <span className="text-amber-600 font-medium text-xs bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5 inline-block">
      {value}
    </span>
  ) : value === '✓' ? (
    <span className="text-green-600 font-bold text-lg leading-none">✓</span>
  ) : value === '✗' ? (
    <span className="text-red-400 font-bold text-lg leading-none">✗</span>
  ) : (
    <span className="font-medium text-gray-800">{renderInline(value)}</span>
  );

  return (
    <div className="space-y-1">
      {displayValue}
      {note && !note.startsWith('{{VERIFY') && (
        <p className="text-xs text-gray-500 leading-relaxed">{note}</p>
      )}
      {note && note.startsWith('{{VERIFY') && (
        <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5 leading-relaxed">
          {note}
        </p>
      )}
    </div>
  );
}

export default function ComparisonTable({ rows, competitorName }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto -mx-1 px-1">
      <table className="w-full border-collapse text-sm min-w-[640px]">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th
              scope="col"
              className="text-left py-3 pr-4 font-semibold text-gray-600 text-xs uppercase tracking-wide w-[40%]"
            >
              Feature
            </th>
            <th
              scope="col"
              className="text-left py-3 px-4 font-semibold text-[#FF8C32] text-xs uppercase tracking-wide w-[30%]"
            >
              CivDocs
            </th>
            <th
              scope="col"
              className="text-left py-3 pl-4 font-semibold text-gray-500 text-xs uppercase tracking-wide w-[30%]"
            >
              {competitorName}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50/70 transition-colors">
              <td className="py-3 pr-4 font-medium text-gray-800 align-top">{row.dimension}</td>
              <td className="py-3 px-4 align-top">
                <CellContent value={row.civdocs.value} note={row.civdocs.note} />
              </td>
              <td className="py-3 pl-4 align-top">
                <CellContent value={row.competitor.value} note={row.competitor.note} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
