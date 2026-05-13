import { extractDocumentTitle, getExportBaseName, sanitizeFileBaseName } from './export';

describe('export filename helpers', () => {
  it('extracts a first-level heading as the document title', () => {
    expect(extractDocumentTitle('intro\n# Project Plan\ncontent')).toBe('Project Plan');
  });

  it('sanitizes unsafe filename characters', () => {
    expect(sanitizeFileBaseName('A/B:* Plan')).toBe('A-B-Plan');
  });

  it('falls back when no title exists', () => {
    expect(getExportBaseName('plain content')).toBe('markdown-document');
  });
});
