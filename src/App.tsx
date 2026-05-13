import { useMemo, useRef, useState } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { Toolbar } from './components/Toolbar';
import { defaultTemplate, getTemplateById, templates } from './data/templates';
import { downloadHTML, downloadMarkdown, exportPDF } from './utils/export';
import { isAcceptedMarkdownFile, readTextFile } from './utils/files';
import { renderSafeMarkdown } from './utils/markdown';

const initialMarkdown = `# Markdown 文档转换与模板导出工具

这是一个 React + Vite + TypeScript 构建的纯前端工具。

## 支持内容

- 标题、列表、引用与链接
- 表格、代码块和行内代码
- HTML 输入会经过 DOMPurify 清洗

| 能力 | 状态 |
| --- | --- |
| 实时预览 | 已完成 |
| 安全清洗 | 已完成 |

> 后续任务会继续加入文件上传、模板、导出和最近记录。

\`\`\`ts
const stack = ['React', 'Vite', 'TypeScript', 'markdown-it'];
\`\`\`

<script>alert('这段脚本不会执行')</script>
`;

export default function App() {
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [templateId, setTemplateId] = useState(defaultTemplate.id);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const previewRef = useRef<HTMLElement | null>(null);
  const previewHTML = useMemo(() => renderSafeMarkdown(markdown), [markdown]);
  const selectedTemplate = useMemo(() => getTemplateById(templateId), [templateId]);

  async function handleUpload(file: File) {
    if (!isAcceptedMarkdownFile(file.name)) {
      setFeedback('仅支持上传 .md、.markdown 或 .txt 文件。');
      return;
    }

    try {
      const text = await readTextFile(file);
      setMarkdown(text);
      setFeedback(text.trim() ? `已导入 ${file.name}` : `已导入空文件 ${file.name}`);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : '文件读取失败，请重新选择文件。');
    }
  }

  function handleExportHTML() {
    const fileName = downloadHTML(markdown, previewHTML, selectedTemplate);
    setFeedback(`已导出 ${fileName}`);
  }

  function handleDownloadMarkdown() {
    const fileName = downloadMarkdown(markdown);
    setFeedback(`已下载 ${fileName}`);
  }

  async function handleExportPDF() {
    if (!previewRef.current || isExportingPDF) {
      return;
    }

    setIsExportingPDF(true);
    setFeedback('PDF 正在生成中...');

    try {
      const fileName = await exportPDF(markdown, previewRef.current);
      setFeedback(`已导出 ${fileName}`);
    } catch {
      setFeedback('PDF 导出失败，请稍后重试。');
    } finally {
      setIsExportingPDF(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="app-header">
          <p className="eyebrow">Markdown Exporter</p>
          <h1>Markdown 文档转换与模板导出工具</h1>
          <p>
            纯前端 Markdown 编辑、预览与导出工具。当前已完成基础项目骨架，
            后续任务会逐步补齐完整功能。
          </p>
          {feedback ? (
            <div className="feedback-message" role="status">
              {feedback}
            </div>
          ) : null}
        </header>

        <Toolbar
          templates={templates}
          selectedTemplateId={selectedTemplate.id}
          onTemplateChange={setTemplateId}
          onExportHTML={handleExportHTML}
          onExportPDF={handleExportPDF}
          onDownloadMarkdown={handleDownloadMarkdown}
          isExportingPDF={isExportingPDF}
        />

        <div className="editor-grid">
          <EditorPanel value={markdown} onChange={setMarkdown} onUpload={handleUpload} />
          <PreviewPanel
            html={previewHTML}
            templateClassName={selectedTemplate.className}
            templateName={selectedTemplate.name}
            previewRef={previewRef}
          />
        </div>
      </section>
    </main>
  );
}
