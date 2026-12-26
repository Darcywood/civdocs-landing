export default function CaseStudyJsonLd({ data }: { data: Record<string, unknown> }) {
  const jsonLd = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
