import type { DocumentTemplate } from '../types';

type ToolbarProps = {
  templates: DocumentTemplate[];
  selectedTemplateId: string;
  onTemplateChange: (templateId: string) => void;
  onExportHTML: () => void;
  onExportPDF: () => void;
  onDownloadMarkdown: () => void;
  onCopyHTML: () => void;
  isExportingPDF: boolean;
};

export function Toolbar({
  templates,
  selectedTemplateId,
  onTemplateChange,
  onExportHTML,
  onExportPDF,
  onDownloadMarkdown,
  onCopyHTML,
  isExportingPDF,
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
        <button type="button" onClick={onExportPDF} disabled={isExportingPDF}>
          {isExportingPDF ? '生成中...' : '导出 PDF'}
        </button>
        <button type="button" onClick={onCopyHTML}>
          复制 HTML
        </button>
        <button type="button" onClick={onDownloadMarkdown}>
          下载 Markdown
        </button>
      </div>
    </section>
  );
}
