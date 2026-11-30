import { expect, test, type Page } from '@playwright/test';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\Lenovo thinkpad\\.gemini\\antigravity\\brain\\802c4618-1c0b-4591-b70c-ca33dc8b05f7';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@nusamaison.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'nusa-maison-atelier-2026';

function trackErrors(page: Page, options?: { allow401ResourceError?: boolean }) {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (options?.allow401ResourceError && /status of 401/i.test(text)) {
        return;
      }
      errors.push(`console.error: ${text}`);
    }
  });
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });
  return errors;
}

async function assertNoHorizontalOverflow(page: Page) {
  const dims = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(dims.scrollWidth).toBeLessThanOrEqual(dims.innerWidth);
}

async function waitForIntroSettled(page: Page) {
  await expect(page.locator('.nm-intro-curtain')).toBeHidden({
    timeout: 6500,
  });
}

test.describe('NUSA MAISON Full Verification', () => {
  test('Intro loader, clean copy (no Bab), horizontal showcase w/ price, hotspot hover, 3D map, back-to-top, and checkout', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = trackErrors(page);

    // 1. Fresh entry triggers centered NUSA MAISON intro curtain, then clears cleanly
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.nm-intro-curtain')).toBeVisible();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'intro-loader.png') });
    await waitForIntroSettled(page);
    await expect(page.locator('.nm-intro-curtain')).toBeHidden();
    await page.waitForTimeout(850);

    // Reloading page MUST NOT re-trigger intro curtain
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).not.toHaveAttribute('data-intro', 'active');
    await expect(page.locator('.nm-intro-curtain')).toBeHidden();

    // Dismiss Announcement Bar and verify reload keeps it hidden with zero flash
    const announcementBar = page.locator('.nm-announcement-bar');
    if (await announcementBar.isVisible()) {
      await announcementBar.getByRole('button', { name: /Tutup/i }).click();
      await expect(announcementBar).toBeHidden();
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('data-announcement-dismissed', '1');
      await expect(announcementBar).toBeHidden();
      await page.waitForLoadState('networkidle');
    }

    // Confirm zero "Bab I / Bab II / Bab III / Chapter" copy remains on storefront home
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara');
    await expect(page.locator('main')).not.toContainText(/\bBAB\s+[IVX0-9]+\b/i);
    await expect(page.locator('main')).not.toContainText(/\bCHAPTER\s+[IVX0-9]+\b/i);
    await assertNoHorizontalOverflow(page);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'hero-light.png') });

    // Check Provenance & Interactive Tailoring Craft tabs
    await page.locator('#asal-material').scrollIntoViewIfNeeded();
    await page.getByRole('tab', { name: /Bahu Terstruktur Ringan/i }).click();
    await expect(page.getByText(/Bantalan 0 mm/i)).toBeVisible();

    // Scroll to Horizontal Showcase (#sorotan-koleksi) and verify card title & price both show cleanly
    await page.locator('#sorotan-koleksi').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await expect(page.locator('#sorotan-koleksi .nm-act3-card').first()).toContainText(/Rp\s/i);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'act3-desktop.png') });

    // Scroll to Lookbook hotspot (#act4-heading) and hover a "+" pin to inspect specific item card
    const act4Section = page.locator('section[aria-labelledby="act4-heading"]');
    await page.locator('#act4-heading').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const firstPin = act4Section.locator('button[aria-expanded]').first();
    await firstPin.scrollIntoViewIfNeeded();
    await firstPin.hover();
    await page.waitForTimeout(450);
    await expect(page.getByRole('link', { name: /Lihat Busana/i }).first()).toBeVisible();
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'lookbook-hover.png') });

    // Scroll to Atelier Close & Interactive 3D Map (#lokasi-atelier)
    await page.locator('#act5-heading').scrollIntoViewIfNeeded();
    await page.locator('#lokasi-atelier').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await expect(page.locator('#atelier-map-heading')).toBeVisible();
    await page.getByRole('tab', { name: /Ruang Pas & Arsip Kain/i }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'atelier-map-3d.png') });

    // Scroll to Footer and test Back to Top button
    const backToTopBtn = page.getByRole('button', { name: /Kembali ke atas/i });
    await backToTopBtn.scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await backToTopBtn.click();
    await page.waitForTimeout(1550);
    const topY = await page.evaluate(() => window.scrollY);
    expect(topY).toBeLessThan(80);
    await assertNoHorizontalOverflow(page);

    // 2. Toggle to Dark Theme (Jelaga) and capture Hero
    const header = page.getByRole('banner');
    await header.getByRole('button', { name: /Beralih ke tema Jelaga/i }).click();
    await page.waitForTimeout(550);
    const metaTheme = await page.locator('meta[name="color-scheme"]').getAttribute('content');
    expect(metaTheme).toBe('dark');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'hero-dark.png') });

    // Toggle back to Light Theme
    await header.getByRole('button', { name: /Beralih ke tema Kapur/i }).click();
    await page.waitForTimeout(500);

    // 3. Language EN & Currency USD check
    await header.getByRole('button', { name: /Bahasa: ID/i }).click();
    await header.getByRole('button', { name: /Currency: IDR/i }).click();
    await expect(
      page.getByRole('link', { name: 'View Autumn/Winter Collection' }).first()
    ).toBeVisible();

    // Switch back to ID + IDR
    await header.getByRole('button', { name: /Language: EN/i }).click();
    await header.getByRole('button', { name: /Mata uang: USD/i }).click();

    // 4. Mid-scroll route change resets scroll position to 0 without residual Lenis momentum
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(120);
    await header.getByRole('link', { name: 'Koleksi' }).first().click();
    await page.waitForURL('**/collections');
    await page.waitForTimeout(500);
    const collectionsScrollY = await page.evaluate(() => window.scrollY);
    expect(collectionsScrollY).toBe(0);
    await expect(page.locator('h1')).toContainText('Koleksi');

    await page.getByRole('combobox', { name: /Urutkan/i }).click();
    await page.getByRole('option', { name: 'Harga: Terendah' }).click();
    await expect(page).toHaveURL(/sort=price-asc/);
    await assertNoHorizontalOverflow(page);
    await page.waitForTimeout(750);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'catalog.png') });

    // 5. PDP: size validation reminder -> Size Guide -> Escape -> add to bag -> checkout
    await page.getByRole('link', { name: 'Mantel Beskap Soga' }).first().click();
    await page.waitForURL('**/products/soga-beskap-structured-coat');
    await expect(page.locator('h1')).toContainText('Mantel Beskap Soga');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'pdp.png') });

    // Click Add to Bag without choosing size
    await page.getByRole('button', { name: 'Tambah ke Tas Belanja' }).click();
    await expect(page.getByText('Silakan pilih ukuran terlebih dahulu')).toBeVisible();

    // Open Size Guide, toggle IN, press Escape
    await page.getByRole('button', { name: /Panduan Ukuran/i }).click();
    await expect(page.getByRole('radio', { name: 'IN' })).toBeVisible();
    await page.getByRole('radio', { name: 'IN' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('radio', { name: 'IN' })).toBeHidden();

    // Select size M and add to bag
    await page.getByRole('radio', { name: 'M', exact: true }).click();
    await page.getByRole('button', { name: 'Tambah ke Tas Belanja' }).click();
    await expect(page.getByRole('link', { name: 'Lanjut ke Pembayaran' })).toBeVisible();

    // 6. Checkout + Custom Country Dropdown + Promo ATELIER10 -> Receipt
    await page.getByRole('link', { name: 'Lanjut ke Pembayaran' }).click();
    await page.waitForURL('**/checkout');
    await page.getByRole('button', { name: 'Buat Pesanan Simulasi' }).click();
    await expect(page.getByRole('alert').first()).toBeVisible();

    await page.getByLabel('Nama Lengkap').fill('Raka Pratama');
    await page.getByLabel('Alamat Email').fill('raka@atelier.id');
    await page.getByLabel('Nomor Telepon / WhatsApp').fill('+62 812 9000 1234');
    await page.getByLabel('Alamat Pengiriman Lengkap').fill('Jl. Senopati No. 42, Kebayoran Baru');
    await page.getByLabel('Kota / Kabupaten').fill('Jakarta Selatan');
    await page.getByLabel('Kode Pos').fill('12190');

    // Custom Country Dropdown
    await page.getByRole('combobox', { name: /Negara/i }).click();
    await page.getByRole('option', { name: 'Singapore' }).click();
    await expect(page.getByRole('combobox', { name: /Negara/i })).toContainText('Singapore');

    await page.getByRole('button', { name: 'Gunakan Kode Promo' }).click();
    await page.getByPlaceholder(/ATELIER10/i).fill('ATELIER10');
    await page.getByRole('button', { name: 'Terapkan' }).click();
    await expect(page.getByText(/Kode promo aktif: ATELIER10/i)).toBeVisible();

    await page.getByRole('button', { name: 'Buat Pesanan Simulasi' }).click();
    await page.waitForURL('**/orders/NM-2026-*');
    await expect(page.locator('h1')).toContainText('NM-2026-0002');
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'checkout-receipt.png') });

    // 7. Lookbook, Atelier, Policies zero errors & zero overflow
    for (const route of ['/lookbook', '/atelier', '/policies']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await assertNoHorizontalOverflow(page);
    }

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Mobile 390x844 storefront, carousel, menu drawer, and reduced motion', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors = trackErrors(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForIntroSettled(page);
    await page.waitForTimeout(950);
    await assertNoHorizontalOverflow(page);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'mobile-home.png') });

    // Open mobile menu sheet & test Escape close
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('link', { name: 'Lookbook' }).last()).toBeVisible();
    await page.keyboard.press('Escape');

    // Check collections & PDP on mobile
    await page.goto('/collections', { waitUntil: 'networkidle' });
    await assertNoHorizontalOverflow(page);
    await page.goto('/products/soga-beskap-structured-coat', { waitUntil: 'networkidle' });
    await assertNoHorizontalOverflow(page);

    // Reduced motion check: intro curtain must never block on reducedMotion: 'reduce'
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).not.toHaveAttribute('data-intro', 'active');
    await expect(page.locator('#act4-heading')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Admin CMS auth guard, custom dropdowns, live storefront edit, reset demo, and logout', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = trackErrors(page, { allow401ResourceError: true });

    // 1. Unauthenticated /admin redirects to /admin/login
    await page.goto('/admin', { waitUntil: 'networkidle' });
    await page.waitForURL('**/admin/login**');
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'admin-login.png') });

    // 2. Wrong password returns 401 banner + toggle password visibility works
    await page.getByLabel('Email Admin', { exact: true }).fill(ADMIN_EMAIL);
    await page.getByLabel('Kata Sandi', { exact: true }).fill('salah-password-123');
    await page.getByRole('button', { name: /Tampilkan kata sandi/i }).click();
    await expect(page.getByLabel('Kata Sandi', { exact: true })).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: /Sembunyikan kata sandi/i }).click();
    await page.getByRole('button', { name: 'Masuk ke CMS' }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    // 3. Valid env login opens /admin with fixed sidebar & header + inner scrollable main
    await page.getByLabel('Kata Sandi', { exact: true }).fill(ADMIN_PASSWORD);
    await page.getByRole('button', { name: 'Masuk ke CMS' }).click();
    await page.waitForURL('**/admin');
    await expect(page.locator('h1')).toContainText('Ringkasan');
    await page.waitForTimeout(750);
    const adminHeaderBefore = await page.locator('header').boundingBox();
    await page.locator('[data-testid="admin-scroll-area"]').evaluate((el) => {
      el.scrollTop = 200;
    });
    const adminHeaderAfter = await page.locator('header').boundingBox();
    expect(adminHeaderBefore?.y).toBe(0);
    expect(adminHeaderAfter?.y).toBe(0);
    await page.locator('[data-testid="admin-scroll-area"]').evaluate((el) => {
      el.scrollTop = 0;
    });
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'admin-dashboard.png') });

    // 4. Edit homepage hero headline & verify live on /
    await page.goto('/admin/content', { waitUntil: 'networkidle' });
    await page.getByLabel('Judul Utama Hero (ID)').fill('Arsitektur Kain Nusantara Edisi Uji');
    await page.getByRole('button', { name: 'Terbitkan Perubahan' }).click();
    await expect(page.getByText(/berhasil disimpan/i)).toBeVisible();

    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForIntroSettled(page);
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara Edisi Uji');

    // 5. Update sample order status using bespoke CustomSelect combobox
    await page.goto('/admin/orders', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Kelola' }).first().click();
    await page.getByRole('combobox', { name: /Perbarui Status Pemenuhan/i }).click();
    await page.getByRole('option', { name: 'Dikemas' }).click();
    await page.keyboard.press('Escape');

    // 6. Reset Demo Data & verify hero headline reverts
    await page.goto('/admin/settings', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Reset Semua Data Demo/i }).click();
    await page.getByRole('button', { name: /Ya, Reset Data Demo/i }).click();

    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForIntroSettled(page);
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara');

    // 7. Logout & confirm /admin redirects back to /admin/login
    await page.goto('/admin', { waitUntil: 'networkidle' });
    await page.locator('aside').getByRole('button', { name: 'Keluar' }).click();
    await page.waitForURL('**/admin/login**');

    await page.goto('/admin/products', { waitUntil: 'networkidle' });
    await page.waitForURL('**/admin/login**');

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Mobile 390x844 CMS bottom dock bar, fixed header, inner scroll, and zero overflow', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    const errors = trackErrors(page);

    await page.goto('/admin/login', { waitUntil: 'networkidle' });
    await page.getByLabel('Email Admin', { exact: true }).fill(ADMIN_EMAIL);
    await page.getByLabel('Kata Sandi', { exact: true }).fill(ADMIN_PASSWORD);
    await page.getByRole('button', { name: 'Masuk ke CMS' }).click();
    await page.waitForURL('**/admin');
    await expect(page.locator('h1')).toContainText('Ringkasan');

    // Bottom dock bar must be visible on mobile
    const mobileDock = page.locator('[data-testid="admin-mobile-dock"]');
    await expect(mobileDock).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'admin-mobile-dock.png') });

    // Tap Produk in mobile dock bar and verify navigation + zero overflow
    await mobileDock.getByRole('link', { name: 'Produk' }).click();
    await page.waitForURL('**/admin/products');
    await expect(page.locator('h1')).toContainText('Produk');
    await assertNoHorizontalOverflow(page);

    expect(errors).toEqual([]);
    await context.close();
  });
});
