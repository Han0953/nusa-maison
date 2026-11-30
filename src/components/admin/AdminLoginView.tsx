'use client';

import { useState } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppRouter } from '@/components/adapters/navigation';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/Feedback';
import { TextField } from '@/components/ui/FormFields';
import { usePreferences } from '@/providers/AppProviders';

export function AdminLoginView() {
  const router = useAppRouter();
  const { locale } = usePreferences();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(
          data.error ??
            (locale === 'en'
              ? 'Invalid email or password.'
              : 'Email atau kata sandi tidak valid.')
        );
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError(
        locale === 'en'
          ? 'Unable to connect to authentication endpoint.'
          : 'Gagal terhubung ke layanan autentikasi server.'
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col justify-between bg-canvas text-ink px-4 py-8">
      <div className="mx-auto w-full max-w-md flex items-center justify-between">
        <AppLink href="/" className="text-xs text-ink-muted hover:text-ink underline underline-offset-4">
          {locale === 'en' ? 'Back to Storefront' : 'Kembali ke Storefront'}
        </AppLink>
        <ThemeToggle />
      </div>

      <main className="mx-auto w-full max-w-md border border-line bg-elevated p-6 sm:p-8 flex flex-col gap-6 my-8">
        <div className="flex flex-col gap-2">
          <BrandWordmark />
          <h1 className="t-title text-ink pt-3">
            {locale === 'en' ? 'Admin CMS Sign In' : 'Masuk Admin CMS'}
          </h1>
          <p className="text-xs text-ink-muted leading-relaxed">
            {locale === 'en'
              ? 'Credentials are validated server-side against your Vercel environment variables (ADMIN_EMAIL and ADMIN_PASSWORD).'
              : 'Kredensial divalidasi di server terhadap environment variable Vercel (ADMIN_EMAIL dan ADMIN_PASSWORD).'}
          </p>
        </div>

        {error && <ErrorBanner message={error} />}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label={locale === 'en' ? 'Admin Email' : 'Email Admin'}
            type="email"
            placeholder="admin@nusamaison.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            label={locale === 'en' ? 'Password' : 'Kata Sandi'}
            type="password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" fullWidth loading={loading} className="mt-2">
            {loading
              ? locale === 'en'
                ? 'Verifying...'
                : 'Memverifikasi...'
              : locale === 'en'
                ? 'Sign In to CMS'
                : 'Masuk ke CMS'}
          </Button>
        </form>
      </main>

      <div className="mx-auto w-full max-w-md text-xs text-ink-muted text-center">
        NUSA MAISON · Product Mode
      </div>
    </div>
  );
}
