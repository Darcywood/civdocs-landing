import fs from 'fs/promises';
import path from 'path';

const BLOG_DIR = path.join(process.cwd(), 'public', 'blogsciv');
const META_DESCRIPTION_MAX = 159;

export type BlogFaq = {
  question: string;
  answer: string;
};

export async function getAllSlugs(): Promise<string[]> {
  const files = await fs.readdir(BLOG_DIR);
  return files
    .filter((f) => /^article-\d+-(.+)\.md$/.test(f))
    .sort((a, b) => {
      const na = parseInt(a.match(/^article-(\d+)/)?.[1] ?? '0', 10);
      const nb = parseInt(b.match(/^article-(\d+)/)?.[1] ?? '0', 10);
      return na - nb;
    })
    .map((f) => {
      const m = f.match(/^article-\d+-(.+)\.md$/);
      return m ? m[1] : '';
    })
    .filter(Boolean);
}

export function extractTitleFromMarkdown(md: string): string {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : 'Article';
}

function firstBodyParagraph(md: string): string | null {
  const withoutTitle = md.replace(/^#\s+.+\n+/, '').trim();
  const firstPara = withoutTitle.split(/\n\n+/).find((p) => {
    const t = p.trim();
    return t && !t.startsWith('#') && !t.startsWith('---');
  });
  return firstPara ?? null;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function truncateAtWordBoundary(text: string, max: number): string {
  if (text.length <= max) return text;
  const sliced = text.slice(0, max);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:]+$/, '').trim();
  return cut;
}

/** Meta description from the opening paragraph, kept under 160 characters on sentence or word boundaries. */
export function extractDescriptionFromMarkdown(md: string): string {
  const firstPara = firstBodyParagraph(md);
  if (!firstPara) return 'Guides for civil contractors and plant hire in Australia.';
  const plain = firstPara.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  if (plain.length <= META_DESCRIPTION_MAX) return plain;

  const sentences = splitSentences(plain);
  let packed = '';
  for (const sentence of sentences) {
    const next = packed ? `${packed} ${sentence}` : sentence;
    if (next.length <= META_DESCRIPTION_MAX) packed = next;
    else break;
  }
  if (packed) return packed;
  return truncateAtWordBoundary(plain, META_DESCRIPTION_MAX);
}

function markdownToPlainText(md: string): string {
  return md
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^---+$/gm, '')
    .replace(/\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function faqSectionFromMarkdown(md: string): string | null {
  const heading = md.match(/^##\s+frequently asked questions\s*$/im);
  if (!heading || heading.index === undefined) return null;
  const after = md.slice(heading.index + heading[0].length);
  const end = after.search(/^(?:##\s+|---+\s*$)/m);
  const section = (end === -1 ? after : after.slice(0, end)).trim();
  return section || null;
}

function stripTrailingCloser(body: string): string {
  const paras = body
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paras.length < 2) return body.trim();
  const lastPlain = markdownToPlainText(paras[paras.length - 1]);
  if (/^(See |For more |If you )/i.test(lastPlain)) {
    return paras.slice(0, -1).join('\n\n');
  }
  return body.trim();
}

function faqsFromHashQuestions(section: string): BlogFaq[] {
  const parts = section.split(/^###\s+/m).slice(1);
  const faqs: BlogFaq[] = [];
  for (let i = 0; i < parts.length; i++) {
    const lines = parts[i].replace(/^\n+/, '').split('\n');
    const question = markdownToPlainText(lines[0] ?? '');
    let body = lines.slice(1).join('\n').trim();
    if (i === parts.length - 1) body = stripTrailingCloser(body);
    const answer = markdownToPlainText(body);
    if (question && answer) faqs.push({ question, answer });
  }
  return faqs;
}

function faqsFromBoldQuestions(section: string): BlogFaq[] {
  const faqs: BlogFaq[] = [];
  const blocks = section.split(/\n(?=\*\*[^*].*\*\*\s*$)/m);
  for (const block of blocks) {
    const match = block.trim().match(/^\*\*(.+?)\*\*\s*\n+([\s\S]+)$/);
    if (!match) continue;
    const question = markdownToPlainText(match[1]);
    const answer = markdownToPlainText(match[2]);
    if (question && answer) faqs.push({ question, answer });
  }
  return faqs;
}

/** Parse `## Frequently asked questions` with `###` questions, or existing `**Question**` lines. */
export function extractFaqsFromMarkdown(md: string): BlogFaq[] {
  const section = faqSectionFromMarkdown(md);
  if (!section) return [];
  if (/^###\s+/m.test(section)) return faqsFromHashQuestions(section);
  return faqsFromBoldQuestions(section);
}

/** Body without first H1 for rendering (title shown separately) */
export function stripMarkdownTitle(md: string): string {
  return md.replace(/^#\s+.+\n+/, '').trim();
}

export async function getPostBySlug(slug: string): Promise<{
  content: string;
  title: string;
  description: string;
  faqs: BlogFaq[];
} | null> {
  const files = await fs.readdir(BLOG_DIR);
  const file = files.find((f) => f.endsWith(`-${slug}.md`));
  if (!file) return null;
  const content = await fs.readFile(path.join(BLOG_DIR, file), 'utf-8');
  const title = extractTitleFromMarkdown(content);
  const description = extractDescriptionFromMarkdown(content);
  const faqs = extractFaqsFromMarkdown(content);
  return { content, title, description, faqs };
}

export async function getAllPosts() {
  const files = await fs.readdir(BLOG_DIR);
  const mdFiles = files
    .filter((f) => /^article-\d+-(.+)\.md$/.test(f))
    .sort((a, b) => {
      const na = parseInt(a.match(/^article-(\d+)/)?.[1] ?? '0', 10);
      const nb = parseInt(b.match(/^article-(\d+)/)?.[1] ?? '0', 10);
      return na - nb;
    });

  const posts = await Promise.all(
    mdFiles.map(async (file) => {
      const m = file.match(/^article-\d+-(.+)\.md$/);
      const slug = m?.[1];
      if (!slug) return null;
      const content = await fs.readFile(path.join(BLOG_DIR, file), 'utf-8');
      return {
        slug,
        title: extractTitleFromMarkdown(content),
        description: extractDescriptionFromMarkdown(content),
      };
    })
  );

  return posts.filter((p): p is { slug: string; title: string; description: string } => p !== null);
}
