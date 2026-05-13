import type { RefObject } from 'react';

type PreviewPanelProps = {
  html: string;
  templateClassName: string;
  templateName: string;
  previewRef: RefObject<HTMLElement | null>;
};

export function PreviewPanel({ html, templateClassName, templateName, previewRef }: PreviewPanelProps) {
  return (
    <section className="panel preview-panel" aria-labelledby="preview-title">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">Preview</p>
          <h2 id="preview-title">实时预览</h2>
        </div>
        <span className="template-badge">{templateName}</span>
      </div>

      <article
        ref={previewRef}
        className={`markdown-preview ${templateClassName}`}
        aria-label="Markdown 实时预览"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
