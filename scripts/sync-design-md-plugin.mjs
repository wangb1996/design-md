#!/usr/bin/env node
// Regenerate the packaged Codex UI skill mirror from the single normative root in main.
import { copyFile, mkdir, readdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dest = path.join(root, 'plugins/design-md-ui-spec/skills/ui-design-guardrails/references/design-md');
const sourceEntries = ['00-应用UI框架总纲.md','01-设计Token.md','02-应用外层框架','03-页面布局','04-集成模式','05-页面类型','06-基础通用规范','GENERATIVE-SPEC.md','README.md','components','references'];
const allowed = new Set(['.md','.png','.svg','.webp']);

async function copyTree(source, relative) {
  const src = path.join(root, source);
  const meta = await stat(src);
  if (meta.isDirectory()) {
    for (const item of await readdir(src, { withFileTypes: true })) {
      await copyTree(path.join(source, item.name), path.join(relative, item.name));
    }
    return;
  }
  if (relative !== path.join('references','visual-assets','standards-showcase','index.html') && !allowed.has(path.extname(src).toLowerCase())) return;
  const out = path.join(dest, relative);
  await mkdir(path.dirname(out), { recursive: true });
  await copyFile(src, out);
}

await rm(dest, { recursive: true, force: true });
await mkdir(dest, { recursive: true });
for (const entry of sourceEntries) await copyTree(entry, entry);
console.log('design-md plugin snapshot synchronized from the root normative files');
