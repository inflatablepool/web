// HTML rendering helpers for the public news worker. Posts are plain markdown
// (headings, paragraphs, bold/italic, links, images, lists, blockquote, hr,
// code) — enough to render the existing 21 posts without a heavy MDX pipeline.

import { NEWS_UI, LANGS } from './news-ui';
export { NEWS_UI, LANGS };

export function escapeHtml(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function escapeAttr(s: string): string {
  return escapeHtml(s).replace(/'/g, '&#39;');
}

function inline(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, '<a href="$2">$1</a>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '');
}

export interface MarkdownResult {
  html: string;
  safeLinks: { href: string; text: string }[];
}

// NOTE: links are intentionally returned for the llms/`markdown`-flavored
// endpoints; `renderMarkdown` itself just produces HTML.
export function renderMarkdown(md: string): MarkdownResult {
  const safeLinks: { href: string; text: string }[] = [];
  const lines = String(md ?? '').split(/\r?\n/);
  const out: string[] = [];
  let para: string[] = [];
  let list: string[] = [];
  let listTag = 'ul';
  let code: string[] | null = null;

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${inline(para.join(' '))}</p>`);
      para = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      out.push(`<${listTag}>${list.map((li) => `<li>${li}</li>`).join('')}</${listTag}>`);
      list = [];
    }
  };

  for (const raw of lines) {
    if (code !== null) {
      if (raw.trim().startsWith('```')) {
        out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = null;
      } else code.push(raw);
      continue;
    }
    const line = raw.trim();

    if (line.startsWith('```')) {
      flushPara();
      flushList();
      code = [];
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      flushPara();
      flushList();
      const level = line.match(/^#+/)![0].length;
      out.push(`<h${level}>${inline(line.replace(/^#+\s*/, ''))}</h${level}>`);
      continue;
    }
    if (/^(>+\s?)/.test(line)) {
      flushPara();
      flushList();
      out.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`);
      continue;
    }
    if (line === '---' || line === '***' || line === '___') {
      flushPara();
      flushList();
      out.push('<hr />');
      continue;
    }
    if (/^[-*+]\s+/.test(line)) {
      flushPara();
      if (listTag !== 'ul') {
        flushList();
        listTag = 'ul';
      }
      list.push(inline(line.replace(/^[-*+]\s+/, '')));
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      flushPara();
      if (listTag !== 'ol') {
        flushList();
        listTag = 'ol';
      }
      list.push(inline(line.replace(/^\d+\.\s+/, '')));
      continue;
    }
    if (line === '') {
      flushPara();
      flushList();
      continue;
    }
    para.push(raw.trim());
  }
  flushPara();
  flushList();
  if (code !== null) out.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);

  return { html: out.join('\n'), safeLinks };
}

export function sanitizeUrl(u: string): string {
  const s = String(u ?? '').trim();
  if (/^(https?:|mailto:|tel:)/.test(s) || s.startsWith('/')) return s;
  return '';
}

export function toSlug(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const categorySlug = toSlug;
export const tagSlug = toSlug;

export function readingTime(body: string): number {
  const words = (body || '').trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return 1;
  return Math.max(1, Math.round(words / 200));
}

export function excerptFromBody(body: string, len = 200): string {
  const text = (body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*`_>[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > len ? text.slice(0, len).trimEnd() + '…' : text;
}

export function formatDate(d: Date, lang = 'en'): string {
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : lang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}

export function isoDate(d: Date): string {
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}
