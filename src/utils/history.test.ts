import type { DocumentDraft } from '../types';
import { upsertHistoryItem } from './history';

function draft(id: string): DocumentDraft {
  return {
    id,
    title: id,
    content: id,
    templateId: 'technical',
    updatedAt: new Date().toISOString(),
  };
}

describe('upsertHistoryItem', () => {
  it('keeps only the latest five records', () => {
    const items = ['1', '2', '3', '4', '5'].map(draft);
    const nextItems = upsertHistoryItem(items, draft('6'));

    expect(nextItems).toHaveLength(5);
    expect(nextItems.map((item) => item.id)).toEqual(['6', '1', '2', '3', '4']);
  });

  it('moves equivalent content to the front without duplication', () => {
    const items = [draft('1'), draft('2')];
    const nextItems = upsertHistoryItem(items, { ...draft('new'), content: '2' });

    expect(nextItems).toHaveLength(2);
    expect(nextItems[0].id).toBe('new');
  });
});
