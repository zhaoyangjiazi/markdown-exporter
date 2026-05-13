const allowedExtensions = ['.md', '.markdown', '.txt'];

export function isAcceptedMarkdownFile(fileName: string): boolean {
  const normalizedName = fileName.toLowerCase();
  return allowedExtensions.some((extension) => normalizedName.endsWith(extension));
}

export function readTextFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('文件读取失败，请重新选择文件。'));
    reader.readAsText(file, 'utf-8');
  });
}
