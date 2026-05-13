import type { DocumentTemplate } from '../types';
import html2pdf from 'html2pdf.js';

const defaultBaseName = 'markdown-document';

export function extractDocumentTitle(markdown: string): string {
  const heading = markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.startsWith('# '));

  return heading ? heading.replace(/^#\s+/, '').trim() : '';
}

export function sanitizeFileBaseName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return cleaned || defaultBaseName;
}

export function getExportBaseName(markdown: string): string {
  return sanitizeFileBaseName(extractDocumentTitle(markdown));
}

export function buildStandaloneHTML(options: {
  title: string;
  html: string;
  template: DocumentTemplate;
}): string {
  const { title, html, template } = options;

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHTML(title)}</title>
    <style>
${template.css}
    </style>
  </head>
  <body>
    <main>
${html}
    </main>
  </body>
</html>`;
}

export function downloadTextFile(content: string, fileName: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadHTML(markdown: string, html: string, template: DocumentTemplate): string {
  const baseName = getExportBaseName(markdown);
  const title = extractDocumentTitle(markdown) || 'Markdown Document';
  const documentHTML = buildStandaloneHTML({ title, html, template });

  downloadTextFile(documentHTML, `${baseName}.html`, 'text/html;charset=utf-8');
  return `${baseName}.html`;
}

export function downloadMarkdown(markdown: string): string {
  const baseName = getExportBaseName(markdown);
  downloadTextFile(markdown, `${baseName}.md`, 'text/markdown;charset=utf-8');
  return `${baseName}.md`;
}

export async function exportPDF(markdown: string, previewElement: HTMLElement): Promise<string> {
  const baseName = getExportBaseName(markdown);
  const fileName = `${baseName}.pdf`;

  await html2pdf()
    .set({
      margin: [10, 10, 10, 10],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css', 'legacy'] },
    })
    .from(previewElement)
    .save();

  return fileName;
}

function escapeHTML(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
