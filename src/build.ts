/**
 * Static site build: renders the single page into dist/index.html and copies public/ assets.
 */

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { focusAreas, links, projects, site, type Project } from "./content/site.ts";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = join(projectRoot, "dist");

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderProject(project: Project, index: number): string {
  const number = String(index + 1).padStart(2, "0");
  const tags = project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
  const title = project.url
    ? `<a href="${project.url}" target="_blank" rel="noopener">${escapeHtml(project.title)} <span aria-hidden="true">↗</span></a>`
    : escapeHtml(project.title);
  return `<li class="project reveal">
      <span class="project-number">${number}</span>
      <div class="project-body">
        <h3>${title}</h3>
        <p>${escapeHtml(project.summary)}</p>
        <ul class="tags">${tags}</ul>
      </div>
      <span class="project-year">${escapeHtml(project.year)}</span>
    </li>`;
}

function renderPage(): string {
  const [firstName, ...rest] = site.name.split(" ");
  const marquee = [...focusAreas, ...focusAreas].map((area) => `<span>${escapeHtml(area)}</span>`).join("");
  const linkList = links
    .map((link) => `<li><a href="${link.url}" target="_blank" rel="noopener">${escapeHtml(link.label)} ↗</a></li>`)
    .join("");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(site.name)} — ${escapeHtml(site.role)}</title>
<meta name="description" content="${escapeHtml(site.tagline)}">
<meta name="theme-color" content="#0d0d0c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,300&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<script src="/site.js" defer></script>
</head>
<body>
<canvas id="field" aria-hidden="true"></canvas>

<header class="topbar">
  <a href="/" class="mark">EC<span>.</span></a>
  <nav>
    <a href="#about">About</a>
    <a href="#work">Work</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main>
  <section class="hero">
    <p class="eyebrow mono">${escapeHtml([site.role, site.location].filter(Boolean).join(" · "))}</p>
    <h1><span class="line">${escapeHtml(firstName)}</span><span class="line italic">${escapeHtml(rest.join(" "))}</span></h1>
    <p class="tagline">${escapeHtml(site.tagline)}</p>
    <a href="#work" class="scroll-cue mono">Scroll <span aria-hidden="true">↓</span></a>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee-track">${marquee}</div></div>

  <section id="about" class="section">
    <h2 class="section-label mono">01 / About</h2>
    <p class="lead reveal">${escapeHtml(site.intro)}</p>
  </section>

  <section id="work" class="section">
    <h2 class="section-label mono">02 / Selected work</h2>
    <ol class="projects">${projects.map(renderProject).join("")}</ol>
  </section>

  <section id="contact" class="section contact">
    <h2 class="section-label mono">03 / Contact</h2>
    <a class="email reveal" href="mailto:${site.email}">${escapeHtml(site.email)}</a>
    <ul class="links mono">${linkList}</ul>
  </section>
</main>

<footer class="footer mono">
  <span>© ${new Date().getFullYear()} ${escapeHtml(site.name)}</span>
  <span>${escapeHtml(site.domain)}</span>
</footer>
</body>
</html>
`;
}

export function build(): void {
  const startedAt = Date.now();
  rmSync(outputDir, { recursive: true, force: true });
  cpSync(join(projectRoot, "public"), outputDir, { recursive: true });
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "index.html"), renderPage());
  console.log(`Built dist/index.html in ${Date.now() - startedAt}ms`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) build();
