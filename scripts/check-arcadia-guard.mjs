// Anti-Regression Guard — Ensures future edits or deployments NEVER remove
// Dual Visual Mode (Standalone + Arcadia RPG Academy theme) across the Hub & 5 first-party courses.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const PROJECTS_ROOT = path.resolve(import.meta.dirname, '../..');
const HUB_DIR = path.join(PROJECTS_ROOT, 'io-tech-learning-hub');
const COURSES = [
  'express-concepts-review',
  'python-steps-lab',
  'reading-steps',
  'builder-island',
  'terminal-steps-lab',
];

function mustExist(p, label) {
  assert.ok(fs.existsSync(p), `MISSING required Arcadia asset (${label}): ${p}`);
}

// 1. Learning Hub checks
const hubRequired = [
  'index.html',
  'styles.css',
  'arcadia-hub.css',
  'arcadia-design-system.md',
  'design-system/arcadia-mode.js',
  'design-system/arcadia-tokens.css',
  'design-system/arcadia-components.css',
  'assets/arcadia-academy-banner.jpg',
  'assets/academy-book-emblem.jpg',
  'assets/academy-guide-portrait.jpg',
];
for (const rel of hubRequired) mustExist(path.join(HUB_DIR, rel), 'Learning Hub');

const hubHtml = fs.readFileSync(path.join(HUB_DIR, 'index.html'), 'utf8');
assert.ok(hubHtml.includes('design-system/arcadia-mode.js'), 'Hub index.html must load arcadia-mode.js synchronously');
assert.ok(hubHtml.includes('arcadia-hub.css'), 'Hub index.html must load arcadia-hub.css');
assert.ok(hubHtml.includes('arcadia-only') && hubHtml.includes('standalone-only'), 'Hub index.html must preserve both visual modes');
assert.ok(hubHtml.includes('btn-return-arcadia'), 'Hub index.html must include Return to Arcadia button');

const hubCss = fs.readFileSync(path.join(HUB_DIR, 'arcadia-hub.css'), 'utf8');
assert.ok(hubCss.includes('html[data-visual-mode="arcadia"]'), 'arcadia-hub.css must stay scoped to Arcadia Mode');

// 2. All 5 first-party course workspace checks
for (const course of COURSES) {
  const dir = path.join(PROJECTS_ROOT, course);
  mustExist(path.join(dir, 'design-system/arcadia-course-mode.js'), course);
  mustExist(path.join(dir, 'design-system/arcadia-tokens.css'), course);
  mustExist(path.join(dir, 'design-system/arcadia-course-theme.css'), course);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  assert.ok(html.includes('design-system/arcadia-course-mode.js'), `${course}/index.html must load arcadia-course-mode.js`);
  assert.ok(html.includes('design-system/arcadia-tokens.css'), `${course}/index.html must load arcadia-tokens.css`);
  assert.ok(html.includes('design-system/arcadia-course-theme.css'), `${course}/index.html must load arcadia-course-theme.css`);
}

// 3. Python Steps Lab build whitelist guard
const pyBuild = fs.readFileSync(path.join(PROJECTS_ROOT, 'python-steps-lab/scripts/build-site.mjs'), 'utf8');
assert.ok(pyBuild.includes('design-system/arcadia-course-mode.js'), 'python-steps-lab build-site.mjs must include arcadia-course-mode.js');
assert.ok(pyBuild.includes('design-system/arcadia-course-theme.css'), 'python-steps-lab build-site.mjs must include arcadia-course-theme.css');

console.log('PASS: Dual Visual Mode & Arcadia RPG Academy anti-regression guard verified across Learning Hub + all 5 first-party course workspaces.');
