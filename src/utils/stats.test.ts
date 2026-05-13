import { getDocumentStats } from './stats';

describe('getDocumentStats', () => {
  it('counts latin words and CJK characters', () => {
    const stats = getDocumentStats('Hello world\n中文');

    expect(stats.words).toBe(4);
    expect(stats.characters).toBe(12);
    expect(stats.readingMinutes).toBe(1);
  });
});
