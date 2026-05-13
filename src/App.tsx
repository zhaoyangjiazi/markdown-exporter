import { useMemo, useState } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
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
  const previewHTML = useMemo(() => renderSafeMarkdown(markdown), [markdown]);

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
        </header>

        <div className="editor-grid">
          <EditorPanel value={markdown} onChange={setMarkdown} />
          <PreviewPanel html={previewHTML} />
        </div>
      </section>
    </main>
  );
}
