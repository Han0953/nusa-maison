import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@next/next/no-img-element': 'off',
    },
  },
  {
    files: [
      'src/components/ui/**/*.{ts,tsx}',
      'src/components/storefront/**/*.{ts,tsx}',
      'src/components/admin/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'next/link',
              message: 'Use AppLink from @/components/adapters/AppLink for Laravel Inertia portability.',
            },
            {
              name: 'next/image',
              message: 'Use AppImage from @/components/adapters/AppImage for Laravel Inertia portability.',
            },
            {
              name: 'next/navigation',
              message: 'Use adapter helpers from @/components/adapters/navigation for Laravel Inertia portability.',
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'playwright-report/**',
    'test-results/**',
    'scripts/**',
  ]),
]);

export default eslintConfig;
