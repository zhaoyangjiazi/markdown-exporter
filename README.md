# Markdown 文档转换与模板导出工具

一个纯前端 Markdown 文档工具，支持 Markdown 输入、文件上传、实时预览、模板切换、HTML/PDF 导出、Markdown 下载、复制 HTML 和最近编辑记录。

项目根据 `docs/project1_markdown_export_plan.pdf` 提取规划后实现，定位是可本地运行、无需登录、无需后端的前端工具站。

## 功能特性

- Markdown 输入与实时预览。
- 支持上传 `.md`、`.markdown`、`.txt` 文件。
- 使用 `markdown-it` 解析 Markdown。
- 使用 DOMPurify 清洗 HTML，避免危险脚本进入预览和复制结果。
- 四种文档模板：技术文档模板、项目方案模板、简历模板、极简文档模板。
- 导出完整离线 HTML 文件。
- 使用 `html2pdf.js` 导出 PDF。
- 下载当前 Markdown 源文件。
- 复制清洗后的 HTML。
- 使用 `localStorage` 保存当前草稿和最近 5 条编辑记录。
- 响应式布局，桌面端左右分栏，移动端上下排列。
- 上传、导出、下载、复制均提供成功或失败提示。

## 技术栈

- React
- Vite
- TypeScript
- markdown-it
- DOMPurify
- html2pdf.js
- localStorage
- Vitest
- 普通 CSS

## 本地运行

```bash
npm install
npm run dev
```

开发服务器启动后，按终端提示打开本地地址。

## 构建

```bash
npm run build
```

构建产物会输出到 `dist/`。

## 测试

```bash
npm run test
```

当前测试覆盖：

- Markdown 渲染与安全清洗。
- 导出文件名提取和清洗。
- 最近编辑记录数量限制和去重。
- 文档统计工具。

## 主要目录

```text
.
├── AGENTS.md
├── README.md
├── docs/
│   ├── DEMO_GUIDE.md
│   ├── PDF_READING_NOTES.md
│   ├── PROJECT_SPEC.md
│   ├── TASKS.md
│   └── project1_markdown_export_plan.pdf
├── src/
│   ├── App.tsx
│   ├── components/
│   │   ├── EditorPanel.tsx
│   │   ├── Feedback.tsx
│   │   ├── HistoryPanel.tsx
│   │   ├── PreviewPanel.tsx
│   │   └── Toolbar.tsx
│   ├── data/
│   │   └── templates.ts
│   ├── styles/
│   │   └── app.css
│   ├── test/
│   │   └── setup.ts
│   ├── types/
│   │   ├── html2pdf.d.ts
│   │   └── index.ts
│   └── utils/
│       ├── export.ts
│       ├── files.ts
│       ├── history.ts
│       ├── markdown.ts
│       └── stats.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 使用说明

1. 在左侧编辑区输入或粘贴 Markdown。
2. 右侧预览区会实时显示清洗后的 HTML。
3. 点击“上传文件”可导入 `.md`、`.markdown` 或 `.txt` 文件。
4. 在工具栏选择文档模板。
5. 点击“导出 HTML”下载可离线打开的 HTML 文件。
6. 点击“导出 PDF”生成 PDF 文件。
7. 点击“复制 HTML”复制当前清洗后的 HTML。
8. 点击“下载 Markdown”下载当前 Markdown 内容。
9. 最近编辑会自动保存，点击记录可以恢复内容和模板。

## 安全边界

预览和复制 HTML 均基于 DOMPurify 清洗后的内容。工具不会执行用户输入中的 `<script>` 或事件处理器。该工具不上传文档内容，不包含服务端、数据库或登录系统，文档内容只保存在当前浏览器的 `localStorage` 中。

## 依赖审计说明

`npm audit` 当前报告 2 个 moderate 级警告，来源是开发工具链中的 `vite -> esbuild` 间接依赖。该问题影响 Vite 开发服务器场景，不属于生产构建后的浏览器端业务代码漏洞，也不涉及项目中的 API Key、Token 或用户数据泄露。

npm 给出的自动修复需要 `npm audit fix --force` 并升级到 Vite 8，属于破坏性升级；当前项目为保持审核演示稳定，没有执行强制升级。

## 审核说明

这是一个面向程序员客栈审核展示的前端工具项目。项目功能边界清晰，能体现 React 组件拆分、TypeScript 类型约束、文件读取、安全渲染、前端导出、本地持久化、响应式布局和基础测试。
