import { copyFile, lstat, mkdir, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, cvVariants } from '../content/profile.mjs';
import { projects } from '../content/projects.mjs';
import { researchProjects } from '../content/research.mjs';
import { casePage, esc, experiencePage, home, layout, libraryPage, projectPath, researchIndex, researchPage, researchPath } from './views.mjs';

const root = await realpath(fileURLToPath(new URL('..', import.meta.url)));
const output = path.join(root, 'dist');
const assets = path.join(root, 'static');

async function statOrMissing(file) {
  try { return await lstat(file); } catch (error) { if (error.code !== 'ENOENT') throw error; }
}

async function findCVs() {
  const available = [];
  for (const variant of cvVariants) {
    if (!/^[a-z0-9-]+\.pdf$/.test(variant.file)) throw new Error(`Invalid CV filename: ${variant.file}`);
    const source = path.join(root, 'cv', variant.file);
    const stat = await statOrMissing(source);
    if (!stat) continue;
    if (!stat.isFile() || stat.size < 20) throw new Error(`Invalid CV file: ${variant.file}`);
    const data = await readFile(source);
    if (data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes(Buffer.from('%%EOF'))) {
      throw new Error(`File is not a valid PDF container: ${variant.file}`);
    }
    available.push({...variant, source});
  }
  return available;
}

const cvs = await findCVs();
const pages = [
  {path: '/', title: profile.name, description: profile.intro, body: home(cvs)},
  {path: '/experience/', title: 'Professional experience', description: 'Agentic AI implementation, workflow testing, applied machine learning and technical project experience.', body: experiencePage()},
  {path: '/projects/', title: 'Engineering project library', description: 'AI automation, model evaluation, applied machine learning, mobile and software engineering case studies.', body: libraryPage()},
  {path: '/research/', title: 'AI research and evaluation', description: 'Proposed research on tool permissions, and work in forecasting, multilingual NLP and local language models.', body: researchIndex()},
  ...projects.map(project => ({path: projectPath(project), title: project.title, description: project.description, body: casePage(project)})),
  ...researchProjects.map(project => ({path: researchPath(project), title: project.title, description: project.abstract, body: researchPage(project)})),
];

const files = await readdir(assets, {withFileTypes: true});
const oldOutput = await statOrMissing(output);
if (oldOutput) {
  if (!oldOutput.isDirectory() || oldOutput.isSymbolicLink() || await realpath(output) !== output) {
    throw new Error('dist must be a normal directory directly under the project root');
  }
  await rm(output, {recursive: true});
}

await mkdir(path.join(output, 'assets'), {recursive: true});
for (const file of files) {
  if (file.isFile() && (/\.(css|js|svg|webp|png|woff2)$/.test(file.name) || file.name === 'instrument-serif-license.txt')) {
    await copyFile(path.join(assets, file.name), path.join(output, 'assets', file.name));
  }
}

if (cvs.length) {
  await mkdir(path.join(output, 'cv'));
  for (const cv of cvs) await copyFile(cv.source, path.join(output, 'cv', cv.file));
}

const legacyProjects = new Set(['clientops-ai', 'ecotour', 'paritylens', 'rahatai', 'skillswap', 'slm-lab', 'wombly']);
for (const page of pages) {
  const dir = path.join(output, page.path);
  await mkdir(dir, {recursive: true});
  await writeFile(path.join(dir, 'index.html'), layout(page));
  const legacy = page.path.match(/^\/projects\/([a-z0-9-]+)\/$/)?.[1];
  if (legacyProjects.has(legacy)) await writeFile(path.join(output, 'projects', `${legacy}.html`), layout(page));
}

const errorPage = {path: '/404.html', title: 'Page not found', description: 'The requested portfolio page could not be found.', noindex: true, body: '<div class="shell subpage page-intro"><h1>Page not found.</h1><p class="page-deck">Continue with the homepage or project library.</p><div class="actions"><a class="button button--primary" href="/">Homepage</a><a class="button button--secondary" href="/projects/">Project library</a></div></div>'};
await writeFile(path.join(output, '404.html'), layout(errorPage));

const sitemap = pages.map(({path: route}) => `  <url><loc>${esc(profile.siteUrl + route)}</loc></url>`).join('\n');
await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${profile.siteUrl}/sitemap.xml\n`);
console.log(`Built ${pages.length} canonical pages, ${legacyProjects.size} legacy aliases and ${cvs.length} CV downloads.`);
