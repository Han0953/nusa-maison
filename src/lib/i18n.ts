import type { Locale, LocalizedText } from '@/lib/types';

export function localize(text: LocalizedText, locale: Locale): string {
  return locale === 'en' ? text.en : text.id;
}
