import type { DocumentDraft } from '../types';
import { extractDocumentTitle } from './export';

export const historyStorageKey = 'markdown-exporter:recent-drafts';
export const currentDraftStorageKey = 'markdown-exporter:current-draft';
const maxHistoryItems = 5;

type CurrentDraft = {
  content: string;
  templateId: string;
};

export function createDraft(content: string, templateId: string): DocumentDraft {
  const title = extractDocumentTitle(content) || '未命名文档';
  const updatedAt = new Date().toISOString();

  return {
    id: `${title}-${updatedAt}`,
    title,
    content,
    templateId,
    updatedAt,
  };
}

export function loadHistory(): DocumentDraft[] {
  try {
    const raw = localStorage.getItem(historyStorageKey);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as DocumentDraft[];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isDocumentDraft).slice(0, maxHistoryItems);
  } catch {
    return [];
  }
}

export function saveHistory(items: DocumentDraft[]): void {
  localStorage.setItem(historyStorageKey, JSON.stringify(items.slice(0, maxHistoryItems)));
}

export function upsertHistoryItem(items: DocumentDraft[], draft: DocumentDraft): DocumentDraft[] {
  const withoutSameContent = items.filter(
    (item) => item.content !== draft.content || item.templateId !== draft.templateId,
  );

  return [draft, ...withoutSameContent].slice(0, maxHistoryItems);
}

export function loadCurrentDraft(): CurrentDraft | null {
  try {
    const raw = localStorage.getItem(currentDraftStorageKey);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as CurrentDraft;
    if (typeof parsed.content !== 'string' || typeof parsed.templateId !== 'string') {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveCurrentDraft(content: string, templateId: string): void {
  localStorage.setItem(currentDraftStorageKey, JSON.stringify({ content, templateId }));
}

function isDocumentDraft(value: unknown): value is DocumentDraft {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as DocumentDraft;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.content === 'string' &&
    typeof candidate.templateId === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}
