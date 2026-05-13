export type DocumentStats = {
  characters: number;
  words: number;
  readingMinutes: number;
};

export function getDocumentStats(markdown: string): DocumentStats {
  const characters = markdown.replace(/\s/g, '').length;
  const words = countWords(markdown);
  const readingMinutes = Math.max(1, Math.ceil(words / 220));

  return {
    characters,
    words,
    readingMinutes,
  };
}

function countWords(value: string): number {
  const englishWords = value.match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g) ?? [];
  const cjkCharacters = value.match(/[\u3400-\u9fff]/g) ?? [];

  return englishWords.length + cjkCharacters.length;
}
