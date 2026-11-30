// Checks the built site in dist/: every page has a title, a description, a
// canonical and exactly one h1, structured data parses, and every internal
// link points at a page that exists. Run after `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
const skip = [/^\/google[a-z0-9]+\.html$/];

/** @param {string} dir @returns {string[]} */
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
  });

/** @param {string} path */
const exists = (path) => {
  const clean = decodeURIComponent(path.slice(base.length) || '/');
  const file = join(root, clean);
  return (existsSync(file) && statSync(file).isFile()) || existsSync(join(file, 'index.html'));
};

/** @type {string[]} */
const problems = [];
let pages = 0;
for (const file of walk(root)) {
  const url = '/' + relative(root, file).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  if (skip.some((re) => re.test(url)) || html.includes('http-equiv="refresh"')) continue;
  pages += 1;
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (!title) problems.push(`${url}: no title`);
  if (h1 !== 1) problems.push(`${url}: ${h1} h1 elements`);
  if (!noindex) {
    if (description.length < 50)
      problems.push(`${url}: description is ${description.length} characters`);
    if (!/<link rel="canonical" href="https:\/\/roaninpodkin\.com\//.test(html))
      problems.push(`${url}: no canonical`);
  }
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
    } catch {
      problems.push(`${url}: structured data does not parse`);
    }
  }
  for (const link of html.matchAll(/<a\s[^>]*href="(\/[^"#?]*)[^"]*"/g)) {
    if (!link[1].startsWith('//') && link[1].startsWith(base) && !exists(link[1]))
      problems.push(`${url}: broken link to ${link[1]}`);
  }
  if (/<img(?![^>]*\salt[\s=>])[^>]*>/.test(html))
    problems.push(`${url}: an image has no alt attribute`);
}

if (problems.length) {
  console.error(`${problems.length} problem(s) in ${pages} pages:\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`Site check passed: ${pages} pages.`);
