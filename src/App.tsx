import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { Feedback, type FeedbackState } from './components/Feedback';
import { HistoryPanel } from './components/HistoryPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { Toolbar } from './components/Toolbar';
import { defaultTemplate, getTemplateById, templates } from './data/templates';
import { downloadHTML, downloadMarkdown, exportPDF } from './utils/export';
import { isAcceptedMarkdownFile, readTextFile } from './utils/files';
import {
  createDraft,
  loadCurrentDraft,
  loadHistory,
  saveCurrentDraft,
  saveHistory,
  upsertHistoryItem,
} from './utils/history';
import { renderSafeMarkdown } from './utils/markdown';
import type { DocumentDraft } from './types';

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
  const restoredDraft = loadCurrentDraft();
  const [markdown, setMarkdown] = useState(restoredDraft?.content ?? initialMarkdown);
  const [templateId, setTemplateId] = useState(restoredDraft?.templateId ?? defaultTemplate.id);
  const [history, setHistory] = useState<DocumentDraft[]>(() => loadHistory());
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const previewRef = useRef<HTMLElement | null>(null);
  const previewHTML = useMemo(() => renderSafeMarkdown(markdown), [markdown]);
  const selectedTemplate = useMemo(() => getTemplateById(templateId), [templateId]);

  useEffect(() => {
    if (!feedback) {
      return undefined;
    }

    const timer = window.setTimeout(() => setFeedback(null), 3200);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    saveCurrentDraft(markdown, templateId);

    if (!markdown.trim()) {
      return;
    }

    const timer = window.setTimeout(() => {
      setHistory((items) => {
        const nextItems = upsertHistoryItem(items, createDraft(markdown, templateId));
        saveHistory(nextItems);
        return nextItems;
      });
    }, 900);

    return () => window.clearTimeout(timer);
  }, [markdown, templateId]);

  async function handleUpload(file: File) {
    if (!isAcceptedMarkdownFile(file.name)) {
      setFeedback({ type: 'error', message: '仅支持上传 .md、.markdown 或 .txt 文件。' });
      return;
    }

    try {
      const text = await readTextFile(file);
      setMarkdown(text);
      setFeedback({
        type: 'success',
        message: text.trim() ? `已导入 ${file.name}` : `已导入空文件 ${file.name}`,
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : '文件读取失败，请重新选择文件。',
      });
    }
  }

  function handleExportHTML() {
    const fileName = downloadHTML(markdown, previewHTML, selectedTemplate);
    setFeedback({ type: 'success', message: `已导出 ${fileName}` });
  }

  function handleDownloadMarkdown() {
    const fileName = downloadMarkdown(markdown);
    setFeedback({ type: 'success', message: `已下载 ${fileName}` });
  }

  async function handleCopyHTML() {
    try {
      await navigator.clipboard.writeText(previewHTML);
      setFeedback({ type: 'success', message: '已复制安全 HTML。' });
    } catch {
      setFeedback({ type: 'error', message: '复制失败，请检查浏览器剪贴板权限。' });
    }
  }

  async function handleExportPDF() {
    if (!previewRef.current || isExportingPDF) {
      return;
    }

    setIsExportingPDF(true);
    setFeedback({ type: 'info', message: 'PDF 正在生成中...' });

    try {
      const fileName = await exportPDF(markdown, previewRef.current);
      setFeedback({ type: 'success', message: `已导出 ${fileName}` });
    } catch {
      setFeedback({ type: 'error', message: 'PDF 导出失败，请稍后重试。' });
    } finally {
      setIsExportingPDF(false);
    }
  }

  function handleRestoreDraft(draft: DocumentDraft) {
    setMarkdown(draft.content);
    setTemplateId(draft.templateId);
    setFeedback({ type: 'success', message: `已恢复 ${draft.title}` });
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
          <Feedback feedback={feedback} />
        </header>

        <Toolbar
          templates={templates}
          selectedTemplateId={selectedTemplate.id}
          onTemplateChange={setTemplateId}
          onExportHTML={handleExportHTML}
          onExportPDF={handleExportPDF}
          onDownloadMarkdown={handleDownloadMarkdown}
          onCopyHTML={handleCopyHTML}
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

        <HistoryPanel items={history} onRestore={handleRestoreDraft} />
      </section>
    </main>
  );
}
