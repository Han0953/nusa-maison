import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');

const FORBIDDEN_PATTERNS = [
  { label: 'Em dash (U+2014)', regex: /\u2014/g },
  { label: 'AI buzzword: elevate', regex: /(?<!(?:bg|color)-)\belevate[sd]?\b/gi },
  { label: 'AI buzzword: seamless', regex: /\bseamless(?:ly)?\b/gi },
  { label: 'AI buzzword: effortless', regex: /\beffortless(?:ly)?\b/gi },
  { label: 'AI buzzword: revolutionary', regex: /\brevolutionary\b/gi },
  { label: 'AI buzzword: cutting-edge', regex: /\bcutting-edge\b/gi },
  { label: 'AI buzzword: next-generation', regex: /\bnext-generation\b/gi },
  { label: 'AI buzzword: timeless elegance', regex: /\btimeless elegance\b/gi },
  { label: 'AI buzzword: curated perfection', regex: /\bcurated perfection\b/gi },
  { label: 'AI buzzword: game-changer', regex: /\bgame-changer\b/gi },
  { label: 'AI buzzword: revolusioner', regex: /\brevolusioner\b/gi },
  { label: 'AI buzzword: tanpa batas', regex: /\btanpa batas\b/gi },
  { label: 'Generic CTA: Explore', regex: /\bExplore\b/g },
  { label: 'Generic CTA: Discover', regex: /\bDiscover\b/g },
  { label: 'Generic CTA: Get Started', regex: /\bGet Started\b/gi },
  { label: 'Generic CTA: Learn More', regex: /\bLearn More\b/gi },
  { label: 'Generic CTA: Jelajahi', regex: /\bJelajahi\b/gi },
  { label: 'Generic CTA: Temukan', regex: /\bTemukan\b/gi },
  { label: 'Generic CTA: Mulai Sekarang', regex: /\bMulai Sekarang\b/gi },
  { label: 'Generic CTA: Pelajari Lebih Lanjut', regex: /\bPelajari Lebih Lanjut\b/gi },
  { label: 'Fake placeholder: John Doe', regex: /\bJohn Doe\b/gi },
];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const files = (await walk(SRC_DIR)).filter((f) => /\.(ts|tsx|css)$/.test(f));
  const violations = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf8');
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      for (const rule of FORBIDDEN_PATTERNS) {
        if (rule.regex.test(line)) {
          violations.push({
            file: path.relative(ROOT, file),
            line: idx + 1,
            rule: rule.label,
            snippet: line.trim().slice(0, 120),
          });
        }
        rule.regex.lastIndex = 0;
      }
    });
  }

  if (violations.length > 0) {
    console.error('Copy audit violations found:', violations);
    process.exit(1);
  }

  console.log(`Audit copy PASS: scanned ${files.length} files, 0 em dashes and 0 forbidden phrases.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
