# Tasks

## TASK-001: Initialize React + Vite + TypeScript Project

Goal: Create the base frontend project scaffold and install required dependencies.

Files:

- `package.json`
- `index.html`
- `tsconfig.json`
- `vite.config.ts`
- `src/main.tsx`
- `src/App.tsx`
- `src/styles/app.css`

Acceptance criteria:

- React + Vite + TypeScript project runs locally.
- Dependencies include `markdown-it`, DOMPurify, and `html2pdf.js`.
- Build script exists.
- `npm run build` succeeds.

Suggested commit message: `chore: initialize project scaffold`

## TASK-002: Implement Markdown Editor And Live Preview

Goal: Add editable Markdown input and sanitized real-time preview.

Files:

- `src/App.tsx`
- `src/components/EditorPanel.tsx`
- `src/components/PreviewPanel.tsx`
- `src/utils/markdown.ts`
- `src/styles/app.css`
- `src/types/index.ts`

Acceptance criteria:

- Markdown can be typed or pasted.
- Preview updates as the user types.
- Headings, lists, code blocks, tables, and blockquotes render.
- DOMPurify sanitizes rendered HTML.
- `npm run build` succeeds.

Suggested commit message: `feat: add markdown editor and preview`

## TASK-003: Implement Markdown File Upload

Goal: Allow users to upload `.md`, `.markdown`, and `.txt` documents.

Files:

- `src/components/EditorPanel.tsx`
- `src/App.tsx`
- `src/utils/files.ts`
- `src/styles/app.css`

Acceptance criteria:

- Accepted file types load into the editor.
- Invalid file types show a failure message.
- Empty files do not crash the app.
- `npm run build` succeeds.

Suggested commit message: `feat: add markdown file upload`

## TASK-004: Implement Four Document Templates

Goal: Add technical documentation, project proposal, resume, and minimal document templates.

Files:

- `src/data/templates.ts`
- `src/components/Toolbar.tsx`
- `src/components/PreviewPanel.tsx`
- `src/App.tsx`
- `src/styles/app.css`
- `src/types/index.ts`

Acceptance criteria:

- Four required templates are available.
- Switching templates updates the preview style.
- Template choice participates in export flows.
- `npm run build` succeeds.

Suggested commit message: `feat: add document templates`

## TASK-005: Implement HTML And Markdown Export

Goal: Let users export styled HTML and download the current Markdown source.

Files:

- `src/utils/export.ts`
- `src/components/Toolbar.tsx`
- `src/App.tsx`
- `src/styles/app.css`

Acceptance criteria:

- HTML export creates a complete offline-openable HTML file.
- Markdown download creates a `.md` file.
- Filenames use the document title when possible and fall back to a default.
- `npm run build` succeeds.

Suggested commit message: `feat: support html and markdown export`

## TASK-006: Implement PDF Export

Goal: Export the rendered preview as a PDF using `html2pdf.js`.

Files:

- `src/utils/export.ts`
- `src/components/Toolbar.tsx`
- `src/components/PreviewPanel.tsx`
- `src/App.tsx`

Acceptance criteria:

- PDF export uses the selected template styling.
- Export action avoids duplicate clicks while running.
- Failures show a failure message.
- `npm run build` succeeds.

Suggested commit message: `feat: support pdf export`

## TASK-007: Implement Copy HTML And Action Feedback

Goal: Add clipboard copy and polished success/failure feedback.

Files:

- `src/components/Feedback.tsx`
- `src/components/Toolbar.tsx`
- `src/App.tsx`
- `src/styles/app.css`

Acceptance criteria:

- Copy HTML writes sanitized rendered HTML to the clipboard.
- Success and failure states appear for upload, export, download, and copy actions.
- Feedback is clear and dismisses automatically.
- `npm run build` succeeds.

Suggested commit message: `feat: add copy html and action feedback`

## TASK-008: Implement Recent Editing History

Goal: Store and restore the latest 5 editing records with `localStorage`.

Files:

- `src/utils/history.ts`
- `src/components/HistoryPanel.tsx`
- `src/App.tsx`
- `src/styles/app.css`
- `src/types/index.ts`

Acceptance criteria:

- Recent history stores title, content, template, and updated time.
- Only the latest 5 records are kept.
- Clicking a history record restores content and template.
- Refreshing the page preserves recent records.
- `npm run build` succeeds.

Suggested commit message: `feat: add local editing history`

## TASK-009: Add Basic Tests

Goal: Add focused tests for core utility behavior.

Files:

- `package.json`
- `vite.config.ts`
- `src/test/setup.ts`
- `src/utils/markdown.test.ts`
- `src/utils/export.test.ts`
- `src/utils/history.test.ts`
- `src/utils/stats.test.ts`

Acceptance criteria:

- Tests cover Markdown sanitization, filename generation, history capping, and stats.
- `npm run test` succeeds.
- `npm run build` succeeds.

Suggested commit message: `test: add core utility tests`

## TASK-010: Complete README And Demo Guide

Goal: Finish documentation for local running, review, and demo.

Files:

- `README.md`
- `docs/DEMO_GUIDE.md`

Acceptance criteria:

- README includes project overview, features, stack, structure, commands, tests, and review notes.
- Demo guide includes a complete walkthrough for input, upload, templates, export, copy, history, and responsive checks.
- `npm run build` succeeds.
- If tests are configured, `npm run test` succeeds.

Suggested commit message: `docs: complete project documentation`
