import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const STAGING_DIR = path.join(ROOT, '.asset-staging');
const PUBLIC_IMAGES_DIR = path.join(ROOT, 'public', 'images');

const PRESETS = {
  heroDesktop: { width: 1920, height: 1200, targetKb: 220 },
  heroMobile: { width: 900, height: 1200, targetKb: 130 },
  editorial: { width: 1440, height: 1080, targetKb: 160 },
  product: { width: 960, height: 1280, targetKb: 110 },
  lookbook: { width: 1280, height: 1600, targetKb: 170 },
};

function resolveDestination(filename) {
  const stem = path.basename(filename, path.extname(filename));
  if (stem === 'hero-aw26-desktop') return { folder: 'hero', preset: PRESETS.heroDesktop, stem };
  if (stem === 'hero-aw26-mobile') return { folder: 'hero', preset: PRESETS.heroMobile, stem };
  if (stem.startsWith('cat-')) return { folder: 'categories', preset: PRESETS.product, stem };
  if (stem.startsWith('lookbook-')) return { folder: 'lookbook', preset: PRESETS.lookbook, stem };
  if (stem === 'atelier-close') return { folder: 'editorial', preset: PRESETS.heroDesktop, stem };
  if (stem.startsWith('provenance-')) return { folder: 'editorial', preset: PRESETS.editorial, stem };
  if (stem.startsWith('atelier-') || stem.startsWith('hero-fabric')) {
    return { folder: 'editorial', preset: PRESETS.product, stem };
  }
  return { folder: 'products', preset: PRESETS.product, stem };
}

async function run() {
  try {
    await fs.access(STAGING_DIR);
  } catch {
    console.log('No .asset-staging/ folder found. Checking public/images/ for non-WebP raster files...');
    const entries = await fs.readdir(PUBLIC_IMAGES_DIR, { recursive: true });
    const stray = entries.filter((f) => /\.(png|jpe?g)$/i.test(f));
    if (stray.length > 0) {
      console.error('Found unconverted raster files in public/images/:', stray);
      process.exit(1);
    }
    console.log('All raster assets in public/images/ are already optimized .webp.');
    return;
  }

  const files = await fs.readdir(STAGING_DIR);
  const sources = files.filter((f) => /\.(png|jpe?g)$/i.test(f));

  if (sources.length === 0) {
    console.log('No PNG/JPG files in .asset-staging/ to convert.');
    return;
  }

  for (const file of sources) {
    const { folder, preset, stem } = resolveDestination(file);
    const inputPath = path.join(STAGING_DIR, file);
    const outDir = path.join(PUBLIC_IMAGES_DIR, folder);
    await fs.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, `${stem}.webp`);

    await sharp(inputPath)
      .rotate()
      .resize(preset.width, preset.height, { fit: 'cover', position: 'attention' })
      .webp({ quality: 82, effort: 6, smartSubsample: true })
      .toFile(outPath);

    const stat = await fs.stat(outPath);
    const kb = (stat.size / 1024).toFixed(1);
    console.log(`Converted ${file} -> public/images/${folder}/${stem}.webp (${kb} KB)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
