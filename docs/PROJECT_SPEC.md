# Project Specification

## Project Positioning

Markdown 文档转换与模板导出工具是一个纯前端工具站。它帮助用户输入、上传、预览 Markdown 文档，并将内容按模板导出为 HTML、PDF 或 Markdown 文件。

项目不做后端、数据库、登录系统或桌面客户端，重点展示前端工程化、文件读取、安全渲染、本地持久化、导出能力和完整产品体验。

## Technical Stack

- Framework: React + Vite + TypeScript
- Markdown parser: `markdown-it`
- HTML sanitization: DOMPurify
- PDF export: `html2pdf.js`
- Persistence: `localStorage`
- Styling: plain CSS or CSS Modules
- Tests: Vitest and React Testing Library where appropriate

Excluded technologies:

- Backend services
- Database
- Authentication
- Puppeteer
- Playwright
- Electron

## Core Features

1. Markdown input editor.
2. Real-time sanitized Markdown preview.
3. Upload `.md`, `.markdown`, and `.txt` files.
4. Four document templates:
   - Technical documentation template.
   - Project proposal template.
   - Resume template.
   - Minimal document template.
5. Export HTML.
6. Export PDF.
7. Download Markdown.
8. Copy rendered HTML.
9. Recent editing records stored in `localStorage`, keeping the latest 5.
10. Responsive layout for desktop and mobile.
11. Success and failure feedback for user actions.
12. Complete `README.md`.
13. Complete `docs/DEMO_GUIDE.md`.

## Page Structure

The first screen should be the actual tool interface, not a marketing landing page.

- Header: app name, current document title, primary actions.
- Toolbar: template selector and export/copy/download actions.
- Editor area: Markdown text input, file upload, sample content, clear action.
- Preview area: sanitized HTML preview rendered with the selected template.
- Stats/history area: document stats and recent local editing records.
- Feedback area: transient success and failure messages.

Desktop layout should place editor and preview side by side. Mobile layout should stack them vertically.

## Suggested Directory Structure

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
├── index.html
├── package.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/
│   │   ├── EditorPanel.tsx
│   │   ├── Feedback.tsx
│   │   ├── HistoryPanel.tsx
│   │   ├── PreviewPanel.tsx
│   │   ├── StatsBar.tsx
│   │   └── Toolbar.tsx
│   ├── data/
│   │   ├── samples.ts
│   │   └── templates.ts
│   ├── styles/
│   │   └── app.css
│   ├── test/
│   │   └── setup.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── export.ts
│       ├── history.ts
│       ├── markdown.ts
│       └── stats.ts
├── tsconfig.json
└── vite.config.ts
```

The exact structure may vary slightly, but responsibilities should remain clear and testable.

## Data Model

```ts
type DocumentTemplate = {
  id: string;
  name: string;
  description: string;
  className: string;
  css: string;
};

type DocumentDraft = {
  id: string;
  title: string;
  content: string;
  templateId: string;
  updatedAt: string;
};
```

Recent drafts must be stored in localStorage and capped at 5 records.

## Core Flows

### Markdown Preview

Markdown content changes, `markdown-it` converts it to HTML, DOMPurify sanitizes the HTML, and React renders the result in the preview panel.

### File Upload

The user selects a `.md`, `.markdown`, or `.txt` file. The app validates the extension, reads the file with `FileReader`, updates the editor content, and shows feedback. Invalid or unreadable files produce an error message.

### HTML Export

The app wraps sanitized HTML with a complete document shell, embedded template CSS, UTF-8 metadata, and a title-derived filename. The exported file should open offline.

### PDF Export

The app exports the preview area with `html2pdf.js`, using the selected template styling and a title-derived filename. Buttons should avoid duplicate actions while exporting.

### Markdown Download

The app downloads the current Markdown content as a `.md` file.

### Copy HTML

The app copies the sanitized rendered HTML to the clipboard and reports success or failure.

## Acceptance Criteria

- `npm install` completes.
- `npm run build` completes.
- If tests are configured, `npm run test` completes.
- Markdown preview handles headings, lists, code blocks, tables, and blockquotes.
- Dangerous HTML is sanitized and not executed.
- `.md`, `.markdown`, and `.txt` uploads work.
- Invalid uploads show failure feedback.
- Four required templates are present and visibly different.
- HTML export creates an offline-openable document.
- PDF export creates a usable PDF.
- Markdown download works.
- Copy HTML works.
- Recent editing history stores and restores the latest 5 entries.
- Layout is usable at desktop and mobile widths.
- README and demo guide are complete and accurate.
