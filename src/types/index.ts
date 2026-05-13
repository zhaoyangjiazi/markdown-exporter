export type MarkdownContent = {
  raw: string;
  html: string;
};

export type DocumentTemplate = {
  id: string;
  name: string;
  description: string;
  className: string;
  css: string;
};

export type DocumentDraft = {
  id: string;
  title: string;
  content: string;
  templateId: string;
  updatedAt: string;
};
