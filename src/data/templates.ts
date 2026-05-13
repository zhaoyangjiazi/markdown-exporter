import type { DocumentTemplate } from '../types';

export const templates: DocumentTemplate[] = [
  {
    id: 'technical',
    name: '技术文档模板',
    description: '适合接口说明、开发文档和工程笔记。',
    className: 'template-technical',
    css: `
body { font-family: "Segoe UI", Arial, sans-serif; color: #1f2937; line-height: 1.7; }
main { max-width: 920px; margin: 0 auto; padding: 48px; }
h1, h2, h3 { color: #0f172a; }
pre { background: #111827; color: #e5e7eb; padding: 16px; border-radius: 6px; overflow-x: auto; }
code { background: #eef2f7; color: #be123c; padding: 2px 5px; border-radius: 4px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #dbe3ee; padding: 10px 12px; text-align: left; }
th { background: #eff6ff; color: #1e3a8a; }
`,
  },
  {
    id: 'proposal',
    name: '项目方案模板',
    description: '适合方案汇报、项目规划和交付说明。',
    className: 'template-proposal',
    css: `
body { font-family: Georgia, "Times New Roman", serif; color: #243447; line-height: 1.75; background: #f7fafc; }
main { max-width: 860px; margin: 0 auto; padding: 56px; background: #fff; }
h1 { color: #7c2d12; border-bottom: 3px solid #f97316; padding-bottom: 12px; }
h2 { color: #9a3412; }
blockquote { border-left: 4px solid #fb923c; padding-left: 16px; color: #6b7280; }
table { width: 100%; border-collapse: collapse; }
th, td { border-bottom: 1px solid #fed7aa; padding: 10px; }
th { background: #fff7ed; }
`,
  },
  {
    id: 'resume',
    name: '简历模板',
    description: '适合个人履历、项目经验和技能清单。',
    className: 'template-resume',
    css: `
body { font-family: Arial, "Microsoft YaHei", sans-serif; color: #172033; line-height: 1.62; }
main { max-width: 820px; margin: 0 auto; padding: 44px; }
h1 { text-align: center; color: #111827; letter-spacing: 0; }
h2 { margin-top: 28px; border-bottom: 2px solid #111827; padding-bottom: 6px; font-size: 1.2rem; }
ul { padding-left: 22px; }
strong { color: #0f766e; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #d1d5db; padding: 8px 10px; }
`,
  },
  {
    id: 'minimal',
    name: '极简文档模板',
    description: '适合轻量笔记、短文和通用文档。',
    className: 'template-minimal',
    css: `
body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #222; line-height: 1.8; }
main { max-width: 760px; margin: 0 auto; padding: 40px 28px; }
h1, h2, h3 { font-weight: 650; }
a { color: #0f766e; }
blockquote { margin-left: 0; padding-left: 14px; border-left: 3px solid #cbd5e1; color: #64748b; }
pre { padding: 14px; background: #f3f4f6; overflow-x: auto; }
`,
  },
];

export const defaultTemplate = templates[0];

export function getTemplateById(templateId: string): DocumentTemplate {
  return templates.find((template) => template.id === templateId) ?? defaultTemplate;
}
