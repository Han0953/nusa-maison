'use client';

import { Eye, EyeSlash } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useAppRouter } from '@/components/adapters/navigation';
import { ThemeToggle } from '@/components/storefront/shell/ThemeToggle';
import { BrandWordmark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/Feedback';
import { TextField } from '@/components/ui/FormFields';
import { EASE_OUT_EDITORIAL, ERROR_SHAKE_KEYFRAMES } from '@/lib/motion';
import { usePreferences } from '@/providers/AppProviders';

export function AdminLoginView() {
  const router = useAppRouter();
  const { locale } = usePreferences();
  const reducedMotion = Boolean(useReducedMotion());

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorShakeTick, setErrorShakeTick] = useState(0);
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
        setErrorShakeTick((n) => n + 1);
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
      setErrorShakeTick((n) => n + 1);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col justify-between bg-canvas text-ink px-4 py-8">
      <div className="mx-auto w-full max-w-md flex items-center justify-between">
        <AppLink
          href="/"
          className="text-xs text-ink-muted hover:text-ink underline underline-offset-4 transition-colors"
        >
          {locale === 'en' ? 'Back to Storefront' : 'Kembali ke Storefront'}
        </AppLink>
        <ThemeToggle />
      </div>

      <motion.main
        initial={reducedMotion ? undefined : { opacity: 0, transform: 'translateY(18px)' }}
        animate={{ opacity: 1, transform: 'translateY(0px)' }}
        transition={{ duration: 0.62, ease: EASE_OUT_EDITORIAL }}
        className="relative mx-auto w-full max-w-md border border-line bg-elevated p-6 sm:p-9 flex flex-col gap-6 my-8"
      >
        <span className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-accent/60" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-accent/60" />

        <div className="flex flex-col gap-2">
          <BrandWordmark />
          <p className="t-eyebrow text-accent pt-3">
            {locale === 'en' ? 'ATELIER WORKSPACE' : 'RUANG KERJA ATELIER'}
          </p>
          <h1 className="t-display text-ink text-2xl sm:text-3xl">
            {locale === 'en' ? 'Admin CMS Sign In' : 'Masuk Admin CMS'}
          </h1>
          <p className="text-xs text-ink-muted leading-relaxed">
            {locale === 'en'
              ? 'Credentials are validated server-side against your Vercel environment variables (ADMIN_EMAIL and ADMIN_PASSWORD).'
              : 'Kredensial divalidasi di server terhadap environment variable Vercel (ADMIN_EMAIL dan ADMIN_PASSWORD).'}
          </p>
        </div>

        {error && (
          <motion.div
            key={errorShakeTick}
            animate={reducedMotion ? undefined : { x: ERROR_SHAKE_KEYFRAMES }}
            transition={{ duration: 0.3 }}
          >
            <ErrorBanner message={error} />
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, transform: 'translateY(8px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.48, delay: reducedMotion ? 0 : 0.08, ease: EASE_OUT_EDITORIAL }}
          >
            <TextField
              label={locale === 'en' ? 'Admin Email' : 'Email Admin'}
              type="email"
              placeholder="admin@nusamaison.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>

          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, transform: 'translateY(8px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.48, delay: reducedMotion ? 0 : 0.16, ease: EASE_OUT_EDITORIAL }}
            className="relative"
          >
            <TextField
              label={locale === 'en' ? 'Password' : 'Kata Sandi'}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              inputClassName="pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={
                showPassword
                  ? locale === 'en'
                    ? 'Hide password'
                    : 'Sembunyikan kata sandi'
                  : locale === 'en'
                    ? 'Show password'
                    : 'Tampilkan kata sandi'
              }
              className="absolute right-1.5 bottom-0.5 min-w-10 min-h-10 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
            >
              {showPassword ? (
                <EyeSlash size={17} weight="light" aria-hidden="true" />
              ) : (
                <Eye size={17} weight="light" aria-hidden="true" />
              )}
            </button>
          </motion.div>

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
      </motion.main>

      <div className="mx-auto w-full max-w-md t-eyebrow text-ink-muted text-center">
        NUSA MAISON · Product Mode
      </div>
    </div>
  );
}
