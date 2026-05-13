type EditorPanelProps = {
  value: string;
  onChange: (value: string) => void;
};

export function EditorPanel({ value, onChange }: EditorPanelProps) {
  return (
    <section className="panel editor-panel" aria-labelledby="editor-title">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">Input</p>
          <h2 id="editor-title">Markdown 输入</h2>
        </div>
      </div>

      <textarea
        className="markdown-editor"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Markdown 输入"
        spellCheck={false}
      />
    </section>
  );
}
