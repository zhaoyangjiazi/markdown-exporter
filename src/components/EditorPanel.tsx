type EditorPanelProps = {
  value: string;
  onChange: (value: string) => void;
  onUpload: (file: File) => void;
};

export function EditorPanel({ value, onChange, onUpload }: EditorPanelProps) {
  return (
    <section className="panel editor-panel" aria-labelledby="editor-title">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">Input</p>
          <h2 id="editor-title">Markdown 输入</h2>
        </div>
        <label className="file-upload-button">
          上传文件
          <input
            type="file"
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                onUpload(file);
                event.target.value = '';
              }
            }}
          />
        </label>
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
