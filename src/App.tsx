const initialMarkdown = `# Markdown 文档转换与模板导出工具

这是一个 React + Vite + TypeScript 构建的纯前端工具。

## 当前阶段

- 项目骨架已初始化
- 后续任务将加入实时预览、模板、导出和最近记录
`;

export default function App() {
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

        <div className="scaffold-grid">
          <section className="panel">
            <h2>Markdown 输入</h2>
            <textarea value={initialMarkdown} readOnly aria-label="Markdown 输入预览" />
          </section>

          <section className="panel">
            <h2>实时预览</h2>
            <div className="preview-placeholder">
              <h3>骨架已就绪</h3>
              <p>下一阶段会接入 markdown-it 与 DOMPurify，生成安全的实时预览。</p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
