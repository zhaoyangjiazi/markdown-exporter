import type { DocumentDraft } from '../types';

type HistoryPanelProps = {
  items: DocumentDraft[];
  onRestore: (draft: DocumentDraft) => void;
};

const formatter = new Intl.DateTimeFormat('zh-CN', {
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

export function HistoryPanel({ items, onRestore }: HistoryPanelProps) {
  return (
    <section className="history-panel" aria-labelledby="history-title">
      <div>
        <p className="section-kicker">Recent</p>
        <h2 id="history-title">最近编辑</h2>
      </div>

      {items.length ? (
        <div className="history-list">
          {items.map((item) => (
            <button key={item.id} type="button" onClick={() => onRestore(item)}>
              <span>{item.title}</span>
              <time dateTime={item.updatedAt}>{formatter.format(new Date(item.updatedAt))}</time>
            </button>
          ))}
        </div>
      ) : (
        <p className="history-empty">开始编辑后会自动保存最近 5 条记录。</p>
      )}
    </section>
  );
}
