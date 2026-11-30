import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images');
const SRC_DIR = path.join(ROOT, 'src');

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
  const imageFiles = await walk(PUBLIC_IMAGES);
  const nonAllowed = imageFiles.filter((f) => !/\.(webp|svg)$/i.test(f));
  if (nonAllowed.length > 0) {
    console.error('Disallowed non-webp/svg files inside public/images/:', nonAllowed);
    process.exit(1);
  }

  const srcFiles = (await walk(SRC_DIR)).filter((f) => /\.(ts|tsx|css)$/.test(f));
  const missingRefs = [];

  for (const file of srcFiles) {
    const content = await fs.readFile(file, 'utf8');
    const matches = content.matchAll(/\/images\/[a-zA-Z0-9/_-]+\.(?:webp|svg)/g);
    for (const match of matches) {
      const rel = match[0];
      const diskPath = path.join(ROOT, 'public', rel.replace(/^\/+/, ''));
      try {
        await fs.access(diskPath);
      } catch {
        missingRefs.push({ file: path.relative(ROOT, file), ref: rel });
      }
    }
  }

  if (missingRefs.length > 0) {
    console.error('Broken /images/ references found in src/:', missingRefs);
    process.exit(1);
  }

  console.log(`Audit assets PASS: ${imageFiles.length} valid .webp/.svg files, 0 broken references.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
