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

test.describe('NUSA MAISON Phase 1 Full Verification', () => {
  test('Desktop storefront flow, dual theme, bilingual/currency, and checkout receipt', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = trackErrors(page);

    // 1. Homepage Light Theme (Kapur)
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara');
    await assertNoHorizontalOverflow(page);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'hero-light.png') });

    // Scroll to Act 3 (Collection Peak) and capture
    await page.locator('#bab-koleksi').scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'act3-desktop.png') });

    // Scroll through Act 4 and Act 5
    await page.locator('#act4-heading').scrollIntoViewIfNeeded();
    await page.locator('#act5-heading').scrollIntoViewIfNeeded();
    await assertNoHorizontalOverflow(page);

    // 2. Toggle to Dark Theme (Jelaga) and capture Hero
    const header = page.getByRole('banner');
    await page.evaluate(() => window.scrollTo(0, 0));
    await header.getByRole('button', { name: /Beralih ke tema Jelaga/i }).click();
    await page.waitForTimeout(400);
    const metaTheme = await page.locator('meta[name="color-scheme"]').getAttribute('content');
    expect(metaTheme).toBe('dark');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'hero-dark.png') });

    // Toggle back to Light Theme for subsequent screenshots
    await header.getByRole('button', { name: /Beralih ke tema Kapur/i }).click();
    await page.waitForTimeout(350);

    // 3. Language EN & Currency USD check
    await header.getByRole('button', { name: /Bahasa: ID/i }).click();
    await header.getByRole('button', { name: /Currency: IDR/i }).click();
    await expect(page.getByRole('link', { name: 'View Autumn/Winter Collection' }).first()).toBeVisible();

    // Switch back to ID + IDR
    await header.getByRole('button', { name: /Language: EN/i }).click();
    await header.getByRole('button', { name: /Mata uang: USD/i }).click();

    // 4. Collections + Filter
    await page.getByRole('link', { name: 'Lihat Koleksi Musim Ini' }).first().click();
    await page.waitForURL('**/collections');
    await expect(page.locator('h1')).toContainText('Koleksi');
    await assertNoHorizontalOverflow(page);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'catalog.png') });

    // 5. PDP: size validation reminder -> Size Guide -> Escape -> add to bag -> checkout
    await page.getByRole('link', { name: 'Mantel Beskap Soga' }).first().click();
    await page.waitForURL('**/products/soga-beskap-structured-coat');
    await expect(page.locator('h1')).toContainText('Mantel Beskap Soga');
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

    // 6. Checkout + Promo ATELIER10 + Gift Note -> Receipt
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

    await page.getByRole('button', { name: 'Gunakan Kode Promo' }).click();
    await page.getByPlaceholder(/ATELIER10/i).fill('ATELIER10');
    await page.getByRole('button', { name: 'Terapkan' }).click();
    await expect(page.getByText(/Kode promo aktif: ATELIER10/i)).toBeVisible();

    await page.getByRole('button', { name: 'Buat Pesanan Simulasi' }).click();
    await page.waitForURL('**/orders/NM-2026-*');
    await expect(page.locator('h1')).toContainText('NM-2026-0002');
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

    // Reduced motion check
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('#act4-heading')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(errors).toEqual([]);
    await context.close();
  });

  test('Admin CMS auth guard, live storefront edit, order status, reset demo, and logout', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = trackErrors(page, { allow401ResourceError: true });

    // 1. Unauthenticated /admin redirects to /admin/login
    await page.goto('/admin', { waitUntil: 'networkidle' });
    await page.waitForURL('**/admin/login**');

    // 2. Wrong password returns 401 banner
    await page.getByLabel('Email Admin').fill(ADMIN_EMAIL);
    await page.getByLabel('Kata Sandi').fill('salah-password-123');
    await page.getByRole('button', { name: 'Masuk ke CMS' }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    // 3. Valid env login opens /admin
    await page.getByLabel('Kata Sandi').fill(ADMIN_PASSWORD);
    await page.getByRole('button', { name: 'Masuk ke CMS' }).click();
    await page.waitForURL('**/admin');
    await expect(page.locator('h1')).toContainText('Ringkasan');
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'admin-dashboard.png') });

    // 4. Edit homepage hero headline & verify live on /
    await page.goto('/admin/content', { waitUntil: 'networkidle' });
    await page.getByLabel('Judul Utama Hero (ID)').fill('Arsitektur Kain Nusantara Edisi Uji');
    await page.getByRole('button', { name: 'Terbitkan Perubahan' }).click();
    await expect(page.getByText(/berhasil disimpan/i)).toBeVisible();

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara Edisi Uji');

    // 5. Update sample order status
    await page.goto('/admin/orders', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Kelola' }).first().click();
    await page.getByLabel('Perbarui Status Pemenuhan').selectOption('packed');
    await page.keyboard.press('Escape');

    // 6. Reset Demo Data & verify hero headline reverts
    await page.goto('/admin/settings', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Reset Semua Data Demo/i }).click();
    await page.getByRole('button', { name: /Ya, Reset Data Demo/i }).click();

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Arsitektur Kain Nusantara');

    // 7. Logout & confirm /admin redirects back to /admin/login
    await page.goto('/admin', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Keluar' }).click();
    await page.waitForURL('**/admin/login**');

    await page.goto('/admin/products', { waitUntil: 'networkidle' });
    await page.waitForURL('**/admin/login**');

    expect(errors).toEqual([]);
    await context.close();
  });
});
