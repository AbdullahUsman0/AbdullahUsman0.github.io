import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, experience, cvVariants } from '../content/profile.mjs';
import { categories, projects, additionalProjects } from '../content/projects.mjs';
import { researchProjects } from '../content/research.mjs';
import { projectPath, researchPath } from './views.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
const mode = process.argv[2];
const checkUrl = value => assert.equal(new URL(value).protocol, 'https:', value);

function listFiles(dir) {
  return readdirSync(dir, {recursive: true, withFileTypes: true}).filter(file => file.isFile()).map(file => path.join(file.parentPath, file.name));
}

function checkSyntax() {
  const files = ['content', 'scripts', 'static'].flatMap(dir => listFiles(path.join(root, dir))).filter(file => /\.m?js$/.test(file));
  for (const file of files) {
    const result = spawnSync(process.execPath, ['--check', file], {encoding: 'utf8'});
    assert.equal(result.status, 0, result.stderr || result.error);
  }
  console.log(`Syntax checked ${files.length} JavaScript files.`);
}

function checkFields(items, fields) {
  assert.equal(new Set(items.map(item => item.id)).size, items.length, 'IDs must be unique within a collection');
  for (const item of items) {
    assert.match(item.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const field of fields) assert.equal(typeof item[field] === 'string' && item[field].trim().length > 0, true, `${item.id}.${field}`);
  }
}

function checkContent() {
  for (const key of ['siteUrl', 'github', 'linkedin']) checkUrl(profile[key]);
  assert.match(profile.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  assert.match(profile.phone, /^\+[\d-]+$/);
  assert.equal(profile.headline.length, 2);
  checkFields(experience, ['title', 'role', 'status', 'location', 'description']);
  checkFields([...projects, ...additionalProjects], ['title', 'status', 'description']);
  checkFields(researchProjects, ['title', 'status', 'abstract', 'methodology']);
  const priorities = projects.filter(project => project.featuredPriority).map(project => project.featuredPriority);
  assert.equal(new Set(priorities).size, priorities.length, 'Featured priorities must be unique');
  for (const project of [...projects, ...additionalProjects]) {
    assert(project.categories?.length, project.id);
    for (const category of project.categories) assert(Object.hasOwn(categories, category), `${project.id}: ${category}`);
    if (project.repository) checkUrl(project.repository);
    if (project.demo) checkUrl(project.demo);
    if (project.featuredPriority) {
      checkFields([project], ['role', 'context', 'contribution', 'implementation', 'tradeoffs', 'evaluation', 'limitations', 'nextSteps']);
      assert(project.architecture.length > 2 && project.evidence.length, project.id);
    }
    for (const [label, url] of project.evidence ?? []) { assert(label, project.id); checkUrl(url); }
    for (const image of project.images ?? []) {
      assert(image.alt && image.width > 0 && image.height > 0, project.id);
      assert(existsSync(path.join(root, 'static', image.file)), image.file);
      if (image.small) assert(existsSync(path.join(root, 'static', image.small)), image.small);
    }
  }
  for (const variant of cvVariants) assert.match(variant.file, /^[a-z0-9-]+\.pdf$/);
  console.log(`Content schema checked ${projects.length + additionalProjects.length} project records, ${experience.length} employment records, and ${researchProjects.length} research records.`);
}

function localTarget(route) {
  const localPath = path.join(dist, decodeURIComponent(route));
  return route.endsWith('/') ? path.join(localPath, 'index.html') : localPath;
}

function checkOutput() {
  const files = listFiles(dist);
  const htmlFiles = files.filter(file => file.endsWith('.html'));
  const routes = ['/', '/experience/', '/projects/', '/research/', ...projects.map(projectPath), ...researchProjects.map(researchPath)];
  const sitemap = readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  for (const route of routes) {
    assert(existsSync(localTarget(route)), route);
    assert(sitemap.includes(`<loc>${profile.siteUrl}${route}</loc>`), route);
  }
  let linkCount = 0;
  for (const file of htmlFiles) {
    const html = readFileSync(file, 'utf8');
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, file);
    for (const marker of ['<html lang="en">', 'name="description"', '<main id="main"', 'rel="canonical"', 'property="og:image"', 'class="skip"']) assert(html.includes(marker), `${file}: ${marker}`);
    assert(!/abdullahmalick168|LLM Trainer|one-fifth|up to 30%|CONTENT_VERIFICATION|Turing/i.test(html), file);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${file}`);
    for (const match of html.matchAll(/\s(?:href|src)="([^" ]+)"/g)) {
      const target = match[1];
      if (!target.startsWith('/') && !target.startsWith('#')) continue;
      const url = new URL(target.replaceAll('&amp;', '&'), 'https://local.test');
      const targetFile = target.startsWith('#') ? file : localTarget(url.pathname);
      assert(existsSync(targetFile) && statSync(targetFile).isFile(), `${target} missing from ${file}`);
      if (url.hash) assert(readFileSync(targetFile, 'utf8').includes(`id="${url.hash.slice(1)}"`), `${target} fragment missing from ${file}`);
      linkCount += 1;
    }
    for (const match of html.matchAll(/<img\b[^>]+>/g)) {
      assert.match(match[0], /alt="[^\"]+"/);
      assert.match(match[0], /width="\d+" height="\d+"/);
    }
  }
  assert(files.every(file => !/\.md$|[\\/]content[\\/]|\.env/i.test(file)), 'Internal files reached dist');
  const home = readFileSync(localTarget('/'), 'utf8');
  assert(home.includes(`href="mailto:${profile.email}"`));
  assert(home.includes(`href="tel:${profile.phone.replace(/[^+\d]/g, '')}"`));
  const cvLinks = [...home.matchAll(/href="(\/cv\/[^\"]+)" download/g)];
  assert.equal(cvLinks.length, files.filter(file => file.endsWith('.pdf')).length);
  assert.equal(home.includes('Download a CV'), cvLinks.length > 0);
  console.log(`Output checked ${routes.length} canonical routes, ${htmlFiles.length} HTML files and ${linkCount} local link/asset references.`);
}

const checks = {syntax: checkSyntax, content: checkContent, output: checkOutput};
assert(Object.hasOwn(checks, mode), 'Choose syntax, content or output');
checks[mode]();
