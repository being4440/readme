import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface ReadmePreviewProps {
  markdown: string;
  githubTheme: 'light' | 'dark';
  viewport: 'desktop' | 'mobile';
}

function renderInline(text: string, githubTheme: 'light' | 'dark'): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|<a href="([^"]+)">([^<]+)<\/a>|<code>([^<]+)<\/code>|&nbsp;|&amp;)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      nodes.push(
        <a
          key={key++}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className={
            githubTheme === 'dark'
              ? 'text-[#7db8ff] hover:underline underline-offset-2'
              : 'text-[#0969da] hover:underline underline-offset-2'
          }
        >
          {match[2]}
        </a>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <code
          key={key++}
          className={
            githubTheme === 'dark'
              ? 'rounded px-1.5 py-0.5 text-[0.84em] font-mono bg-[#6e7681]/30 text-[#e6edf3]'
              : 'rounded px-1.5 py-0.5 text-[0.84em] font-mono bg-[#afb8c1]/25 text-[#1f2328]'
          }
        >
          {match[4]}
        </code>
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-semibold">
          {renderInline(match[5], githubTheme)}
        </strong>
      );
    } else if (match[6] !== undefined) {
      nodes.push(
        <em key={key++} className="italic">
          {renderInline(match[6], githubTheme)}
        </em>
      );
    } else if (match[7] && match[8]) {
      nodes.push(
        <a
          key={key++}
          href={match[7]}
          target="_blank"
          rel="noopener noreferrer"
          className={
            githubTheme === 'dark'
              ? 'text-[#7db8ff] hover:underline underline-offset-2'
              : 'text-[#0969da] hover:underline underline-offset-2'
          }
        >
          {match[8]}
        </a>
      );
    } else if (match[9] !== undefined) {
      nodes.push(
        <code
          key={key++}
          className={
            githubTheme === 'dark'
              ? 'rounded px-1.5 py-0.5 text-[0.84em] font-mono bg-[#6e7681]/30 text-[#e6edf3]'
              : 'rounded px-1.5 py-0.5 text-[0.84em] font-mono bg-[#afb8c1]/25 text-[#1f2328]'
          }
        >
          {match[9]}
        </code>
      );
    } else if (match[0] === '&nbsp;') {
      nodes.push('\u00A0');
    } else if (match[0] === '&amp;') {
      nodes.push('&');
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function PreviewImage({
  src,
  alt,
  githubTheme,
  maxWidth,
}: {
  src: string;
  alt: string;
  githubTheme: 'light' | 'dark';
  maxWidth?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`rounded-lg border px-4 py-6 text-center text-xs ${
          githubTheme === 'dark'
            ? 'border-[#30363d] bg-[#161b22] text-[#8b949e]'
            : 'border-[#d0d7de] bg-[#f6f8fa] text-[#57606a]'
        }`}
      >
        Preview image unavailable in this environment ({alt || src}).
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="block w-full h-auto rounded-md"
      style={maxWidth ? { maxWidth } : undefined}
    />
  );
}

function DetailsBlock({
  summary,
  bodyHtml,
  githubTheme,
}: {
  summary: string;
  bodyHtml: string;
  githubTheme: 'light' | 'dark';
}) {
  const [open, setOpen] = useState(false);
  const items: React.ReactNode[] = [];
  const regex = /<p><strong>([^<]+)<\/strong><\/p>|<img src="([^"]+)" alt="([^"]*)"(?: width="(\d+)")? \/>/g;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = regex.exec(bodyHtml)) !== null) {
    if (match[1]) {
      items.push(
        <p key={k++} className="mt-3 mb-2 text-xs font-semibold">
          {renderInline(match[1], githubTheme)}
        </p>
      );
    } else if (match[2]) {
      items.push(
        <div key={k++} className="mb-3">
          <PreviewImage
            src={match[2]}
            alt={match[3]}
            githubTheme={githubTheme}
            maxWidth={match[4] ? `${match[4]}px` : undefined}
          />
        </div>
      );
    }
  }

  return (
    <div
      className={`my-3 rounded-lg border ${
        githubTheme === 'dark'
          ? 'border-[#30363d] bg-[#161b22]/70'
          : 'border-[#d0d7de] bg-[#f6f8fa]/80'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center gap-2 px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
          githubTheme === 'dark'
            ? 'text-[#e6edf3] hover:bg-[#21262d]'
            : 'text-[#1f2328] hover:bg-[#eaeef2]'
        }`}
      >
        {open ? (
          <ChevronDown className="w-4 h-4 shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 shrink-0" />
        )}
        <span>{summary}</span>
      </button>
      {open && <div className="px-4 pb-4">{items}</div>}
    </div>
  );
}

export function ReadmePreview({ markdown, githubTheme, viewport }: ReadmePreviewProps) {
  const isDark = githubTheme === 'dark';
  const blocks: React.ReactNode[] = [];
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line || line === '<br />') {
      i++;
      continue;
    }

    // <picture> block (supports width="100%" or fixed icon height="48")
    if (line.startsWith('<picture>')) {
      let chunk = '';
      while (i < lines.length && !lines[i].includes('</picture>')) {
        chunk += lines[i] + '\n';
        i++;
      }
      chunk += lines[i] || '';
      i++;

      const darkMatch = chunk.match(/prefers-color-scheme:\s*dark\)"\s*srcset="([^"]+)"/);
      const lightMatch = chunk.match(/prefers-color-scheme:\s*light\)"\s*srcset="([^"]+)"/);
      const imgMatch = chunk.match(/alt="([^"]*)"\s*src="([^"]+)"/);
      const heightMatch = chunk.match(/height="(\d+)"/);
      const rawSrc = (isDark ? darkMatch?.[1] : lightMatch?.[1]) || imgMatch?.[2] || '';
      const resolvedSrc = rawSrc.replace(/^\.\//, '/');
      const alt = imgMatch?.[1] || '';

      blocks.push(
        <div key={k++} className={heightMatch ? 'my-2.5 flex items-center flex-wrap gap-2' : 'my-3'}>
          {heightMatch ? (
            <img
              src={resolvedSrc}
              alt={alt}
              referrerPolicy="no-referrer"
              className="block max-w-full w-auto"
              style={{ height: `${heightMatch[1]}px` }}
            />
          ) : (
            <PreviewImage src={resolvedSrc} alt={alt} githubTheme={githubTheme} />
          )}
        </div>
      );
      continue;
    }

    // Inline icon row <p align="left">...</p> containing multiple <picture> blocks
    if (line.startsWith('<p align="left">')) {
      let chunk = '';
      while (i < lines.length && !lines[i].includes('</p>')) {
        chunk += lines[i] + '\n';
        i++;
      }
      chunk += lines[i] || '';
      i++;
      const picRegex = /<picture>([\s\S]*?)<\/picture>/g;
      const icons: React.ReactNode[] = [];
      let pm: RegExpExecArray | null;
      let pk = 0;
      while ((pm = picRegex.exec(chunk)) !== null) {
        const inner = pm[1];
        const darkMatch = inner.match(/prefers-color-scheme:\s*dark\)"\s*srcset="([^"]+)"/);
        const lightMatch = inner.match(/prefers-color-scheme:\s*light\)"\s*srcset="([^"]+)"/);
        const imgMatch = inner.match(/alt="([^"]*)"\s*src="([^"]+)"/);
        const heightMatch = inner.match(/height="(\d+)"/);
        const rawSrc = (isDark ? darkMatch?.[1] : lightMatch?.[1]) || imgMatch?.[2] || '';
        const resolvedSrc = rawSrc.replace(/^\.\//, '/');
        icons.push(
          <img
            key={pk++}
            src={resolvedSrc}
            alt={imgMatch?.[1] || ''}
            referrerPolicy="no-referrer"
            className="block max-w-full w-auto"
            style={{ height: `${heightMatch?.[1] || '44'}px` }}
          />
        );
      }
      blocks.push(
        <div key={k++} className="my-2.5 flex items-center flex-wrap gap-3">
          {icons}
        </div>
      );
      continue;
    }

    // Centered links bar <p align="center">...</p>
    if (line.startsWith('<p align="center">')) {
      let chunk = '';
      while (i < lines.length && !lines[i].includes('</p>')) {
        chunk += lines[i] + ' ';
        i++;
      }
      chunk += lines[i] || '';
      i++;
      const inner = chunk.replace(/<\/?p[^>]*>/g, '').trim();
      blocks.push(
        <p key={k++} className="my-3 text-center text-sm flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
          {renderInline(inner, githubTheme)}
        </p>
      );
      continue;
    }

    // <details> block
    if (line.startsWith('<details>')) {
      let chunk = '';
      while (i < lines.length && !lines[i].includes('</details>')) {
        chunk += lines[i] + '\n';
        i++;
      }
      chunk += lines[i] || '';
      i++;
      const sumMatch = chunk.match(/<summary>([^<]+)<\/summary>/);
      blocks.push(
        <DetailsBlock
          key={k++}
          summary={(sumMatch?.[1] || 'View preview').replace(/&amp;/g, '&')}
          bodyHtml={chunk}
          githubTheme={githubTheme}
        />
      );
      continue;
    }

    // Horizontal rule
    if (line === '---') {
      blocks.push(
        <hr
          key={k++}
          className={`my-5 border-0 border-t ${
            isDark ? 'border-[#30363d]' : 'border-[#d0d7de]'
          }`}
        />
      );
      i++;
      continue;
    }

    // Headings
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={k++}
          className={`mt-6 mb-3 pb-2 text-xl font-semibold border-b ${
            isDark
              ? 'text-[#e6edf3] border-[#30363d]'
              : 'text-[#1f2328] border-[#d8dee4]'
          }`}
        >
          {renderInline(line.slice(3), githubTheme)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={k++}
          className={`mt-5 mb-2 text-[1.06rem] font-semibold ${
            isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'
          }`}
        >
          {renderInline(line.slice(4), githubTheme)}
        </h3>
      );
      i++;
      continue;
    }

    if (line.startsWith('#### ')) {
      blocks.push(
        <h4
          key={k++}
          className={`mt-5 mb-1.5 text-sm font-semibold tracking-tight border-b pb-1 ${
            isDark
              ? 'text-[#fff0e7] border-[#ff9678]/35'
              : 'text-[#302b29] border-[#f27a5b]/45'
          }`}
        >
          {renderInline(line.slice(5), githubTheme)}
        </h4>
      );
      i++;
      continue;
    }

    // Unordered list
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.startsWith('- ')) {
          items.push(cur.slice(2));
          i++;
        } else if (cur.startsWith('[') || (items.length > 0 && lines[i].startsWith('  ') && cur)) {
          items[items.length - 1] += '\n' + cur;
          i++;
        } else {
          break;
        }
      }
      blocks.push(
        <ul key={k++} className="my-2.5 pl-5 list-disc space-y-1.5 text-sm leading-relaxed">
          {items.map((item, idx) => {
            const subLines = item.split('\n');
            return (
              <li key={idx}>
                {subLines.map((sl, si) => (
                  <span key={si} className={si > 0 ? 'block mt-1' : ''}>
                    {renderInline(sl, githubTheme)}
                  </span>
                ))}
              </li>
            );
          })}
        </ul>
      );
      continue;
    }

    // Paragraph (handles markdown two-trailing-space line breaks)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const raw = lines[i];
      const trimmed = raw.trim();
      if (
        !trimmed ||
        trimmed === '---' ||
        trimmed === '<br />' ||
        trimmed.startsWith('<picture>') ||
        trimmed.startsWith('<p ') ||
        trimmed.startsWith('<details>') ||
        trimmed.startsWith('## ') ||
        trimmed.startsWith('### ') ||
        trimmed.startsWith('#### ') ||
        trimmed.startsWith('- ')
      ) {
        break;
      }
      paraLines.push(trimmed);
      i++;
    }

    blocks.push(
      <p key={k++} className="my-2.5 text-sm leading-relaxed">
        {paraLines.map((pl, pi) => (
          <span key={pi} className={pi > 0 ? 'block mt-1' : ''}>
            {renderInline(pl, githubTheme)}
          </span>
        ))}
      </p>
    );
  }

  return (
    <div className="flex justify-center">
      <div
        className={`w-full transition-all duration-200 rounded-xl border ${
          viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-[912px]'
        } ${
          isDark
            ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
            : 'bg-white border-[#d0d7de] text-[#1f2328]'
        }`}
      >
        {/* Minimal GitHub README file header strip */}
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-b text-xs font-mono ${
            isDark
              ? 'border-[#30363d] text-[#8b949e]'
              : 'border-[#d0d7de] text-[#57606a]'
          }`}
        >
          <span>being4440 / README.md</span>
          <span>{viewport === 'mobile' ? '390 px mobile' : 'Desktop view'}</span>
        </div>

        <article className={viewport === 'mobile' ? 'px-4 py-5' : 'px-8 py-7'}>
          {blocks}
        </article>
      </div>
    </div>
  );
}
