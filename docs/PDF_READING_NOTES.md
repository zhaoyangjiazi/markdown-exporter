# PDF Reading Notes

Source PDF: original project planning PDF. Its extracted content is preserved in this note, and the original PDF file is not required for running or reviewing the project.

The PDF was extracted before planning. It describes a frontend-only Markdown document conversion and template export tool focused on file handling, live preview, safe rendering, export capability, and product completeness.

## Project Goal

Build a locally runnable Markdown tool that requires no login and supports:

- Pasting or typing Markdown.
- Uploading Markdown files.
- Live preview.
- Theme/template switching before export.
- Exporting HTML and PDF.
- Downloading the original Markdown.
- Saving recent local drafts.

The project should be easy to demonstrate, screenshot, and explain during review. It should emphasize a complete frontend workflow rather than backend complexity.

## Technical Stack From PDF

The PDF recommends:

- React
- Vite
- TypeScript
- Tailwind CSS
- `marked`
- DOMPurify
- `html2pdf.js`
- `localStorage`

For this implementation, the user-provided fixed stack overrides two details:

- Markdown parsing uses `markdown-it` instead of `marked`.
- Styling uses plain CSS or CSS Modules instead of Tailwind CSS.

The rest of the PDF direction remains aligned with the implementation plan.

## Functional Modules

- Markdown editor for pasted or typed content.
- File upload for Markdown documents.
- Safe live preview with sanitized HTML.
- Template/theme selector.
- HTML export with embedded template CSS.
- PDF export from the preview area.
- Markdown download.
- Copy HTML action.
- Recent local editing history, limited to the latest 5 records.
- Responsive desktop and mobile layout.
- Operation success and failure feedback.

## Suggested Components

The PDF names these component and utility responsibilities:

- `App.tsx`: page layout, app state, theme/template selection, export entry points.
- `EditorPanel.tsx`: Markdown input, upload, sample content, clear action.
- `PreviewPanel.tsx`: sanitized HTML rendering.
- `Toolbar.tsx`: template selection and export actions.
- `StatsBar.tsx`: character, word, and reading-time statistics.
- `utils/markdown.ts`: Markdown parsing and HTML sanitization.
- `utils/export.ts`: HTML, PDF, and Markdown download helpers.

This implementation may add focused files when useful, but it should keep these responsibilities clear.

## Development Phases From PDF

- Day 0: confirm scope, draft README, page sketch, task list.
- Day 1: initialize Vite app, implement editor, preview, and toolbar.
- Day 2: implement HTML, PDF, and Markdown export with filename handling and error feedback.
- Day 3: add DOMPurify, stats, localStorage, responsive layout, and sample content.
- Day 4: complete README, screenshots/demo guide, and review package.

## Acceptance Standards

- Markdown headings, lists, code blocks, tables, and blockquotes render correctly.
- Uploaded `.md` files load correctly.
- Invalid file types show feedback.
- Dangerous HTML such as scripts and event handlers is sanitized.
- Exported HTML opens offline and preserves style.
- PDF export works for short and longer documents.
- Draft content and template recover from local storage.
- Mobile width around 375px remains usable without overflowing controls.
- README accurately lists setup, features, structure, tests, and demo steps.
- Review materials explain the project value and technical choices without exaggeration.
