# AGENTS.md

## Project Rules

This repository is the Markdown document conversion and template export tool described by `docs/project1_markdown_export_plan.pdf`.

All future development must follow these source documents:

- `docs/project1_markdown_export_plan.pdf`
- `docs/PDF_READING_NOTES.md`
- `docs/PROJECT_SPEC.md`
- `docs/TASKS.md`

## Required Workflow

1. Work task by task, starting from `TASK-001` in `docs/TASKS.md`.
2. Complete only one task per development stage.
3. Run the necessary checks after each task.
4. If `package.json` has a `build` script, run `npm run build`.
5. If `package.json` has a `test` script, run `npm run test`.
6. Fix failures before committing.
7. Commit every completed stage with the task's suggested commit message.
8. Do not push to a remote repository.
9. Do not add backend, database, login, Electron, Puppeteer, or Playwright.

## Technical Direction

- Project type: frontend-only tool site.
- Stack: React, Vite, TypeScript.
- Markdown parsing: `markdown-it`.
- HTML sanitization: DOMPurify.
- PDF export: `html2pdf.js`.
- Persistence: `localStorage`.
- Styling: plain CSS or CSS Modules.

## Completion Standard

The project is complete only when all tasks in `docs/TASKS.md` are implemented, checked, committed, and documented in `README.md` and `docs/DEMO_GUIDE.md`.
