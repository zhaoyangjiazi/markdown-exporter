import MarkdownIt from 'markdown-it';
import DOMPurify from 'dompurify';

const parser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
})
  .enable('table')
  .enable('strikethrough');

export function parseMarkdown(markdown: string): string {
  return parser.render(markdown);
}

export function sanitizeHTML(html: string): string {
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
  });
}

export function renderSafeMarkdown(markdown: string): string {
  return sanitizeHTML(parseMarkdown(markdown));
}
