import type { DocumentTemplate } from '../types';

type ToolbarProps = {
  templates: DocumentTemplate[];
  selectedTemplateId: string;
  onTemplateChange: (templateId: string) => void;
  onExportHTML: () => void;
  onDownloadMarkdown: () => void;
};

export function Toolbar({
  templates,
  selectedTemplateId,
  onTemplateChange,
  onExportHTML,
  onDownloadMarkdown,
}: ToolbarProps) {
  return (
    <section className="toolbar" aria-label="文档工具栏">
      <label className="template-control">
        <span>文档模板</span>
        <select value={selectedTemplateId} onChange={(event) => onTemplateChange(event.target.value)}>
          {templates.map((template) => (
            <option key={template.id} value={template.id}>
              {template.name}
            </option>
          ))}
        </select>
      </label>
      <div className="toolbar-actions">
        <button type="button" onClick={onExportHTML}>
          导出 HTML
        </button>
        <button type="button" onClick={onDownloadMarkdown}>
          下载 Markdown
        </button>
      </div>
    </section>
  );
}
