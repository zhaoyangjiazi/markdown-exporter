type PreviewPanelProps = {
  html: string;
};

export function PreviewPanel({ html }: PreviewPanelProps) {
  return (
    <section className="panel preview-panel" aria-labelledby="preview-title">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">Preview</p>
          <h2 id="preview-title">实时预览</h2>
        </div>
      </div>

      <article
        className="markdown-preview"
        aria-label="Markdown 实时预览"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
