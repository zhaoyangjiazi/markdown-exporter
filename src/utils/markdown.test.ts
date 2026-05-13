import { renderSafeMarkdown } from './markdown';

describe('renderSafeMarkdown', () => {
  it('renders common markdown structures', () => {
    const html = renderSafeMarkdown('# Title\n\n| A | B |\n| - | - |\n| 1 | 2 |');

    expect(html).toContain('<h1>Title</h1>');
    expect(html).toContain('<table>');
  });

  it('removes dangerous script content and handlers', () => {
    const html = renderSafeMarkdown('<script>alert(1)</script><img src="x" onerror="alert(1)">');

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('onerror');
  });
});
