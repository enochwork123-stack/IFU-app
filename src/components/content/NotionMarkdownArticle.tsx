import React from 'react';
import { Icon } from '../Icon';

export interface ArticleTocItem {
  id: string;
  title: string;
}

type SimpleBlock =
  | { kind: 'subheading'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'paragraph'; text: string };

type MarkdownBlock =
  | SimpleBlock
  | { kind: 'callout'; blocks: SimpleBlock[] };

export interface ParsedSection {
  id: string;
  title: string;
  blocks: MarkdownBlock[];
}

export interface ParsedNotionArticle {
  introBlocks: MarkdownBlock[];
  sections: ParsedSection[];
  toc: ArticleTocItem[];
  estimatedMinutes: number;
}

function stripEmptyFootnoteLinks(value: string): string {
  return value.replace(/\u202f?\[\]\([^)]+\)/g, '');
}

function cleanPlainText(value: string): string {
  return stripEmptyFootnoteLinks(value)
    .replace(/^#+\s*/, '')
    .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isSafeExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url) || url.startsWith('/');
}

/**
 * Safely renders inline Markdown (**bold**, *italic*, [label](url)) into React
 * nodes without dangerouslySetInnerHTML. Strips Notion empty footnote anchors
 * and any stray unmatched bold markers left by Notion exports.
 */
export function renderInlineMarkdown(raw: string): React.ReactNode {
  const input = stripEmptyFootnoteLinks(raw).replace(/\*{3,}/g, '');
  const nodes: React.ReactNode[] = [];
  const tokenPattern =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*\n]+)\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenPattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      const plain = input.slice(lastIndex, match.index).replace(/\*\*/g, '');
      if (plain) nodes.push(plain);
    }

    if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2].replace(/\*\*/g, '');
      const href = match[3].trim();
      if (isSafeExternalUrl(href)) {
        nodes.push(
          <a
            key={`ln-${keyIdx++}`}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-secondary underline decoration-secondary/45 underline-offset-4 transition hover:text-primary break-words"
          >
            {label}
          </a>
        );
      } else {
        nodes.push(label);
      }
    } else if (match[4] !== undefined) {
      nodes.push(
        <strong
          key={`b-${keyIdx++}`}
          className="font-bold text-primary"
        >
          {match[4]}
        </strong>
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <em key={`em-${keyIdx++}`} className="italic">
          {match[5]}
        </em>
      );
    }

    lastIndex = tokenPattern.lastIndex;
  }

  if (lastIndex < input.length) {
    const tail = input.slice(lastIndex).replace(/\*\*/g, '');
    if (tail) nodes.push(tail);
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

function shouldSkipLine(trimmed: string): boolean {
  return (
    !trimmed ||
    trimmed === '---' ||
    trimmed === '💡' ||
    trimmed === '🔗' ||
    trimmed.startsWith('Root Tag:') ||
    trimmed.startsWith('Type:') ||
    (trimmed.startsWith('[Source:') && /\.mp4\)$/i.test(trimmed))
  );
}

function parseSimpleBlocks(lines: string[]): SimpleBlock[] {
  const blocks: SimpleBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const rawLine = lines[index] ?? '';
    const trimmed = rawLine.trim();
    if (shouldSkipLine(trimmed)) {
      index += 1;
      continue;
    }

    const subheading = /^(#{3,4})\s+(.+)$/.exec(trimmed);
    if (subheading && subheading[2] !== undefined) {
      blocks.push({
        kind: 'subheading',
        text: cleanPlainText(subheading[2]),
      });
      index += 1;
      continue;
    }

    if (/^\|/.test(trimmed)) {
      const rows: string[][] = [];
      while (index < lines.length && /^\|/.test((lines[index] ?? '').trim())) {
        const rawRow = (lines[index] ?? '').trim();
        const cells = rawRow
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
        const isSeparator = cells.every((c) => /^:?-{2,}:?$/.test(c));
        if (!isSeparator && cells.some(Boolean)) {
          rows.push(cells);
        }
        index += 1;
      }
      if (rows.length > 0) {
        blocks.push({ kind: 'table', rows });
      }
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^>\s?/.test((lines[index] ?? '').trim())) {
        quoteLines.push((lines[index] ?? '').trim().replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push({ kind: 'quote', text: quoteLines.join(' ') });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+[.)]\s+/.test(trimmed)) {
      const ordered = /^\d+[.)]\s+/.test(trimmed);
      const pattern = ordered ? /^\d+[.)]\s+(.+)$/ : /^[-*]\s+(.+)$/;
      const items: string[] = [];
      while (index < lines.length && pattern.test((lines[index] ?? '').trim())) {
        items.push((lines[index] ?? '').trim().replace(pattern, '$1'));
        index += 1;
      }
      blocks.push({ kind: 'list', ordered, items });
      continue;
    }

    blocks.push({ kind: 'paragraph', text: trimmed });
    index += 1;
  }

  return blocks;
}

function estimateReadingMinutes(text: string): number {
  const cjkChars = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (
    text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9']+/g) ?? []
  ).length;
  return Math.max(2, Math.round(cjkChars / 350 + latinWords / 200));
}

export function parseNotionArticle(markdown: string): ParsedNotionArticle {
  const rawLines = markdown.replace(/\r\n/g, '\n').split('\n');
  const introBlocks: MarkdownBlock[] = [];
  const sections: ParsedSection[] = [];
  const toc: ArticleTocItem[] = [];

  let currentSection: ParsedSection | null = null;
  let pendingLines: string[] = [];
  let hasBodyStarted = false;
  let sectionCounter = 0;

  const flushPending = () => {
    if (pendingLines.length === 0) return;
    const parsed = parseSimpleBlocks(pendingLines);
    pendingLines = [];
    if (parsed.length === 0) return;
    if (currentSection) {
      currentSection.blocks.push(...parsed);
    } else {
      introBlocks.push(...parsed);
    }
  };

  let i = 0;
  while (i < rawLines.length) {
    const line = rawLines[i] ?? '';
    const trimmed = line.trim();

    // Handle top-level <aside>...</aside> blocks (including nested empty asides)
    if (trimmed === '<aside>') {
      let depth = 1;
      const asideLines: string[] = [];
      i += 1;
      while (i < rawLines.length && depth > 0) {
        const innerLine = rawLines[i] ?? '';
        const inner = innerLine.trim();
        if (inner === '<aside>') {
          depth += 1;
        } else if (inner === '</aside>') {
          depth -= 1;
          if (depth === 0) {
            i += 1;
            break;
          }
        } else {
          asideLines.push(innerLine);
        }
        i += 1;
      }

      const asideJoined = asideLines.join('\n');
      const isDuplicatePromptAside =
        !hasBodyStarted && /閱讀以下文章|細看以下短片/.test(asideJoined);

      if (isDuplicatePromptAside) {
        continue;
      }

      const innerBlocks = parseSimpleBlocks(asideLines);
      if (innerBlocks.length > 0) {
        hasBodyStarted = true;
        flushPending();
        const callout: MarkdownBlock = { kind: 'callout', blocks: innerBlocks };
        if (currentSection) {
          currentSection.blocks.push(callout);
        } else {
          introBlocks.push(callout);
        }
      }
      continue;
    }

    // Skip stray closing tags
    if (trimmed === '</aside>') {
      i += 1;
      continue;
    }

    // Strip duplicated leading frontmatter: H1, Root Tag, Type, *改編自...*, ---
    if (!hasBodyStarted) {
      if (
        !trimmed ||
        trimmed === '---' ||
        /^#\s+/.test(trimmed) ||
        trimmed.startsWith('Root Tag:') ||
        trimmed.startsWith('Type:') ||
        /^\*?改編自/.test(trimmed)
      ) {
        i += 1;
        continue;
      }
    }

    // Check for H2 section header (start new cohesive card)
    const h2Match = /^##\s+(.+)$/.exec(trimmed);
    if (h2Match && h2Match[1] !== undefined) {
      hasBodyStarted = true;
      flushPending();
      const title = cleanPlainText(h2Match[1]);
      sectionCounter += 1;
      const id = `article-section-${sectionCounter}`;
      currentSection = { id, title, blocks: [] };
      sections.push(currentSection);
      toc.push({ id, title });
      i += 1;
      continue;
    }

    // Skip stray H1 lines if any appear later
    if (/^#\s+/.test(trimmed)) {
      i += 1;
      continue;
    }

    if (!shouldSkipLine(trimmed)) {
      hasBodyStarted = true;
    }
    pendingLines.push(line);
    i += 1;
  }

  flushPending();

  const textForEstimate = [
    ...introBlocks,
    ...sections.flatMap((s) => [{ kind: 'paragraph' as const, text: s.title }, ...s.blocks]),
  ]
    .map((b) => {
      if (b.kind === 'callout') {
        return b.blocks
          .map((ib) =>
            ib.kind === 'list'
              ? ib.items.join(' ')
              : ib.kind === 'table'
                ? ib.rows.flat().join(' ')
                : ib.text
          )
          .join(' ');
      }
      if (b.kind === 'list') return b.items.join(' ');
      if (b.kind === 'table') return b.rows.flat().join(' ');
      return b.text;
    })
    .join(' ');

  return {
    introBlocks,
    sections,
    toc,
    estimatedMinutes: estimateReadingMinutes(textForEstimate),
  };
}

function renderSimpleBlock(
  block: SimpleBlock,
  key: string,
  fontSizeClass: string,
  insideCallout = false
): React.ReactNode {
  if (block.kind === 'subheading') {
    return (
      <h3
        key={key}
        className="mt-6 mb-2 border-b border-outline-variant/25 pb-1.5 font-headline text-[1.2rem] font-bold leading-snug text-primary break-words first:mt-0"
      >
        {block.text}
      </h3>
    );
  }

  if (block.kind === 'quote') {
    return (
      <blockquote
        key={key}
        className="rounded-[1.25rem] border-l-4 border-l-secondary bg-secondary-fixed/28 px-5 py-4 font-headline text-[1.05em] leading-8 text-primary break-words"
      >
        {renderInlineMarkdown(block.text)}
      </blockquote>
    );
  }

  if (block.kind === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        key={key}
        className={`ml-5 space-y-2.5 ${fontSizeClass} ${
          insideCallout ? 'text-primary/90' : 'text-on-surface-variant'
        } break-words`}
      >
        {block.items.map((item, idx) => (
          <li
            key={`${key}-${idx}`}
            className={block.ordered ? 'list-decimal pl-1' : 'list-disc pl-1'}
          >
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ListTag>
    );
  }

  if (block.kind === 'table') {
    return (
      <div
        key={key}
        className="overflow-x-auto rounded-2xl border border-outline-variant/40 bg-surface-container-low/40"
      >
        <table className="w-full min-w-[20rem] border-collapse text-left">
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr
                key={`${key}-r-${rowIndex}`}
                className={
                  rowIndex % 2 === 0
                    ? 'bg-surface-container-lowest'
                    : 'bg-surface-container-low/70'
                }
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${key}-c-${rowIndex}-${cellIndex}`}
                    className="border-t border-outline-variant/35 px-4 py-3 text-sm leading-7 text-on-surface-variant first:font-semibold first:text-primary break-words"
                  >
                    {renderInlineMarkdown(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <p
      key={key}
      className={`${fontSizeClass} ${
        insideCallout ? 'text-primary/95' : 'text-on-surface-variant'
      } break-words`}
    >
      {renderInlineMarkdown(block.text)}
    </p>
  );
}

function renderMarkdownBlock(
  block: MarkdownBlock,
  key: string,
  fontSizeClass: string
): React.ReactNode {
  if (block.kind === 'callout') {
    return (
      <aside
        key={key}
        className="rounded-[1.45rem] border border-secondary/20 border-l-4 border-l-secondary bg-secondary-fixed/25 p-5 shadow-xs"
      >
        <div className="mb-2.5 flex items-center gap-2 text-secondary">
          <Icon name="lightbulb" className="text-[18px]" />
          <span className="font-body text-[11px] font-extrabold tracking-[0.16em]">
            重點與經文
          </span>
        </div>
        <div className="space-y-3">
          {block.blocks.map((inner, idx) =>
            renderSimpleBlock(inner, `${key}-in-${idx}`, fontSizeClass, true)
          )}
        </div>
      </aside>
    );
  }

  return renderSimpleBlock(block, key, fontSizeClass, false);
}

export interface NotionMarkdownArticleProps {
  markdown: string;
  fontSizeClass?: string;
}

export const NotionMarkdownArticle: React.FC<NotionMarkdownArticleProps> = ({
  markdown,
  fontSizeClass = 'text-[1.04rem] leading-8',
}) => {
  const { introBlocks, sections } = React.useMemo(
    () => parseNotionArticle(markdown),
    [markdown]
  );

  return (
    <div className="grid w-full max-w-full gap-6 overflow-x-hidden">
      {introBlocks.length > 0 && (
        <div className="space-y-4">
          {introBlocks.map((block, idx) =>
            renderMarkdownBlock(block, `intro-${idx}`, fontSizeClass)
          )}
        </div>
      )}

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-36 rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 sm:p-7 shadow-[0_14px_36px_rgba(40,53,28,0.06)]"
        >
          <h2 className="font-headline text-[1.45rem] sm:text-[1.6rem] font-bold leading-tight text-primary break-words">
            {section.title}
          </h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, idx) =>
              renderMarkdownBlock(
                block,
                `${section.id}-b-${idx}`,
                fontSizeClass
              )
            )}
          </div>
        </section>
      ))}
    </div>
  );
};
