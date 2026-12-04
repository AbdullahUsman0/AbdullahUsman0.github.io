import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { profile, focus, experience, ventures, socialImpact, education, recognition, leadership, campusAmbassadors, certifications, skills } from '../content/profile.mjs';
import { categories, projects, additionalProjects, foundations } from '../content/projects.mjs';
import { researchAreas, researchProjects } from '../content/research.mjs';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[character]));
export const projectPath = ({id}) => `/projects/${id}/`;
export const researchPath = ({id}) => `/research/${id}/`;
const featured = projects.filter(({featuredPriority}) => featuredPriority).sort((a, b) => a.featuredPriority - b.featuredPriority);
const [lead, ...otherFeatured] = featured;
const tel = `tel:${profile.phone.replace(/[^+\d]/g, '')}`;
const email = `mailto:${profile.email}`;

function versionedAsset(filename) {
  const content = readFileSync(new URL(`../static/${filename}`, import.meta.url));
  const version = createHash('sha256').update(content).digest('hex').slice(0, 12);
  return `/assets/${filename}?v=${version}`;
}

const stylesheet = versionedAsset('site.css');
const shareImage = versionedAsset('social.png');
const monogram = versionedAsset('monogram.svg');
const portrait = versionedAsset('abdullah-portrait.webp');
const smallPortrait = versionedAsset('abdullah-portrait-440.webp');

const icons = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon: '<path d="M20.3 15.2A8.5 8.5 0 0 1 8.8 3.7a8.5 8.5 0 1 0 11.5 11.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  agent: '<rect x="8" y="8" width="8" height="8" rx="1.5"/><path d="M12 3v5m0 8v5M3 12h5m8 0h5"/>',
  check: '<path d="M12 3 4.5 6v6c0 4 3 6.8 7.5 9 4.5-2.2 7.5-5 7.5-9V6L12 3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
};

function icon(name) {
  return `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

const link = (label, href, className = '') => `<a${className ? ` class="${className}"` : ''} href="${esc(href)}">${esc(label)}</a>`;
const button = (label, href, kind = 'primary') => link(label, href, `button button--${kind}`);
const tags = (values) => `<ul class="tags" aria-label="Technologies">${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`;
const lines = (values) => `<ul class="lines">${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`;
const brand = () => `<a class="brand" href="/" aria-label="${esc(profile.name)} home"><span aria-hidden="true" class="monogram">${esc(profile.initials)}<i></i></span><span>${esc(profile.name)}</span></a>`;
const status = (value) => `<p class="availability"><span aria-hidden="true"></span>${esc(value)}</p>`;

const navigation = [['Projects', '/projects/'], ['Experience', '/experience/'], ['Research', '/research/'], ['About', '/#about']];

export function layout({title, description, path, body, noindex = false}) {
  const canonical = `${profile.siteUrl}${path}`;
  const fullTitle = path === '/' ? `${profile.name} — AI/ML Engineer` : `${title} — ${profile.name}`;
  const activeLinks = navigation.map(([label, href]) => `<a href="${href}"${path.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const person = JSON.stringify({'@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.siteUrl, jobTitle: profile.role, sameAs: [profile.github, profile.linkedin]}).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f7f3eb">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : ''}
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="${path === '/' ? 'website' : 'article'}">
  <meta property="og:site_name" content="${esc(profile.name)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(profile.siteUrl)}${shareImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(profile.name)} portfolio, AI engineering and intelligent automation">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${monogram}" type="image/svg+xml">
  <link rel="preload" href="/assets/instrument-serif-regular.woff2" as="font" type="font/woff2" crossorigin>
  ${path === '/' ? '<link rel="preload" href="/assets/instrument-serif-italic.woff2" as="font" type="font/woff2" crossorigin>' : ''}
  <link rel="stylesheet" href="${stylesheet}">
  <script src="/assets/theme.js"></script>
  <script src="/assets/site.js" defer></script>
  ${path === '/' ? `<script type="application/ld+json">${person}</script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to main content</a>
  <header class="masthead" id="top">
    <div class="shell masthead__inner">
      ${brand()}
      <button class="menu-button icon-button" type="button" aria-expanded="false" aria-controls="main-navigation" hidden aria-label="Toggle navigation">${icon('menu')}</button>
      <nav id="main-navigation" class="nav" aria-label="Main navigation">${activeLinks}<a class="nav__contact" href="/#contact">Contact</a></nav>
      <button class="icon-button theme-button" type="button" hidden aria-label="Switch to dark theme"><span class="theme-sun">${icon('sun')}</span><span class="theme-moon">${icon('moon')}</span></button>
    </div>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer class="footer"><div class="shell footer__inner">${brand()}<p>AI engineering, automation &amp; evaluation</p><nav aria-label="Footer">${link('GitHub', profile.github)}${link('LinkedIn', profile.linkedin)}${link('Email', email)}<a href="#top">Back to top</a></nav></div></footer>
</body></html>`;
}

function sectionTitle(label, title, description = '') {
  return `<div class="section-heading"><p class="eyebrow">${esc(label)}</p><h2>${esc(title)}</h2>${description ? `<p class="section-deck">${esc(description)}</p>` : ''}</div>`;
}

function experienceList(detailed) {
  const entries = [...experience].sort((a, b) => (a.featuredPriority ?? Number.MAX_SAFE_INTEGER) - (b.featuredPriority ?? Number.MAX_SAFE_INTEGER));
  return `<ol class="timeline">${entries.map(entry => `<li id="${entry.id}"><article class="timeline__entry">
    <div class="timeline__meta">${entry.dates ? `<p>${esc(entry.dates)}</p>` : ''}<p>${esc(entry.location)}</p></div>
    <div class="timeline__body"><p class="organization">${esc(entry.title)}</p><h3>${esc(entry.role)}</h3><p>${esc(entry.description)}</p>
      ${detailed ? lines(entry.responsibilities) + optionalList('Outcomes', entry.outcomes) + evidenceMarkup(entry, true) : ''}${tags(entry.technologies)}
    </div></article></li>`).join('')}</ol>`;
}

function projectRows(items, showcase = false) {
  return `<div class="project-rows${showcase ? ' project-rows--showcase' : ''}">${items.map(project => `<article class="project-row" data-project data-categories="${esc(project.categories.join(' '))}">
    <p class="project-row__meta">${esc(project.status)}</p>
    <div><h3>${link(project.title, project.href ?? projectPath(project))}</h3><p>${esc(project.description)}</p></div>
    <div class="project-row__end">${project.technologies ? tags(project.technologies.slice(0, 3)) : ''}${projectAction(project)}</div>
  </article>`).join('')}</div>`;
}

function projectAction(project) {
  const label = project.href?.startsWith('https:') ? 'Repository' : project.href ? 'Overview' : 'Case study';
  return `<a class="text-link" href="${esc(project.href ?? projectPath(project))}" aria-label="${label} for ${esc(project.title)}">${label}</a>`;
}

function smallEntries(items) {
  return `<dl class="entry-list">${items.map(item => `<div><dt>${esc(item.title)}</dt>${item.detail ? `<dd>${esc(item.detail)}</dd>` : ''}</div>`).join('')}</dl>`;
}

export function home(availableCVs) {
  const name = profile.name.split(' ');
  const surname = name.pop();
  const featureImage = lead.images?.[0];
  return `<section class="hero shell" aria-labelledby="hero-title"><div class="hero__copy">
    <p class="eyebrow hero__label">${esc(profile.role)}</p>
    <h1 id="hero-title">${esc(name.join(' '))} <em>${esc(surname)}</em></h1>
    <p class="hero__statement">${esc(profile.headline.join(' '))}</p>
    <p class="hero__deck">${esc(profile.intro)}</p>
    <div class="actions">${button('Explore selected work', '#work')}${button('View experience', '/experience/', 'secondary')}</div>
    <div class="hero__meta">${status(profile.availability)}<span>${esc(profile.location)}</span></div>
  </div><figure class="hero-portrait">
    <div class="hero-portrait__mat"><div class="hero-portrait__frame"><img src="${portrait}" srcset="${smallPortrait} 440w, ${portrait} 900w" sizes="(max-width: 700px) 35vw, (max-width: 1050px) 37vw, 375px" alt="${esc(profile.name)} in a plaza with a mosque and domed fountain behind him" width="900" height="1125" fetchpriority="high"></div></div>
  </figure></section>
  <div class="focus-band"><div class="shell focus-grid" aria-label="Professional focus">${focus.map((item, index) => `<article class="focus-item">${icon(['agent', 'check', 'layers', 'code'][index])}<div><h2>${link(item.title, `/projects/?focus=${item.filter}`)}</h2><p>${esc(item.description)}</p></div></article>`).join('')}</div></div>
  <section class="shell section" id="experience" aria-labelledby="experience-title">
    <div class="split-heading"><div class="section-heading"><p class="eyebrow">Professional experience</p><h2 id="experience-title">From implementation to validation.</h2></div>${link('Full work history', '/experience/', 'text-link')}</div>
    ${experienceList(false)}
  </section>
  <section class="section section--band" id="work"><div class="shell">
    <div class="split-heading">${sectionTitle('Selected work', 'Engineering case studies', 'Build decisions, technical trade-offs and evidence from the underlying projects.')}${link('Browse project library', '/projects/', 'text-link')}</div>
    <article class="project-feature">
      <div class="project-feature__visual">${featureImage ? `<img src="/assets/${esc(featureImage.small ?? featureImage.file)}" alt="${esc(featureImage.alt)}" width="${featureImage.width}" height="${featureImage.height}" loading="lazy" decoding="async">` : tags(lead.technologies.slice(0, 3))}</div>
      <div class="project-feature__copy"><p class="eyebrow">${esc(categories[lead.categories[0]])}</p><h3>${link(lead.title, projectPath(lead))}</h3><p>${esc(lead.description)}</p>${tags(lead.technologies.slice(0, 2))}${link(`Read the ${lead.title} case study`, projectPath(lead), 'text-link')}</div>
    </article>
    ${projectRows(otherFeatured, true)}
  </div></section>
  <section class="section shell" id="entrepreneurship">
    ${sectionTitle('Entrepreneurship', 'Ventures in development')}
    <div class="story-grid">${ventures.map(item => `<article class="story" id="${item.id}"><p class="eyebrow">${esc(item.status)}</p><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><p>${esc(item.details)}</p>${item.link ? link('View the ARVista repository', item.link, 'text-link') : ''}</article>`).join('')}</div>
  </section>
  <section class="section section--band" id="research"><div class="shell research-preview">
    ${sectionTitle('Research', 'How should an AI agent decide what it may do?')}
    <div><p>${esc(researchProjects[0].abstract)}</p>${tags(['Tool authorization', 'Execution-based evaluation', 'Synthetic records'])}${link('Explore research', '/research/', 'text-link')}</div>
  </div></section>
  <section class="section shell" id="skills">${sectionTitle('Technical competencies', 'Tools and methods')}
    <div class="skills-grid">${skills.map(skill => `<article><h3>${esc(skill.title)}</h3>${tags(skill.tools)}</article>`).join('')}</div>
  </section>
  <section class="section section--band" id="social-impact"><div class="shell research-preview">
    ${sectionTitle('Social impact', 'Technology for social impact')}
    <div><h3>${esc(socialImpact.title)}</h3><p>${esc(socialImpact.description)}</p></div>
  </div></section>
  <section class="section shell" id="about">${sectionTitle('Education & international experience', 'Computer science across two campuses', profile.academicStatus)}
    <div class="story-grid">${education.map(item => `<article class="story"><p class="eyebrow">${esc(item.dates)}</p><h3>${esc(item.title)}</h3><p>${esc(item.field)}</p><p>${esc(item.location)}</p></article>`).join('')}</div>
  </section>
  <section class="section section--band" id="campus-leadership" aria-labelledby="campus-leadership-title"><div class="shell">
    <div class="section-heading"><h2 id="campus-leadership-title">Campus leadership</h2></div>
    <div class="story-grid">${campusAmbassadors.map(item => `<article class="story campus-role">
      <div class="campus-role__meta"><p class="eyebrow">${esc(item.role)}</p><span>${esc(item.status)}</span></div>
      <h3>${esc(item.event)}</h3><p>${esc(item.organization)}</p>
      ${item.achievement ? `<p class="campus-role__achievement"><strong>${esc(item.achievement)}</strong></p>` : ''}
      <p>${esc(item.description)}</p>${link(item.sourceLabel, item.sourceUrl, 'text-link')}
    </article>`).join('')}</div>
  </div></section>
  <section class="section shell" id="leadership" aria-labelledby="leadership-title">
    <div class="section-heading"><h2 id="leadership-title">Student society leadership</h2></div>
    <div class="story-grid leadership-grid">${leadership.map(item => `<article class="story">
      <p class="eyebrow">${esc(item.role)}</p><h3>${esc(item.organization)}</h3><p>${esc(item.description)}</p>
    </article>`).join('')}</div>
  </section>
  <section class="section section--band" id="achievements"><div class="shell">${sectionTitle('Recognition', 'Achievements & training')}
    <div class="story-grid"><article><h3>Achievements</h3>${smallEntries(recognition)}</article><article><h3>Certifications</h3>${smallEntries(certifications)}</article></div>
  </div></section>
  <section class="contact section" id="contact" tabindex="-1"><div class="shell contact__inner"><div>
    ${sectionTitle('Contact', 'Let’s talk about your team.')}
    ${status(profile.availability)}<p>Interested in agentic AI, automation, AI quality and evaluation, applied machine learning, and AI-integrated software roles.</p>
    <div class="actions">${button('Email Abdullah', email)}${button('Connect on LinkedIn', profile.linkedin, 'secondary')}</div>
  </div><address><a href="${esc(email)}">${esc(profile.email)}</a><a href="${esc(tel)}">${esc(profile.phone)}</a><span>${esc(profile.location)}</span></address></div>
  ${availableCVs.length ? `<div class="shell cv-list"><h3>Download a CV</h3><ul>${availableCVs.map(cv => `<li><a href="/cv/${esc(cv.file)}" download>${esc(cv.title)} (PDF)</a></li>`).join('')}</ul></div>` : ''}
  </section>`;
}

function pageIntro(label, title, description, breadcrumb = '') {
  return `<div class="page-intro">${breadcrumb}<p class="eyebrow">${esc(label)}</p><h1>${esc(title)}</h1><p class="page-deck">${esc(description)}</p></div>`;
}

export function experiencePage() {
  return `<div class="shell subpage">${pageIntro('Professional experience', 'Engineering and validating AI workflows.', 'Experience across agentic AI, client automation, applied machine learning and technical project delivery.')}
    <section class="subsection" aria-label="Work history"><h2>Work history</h2>${experienceList(true)}</section>
    <nav class="page-end" aria-label="Next steps">${link('Explore engineering projects', '/projects/', 'text-link')}${link('Campus leadership', '/#campus-leadership', 'text-link')}${link('Get in touch', '/#contact', 'text-link')}</nav></div>`;
}

export function libraryPage() {
  return `<div class="shell subpage">${pageIntro('Project library', 'Explore the engineering work.', 'Find case studies, prototypes and research by discipline.')}
    <div class="filters" data-filters hidden><label for="project-focus">Filter by discipline</label><select id="project-focus"><option value="all">All disciplines</option>${Object.entries(categories).map(([id, label]) => `<option value="${id}">${esc(label)}</option>`).join('')}</select><p data-filter-status role="status" aria-live="polite"></p></div>
    <section class="subsection" data-project-group><h2>Featured case studies</h2>${projectRows(featured)}</section>
    <section class="subsection" data-project-group><h2>Additional work</h2>${projectRows([...projects.filter(p => !p.featuredPriority), ...additionalProjects])}</section>
    <section class="subsection" data-foundations><h2>Foundational work</h2>${smallEntries(foundations)}<div class="actions">${foundations.map(item => link(item.title, item.href, 'text-link')).join('')}</div></section>
  </div>`;
}

function diagram(project) {
  return `<figure class="architecture"><figcaption>System flow · ${esc(project.title)}</figcaption><ol>${project.architecture.map(([name, detail]) => `<li><strong>${esc(name)}</strong><span>${esc(detail)}</span></li>`).join('')}</ol>${project.architectureNote ? `<p>${esc(project.architectureNote)}</p>` : ''}</figure>`;
}

function evidenceImage(item) {
  const responsive = item.small ? ` srcset="/assets/${esc(item.small)} 640w, /assets/${esc(item.file)} ${item.width}w" sizes="(max-width: 700px) calc(100vw - 40px), 850px"` : '';
  return `<figure class="evidence-image"><a href="/assets/${esc(item.file)}"><img src="/assets/${esc(item.file)}"${responsive} width="${item.width}" height="${item.height}" alt="${esc(item.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(item.caption)}</figcaption></figure>`;
}

function evidenceMarkup(record, includePrimaryLinks = false) {
  const links = [...(record.evidence ?? [])];
  if (includePrimaryLinks && record.repository) links.unshift(['Repository', record.repository]);
  if (includePrimaryLinks && record.demo) links.unshift(['Demo', record.demo]);
  return (record.images ?? []).map(evidenceImage).join('') + (links.length ? `<ul class="evidence-links">${links.map(([label, href]) => `<li>${link(label, href, 'text-link')}</li>`).join('')}</ul>` : '');
}

function optionalList(title, list) {
  return list?.length ? `<p><strong>${esc(title)}</strong></p>${lines(list)}` : '';
}

function benchmarkMarkup(benchmark) {
  if (!benchmark) return '';
  const metrics = benchmark.metrics.map(([value, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('');
  const rows = benchmark.rows.map(([model, accuracy]) => `<tr><th scope="row">${esc(model)}</th><td>${esc(accuracy)}</td></tr>`).join('');
  return `<dl class="benchmark-metrics">${metrics}</dl>
    <table class="benchmark-table"><caption>${esc(benchmark.caption)}</caption>
    <thead><tr><th scope="col">Model</th><th scope="col">Accuracy</th></tr></thead><tbody>${rows}</tbody></table>`;
}

const detail = (title, body, id) => body ? `<section${id ? ` id="${id}"` : ''}><h2>${esc(title)}</h2>${body}</section>` : '';
const paragraph = (copy) => copy ? `<p>${esc(copy)}</p>` : '';

export function casePage(project) {
  return `<article class="shell subpage case">
    ${pageIntro(project.status, project.title, project.description, '<a class="crumb" href="/projects/">Project library</a>')}
    <div class="case-meta"><div><span>Role</span><strong>${esc(project.role)}</strong></div><div><span>Disciplines</span><strong>${esc(project.categories.map(category => categories[category]).join(' · '))}</strong></div>${project.dates ? `<div><span>Dates</span><strong>${esc(project.dates)}</strong></div>` : ''}<div class="actions">${project.repository ? button('View repository', project.repository, 'secondary') : ''}${project.demo ? button('Open demo', project.demo, 'secondary') : ''}</div></div>
    <div class="case-layout"><div class="case-body">
      ${detail('Problem and context', paragraph(project.context), 'problem')}
      ${detail('My contribution', paragraph(project.contribution) + optionalList('Responsibilities', project.responsibilities), 'contribution')}
      ${detail('Architecture', diagram(project), 'architecture')}
      ${detail('Implementation', paragraph(project.implementation), 'implementation')}
      ${detail('Engineering decisions', paragraph(project.tradeoffs), 'decisions')}
      ${detail('Evaluation', paragraph(project.evaluation) + benchmarkMarkup(project.benchmark) + optionalList('Outcomes', project.outcomes), 'evaluation')}
      ${detail('Evidence', evidenceMarkup(project), 'evidence')}
      ${detail('Limitations', paragraph(project.limitations), 'limitations')}
      ${detail('Next steps', paragraph(project.nextSteps), 'next')}
    </div><aside class="case-aside"><h2>Technology stack</h2>${tags(project.technologies)}</aside></div>
    <nav class="page-end" aria-label="Project navigation">${link('All projects', '/projects/', 'text-link')}${link('Contact Abdullah', '/#contact', 'text-link')}</nav>
  </article>`;
}

export function researchIndex() {
  return `<div class="shell subpage">${pageIntro('Research', 'Evaluation, reliability and applied AI.', 'I’m interested in how AI systems interpret requirements, use tools and behave under test.')}
    <section class="subsection"><h2>Research in development</h2><div class="story-grid">${researchProjects.map(project => `<article class="story"><p class="eyebrow">${esc(project.status)}</p><h3>${link(project.title, researchPath(project))}</h3><p>${esc(project.abstract)}</p>${link('Read the research proposal', researchPath(project), 'text-link')}</article>`).join('')}<article class="story"><p class="eyebrow">Related engineering</p><h3>Forecasting and local models</h3><p>Requirement elicitation, structured extraction and comparisons across model variants.</p><div class="research-links">${link('Forecasting Assistant', '/projects/forecasting-assistant/', 'text-link')}${link('Local SLM Lab', '/projects/slm-lab/', 'text-link')}</div></article></div></section>
    <section class="subsection"><h2>Research interests</h2>${tags(researchAreas)}</section></div>`;
}

export function researchPage(project) {
  return `<article class="shell subpage case">${pageIntro(project.status, project.title, project.abstract, '<a class="crumb" href="/research/">Research</a>')}
    <div class="research-body case-body">
    ${detail('Methodology', paragraph(project.methodology))}
    ${detail('Experimental dimensions', `<dl class="entry-list">${project.dimensions.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`)}
    ${detail('Planned experiments', lines(project.experiments))}
    ${detail('Results', paragraph(project.results))}
    ${detail('References', project.citations.length ? `<ul class="evidence-links">${project.citations.map(([label, href]) => `<li>${link(label, href, 'text-link')}</li>`).join('')}</ul>` : '')}
    </div><nav class="page-end" aria-label="Research navigation">${link('All research', '/research/', 'text-link')}</nav></article>`;
}
