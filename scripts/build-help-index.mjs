// Cuts the guides into sections and writes them to static/aria-help.json, which the site serves at
// /aria-help.json. ARIA (the assistant inside Atomik) searches it to answer "how do I..." questions, so she
// always answers from what members can read here. Runs before every build (npm run build); nothing to maintain
// by hand. A section = one ## or ### heading and its text. English only: `url_es` links the Spanish page.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://docs.atomiktrading.io';
const MAX_CHARS = 4000;

const files = [
  ['docs/intro.md', 'intro'],
  ...readdirSync(join(ROOT, 'docs/guides'))
    .filter((f) => /\.mdx?$/.test(f))
    .sort()
    .map((f) => [`docs/guides/${f}`, `guides/${f.replace(/\.mdx?$/, '')}`]),
];

const plain = (s) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links -> their text
    .replace(/^:::.*$/gm, '')
    .replace(/<[^>\n]+>/g, '')
    .replace(/\*\*|`{3}\w*/g, '')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

// The ids Docusaurus gives headings (github-slugger): lower case, punctuation out, spaces to dashes.
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');

export function sectionsOf(source, path, hasSpanish) {
  const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const page = (front?.[1].match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1] || path;
  const out = [];
  const seen = {};
  let current = { heading: page, anchor: '', lines: [] };
  let parent = '';
  let fenced = false;
  const close = () => {
    const text = plain(current.lines.join('\n'));
    if (text) {
      out.push({
        page,
        heading: current.heading,
        url: `${SITE}/${path}${current.anchor}`,
        ...(hasSpanish ? { url_es: `${SITE}/es/${path}` } : {}),
        text: text.slice(0, MAX_CHARS),
      });
    }
  };
  for (const line of source.slice(front ? front[0].length : 0).split(/\r?\n/)) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const h = !fenced && line.match(/^(#{1,3})\s+(.+?)\s*(?:\{#([\w-]+)\})?\s*$/);
    if (!h) {
      current.lines.push(line);
      continue;
    }
    const title = plain(h[2]).replace(/`/g, '');
    const base = h[3] || slug(title);
    const n = (seen[base] = (seen[base] ?? -1) + 1);
    if (h[1].length === 1) continue; // the page title
    close();
    if (h[1].length === 2) parent = title;
    current = {
      heading: h[1].length === 3 && parent ? `${parent}: ${title}` : title,
      anchor: `#${n ? `${base}-${n}` : base}`,
      lines: [],
    };
  }
  close();
  return out.filter((s) => !/^Next steps$/i.test(s.heading));
}

const sections = files.flatMap(([file, path]) =>
  sectionsOf(
    readFileSync(join(ROOT, file), 'utf8'),
    path,
    existsSync(join(ROOT, 'i18n/es/docusaurus-plugin-content-docs/current', file.replace(/^docs\//, ''))),
  ),
);
if (sections.length < 50) throw new Error(`Only ${sections.length} help sections found: the guides moved?`);
writeFileSync(join(ROOT, 'static/aria-help.json'), JSON.stringify({ version: 1, sections }));
console.log(`aria-help.json: ${sections.length} sections from ${files.length} pages`);
