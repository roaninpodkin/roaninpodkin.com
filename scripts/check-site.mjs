// Checks the built site in dist/: every page has a title, a description, a
// canonical and exactly one h1, structured data parses, and every internal
// link points at a page that exists. Run after `npm run build`.
//
// On a preview build (SITE_BASE set), it also reports internal links that are
// missing the preview prefix, which is what a forgotten href() looks like.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const content = fileURLToPath(new URL('../src/content/', import.meta.url));
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
const skip = [/^\/google[a-z0-9]+\.html$/];

/** @param {string} dir @param {string} ext @returns {string[]} */
const walk = (dir, ext) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path, ext) : path.endsWith(ext) ? [path] : [];
  });

/** @param {string} path A path inside the built site, without the base. */
const exists = (path) => {
  const file = join(root, decodeURIComponent(path || '/'));
  return (existsSync(file) && statSync(file).isFile()) || existsSync(join(file, 'index.html'));
};

// Root-relative links written in markdown have no base at build time. The page
// adds it in the browser on preview builds, so those are allowed to lack it.
const fromMarkdown = new Set(
  walk(content, '.md').flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1]),
  ),
);

/** @type {string[]} */
const problems = [];
let pages = 0;
for (const file of walk(root, '.html')) {
  const url = '/' + relative(root, file).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  if (skip.some((re) => re.test(url)) || html.includes('http-equiv="refresh"')) continue;
  pages += 1;
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
    } catch {
      problems.push(`${url}: structured data does not parse`);
    }
  }
  // Scripts can hold markup in strings. Check only what the page itself renders.
  const page = html.replace(/<script[\s\S]*?<\/script>/g, '');
  const noindex = /<meta name="robots" content="noindex/.test(page);
  const title = /<title>([^<]*)<\/title>/.exec(page)?.[1] ?? '';
  const description = /<meta name="description" content="([^"]*)"/.exec(page)?.[1] ?? '';
  const h1 = page.match(/<h1[\s>]/g)?.length ?? 0;
  if (!title) problems.push(`${url}: no title`);
  if (h1 !== 1) problems.push(`${url}: ${h1} h1 elements`);
  if (!noindex) {
    if (description.length < 50)
      problems.push(`${url}: description is ${description.length} characters`);
    if (!/<link rel="canonical" href="https:\/\/roaninpodkin\.com\//.test(page))
      problems.push(`${url}: no canonical`);
  }
  for (const link of page.matchAll(/<a\s[^>]*?href=(["'])(.*?)\1/g)) {
    const to = link[2].replace(/&amp;/g, '&');
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(to) || to === '') continue;
    // Resolve relative links against the page's own address.
    const path = new URL(to, `https://site.invalid${base}${url}`).pathname;
    if (base && !(path === base || path.startsWith(base + '/'))) {
      if (!fromMarkdown.has(path)) problems.push(`${url}: link to ${path} is missing ${base}`);
      else if (!exists(path)) problems.push(`${url}: broken link to ${path}`);
      continue;
    }
    if (!exists(path.slice(base.length))) problems.push(`${url}: broken link to ${path}`);
  }
  if (/<img(?![^>]*\salt[\s=>])[^>]*>/.test(page))
    problems.push(`${url}: an image has no alt attribute`);
}

if (pages === 0) problems.push('dist/ has no pages. Run `npm run build` first.');
if (problems.length) {
  console.error(`${problems.length} problem(s) in ${pages} pages:\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`Site check passed: ${pages} pages.`);
