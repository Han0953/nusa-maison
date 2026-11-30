'use client';

import { X } from '@phosphor-icons/react';
import { useSyncExternalStore } from 'react';
import { AppLink } from '@/components/adapters/AppLink';
import { useDemoStore } from '@/lib/store';
import { usePreferences } from '@/providers/AppProviders';

const DISMISS_KEY = 'nusa_announcement_dismissed';
const DISMISS_EVENT = 'nusa:announcement-dismissed';

function subscribeDismiss(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(DISMISS_EVENT, listener);
  return () => window.removeEventListener(DISMISS_EVENT, listener);
}

function getDismissClientSnapshot(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

function getDismissServerSnapshot(): boolean {
  return false;
}

export function AnnouncementBar() {
  const { state } = useDemoStore();
  const { pick, t } = usePreferences();
  const dismissed = useSyncExternalStore(
    subscribeDismiss,
    getDismissClientSnapshot,
    getDismissServerSnapshot
  );

  if (!state.cms.announcementBar.enabled || dismissed) {
    return null;
  }

  const text = pick(state.cms.announcementBar.text);
  const href = state.cms.announcementBar.href;

  return (
    <div className="nm-announcement-bar bg-surface border-b border-line text-ink">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 min-h-9 py-1.5 flex items-center justify-between gap-3">
        <div className="flex-1 text-left sm:text-center text-xs text-ink-muted tracking-[0.02em]">
          {href ? (
            <AppLink href={href} className="hover:text-ink underline underline-offset-4 decoration-accent">
              {text}
            </AppLink>
          ) : (
            <span>{text}</span>
          )}
        </div>
        <button
          type="button"
          aria-label={t('announcementDismiss')}
          onClick={() => {
            try {
              sessionStorage.setItem(DISMISS_KEY, '1');
              document.documentElement.setAttribute('data-announcement-dismissed', '1');
            } catch {
              // Ignore
            }
            window.dispatchEvent(new Event(DISMISS_EVENT));
          }}
          className="inline-flex items-center justify-center w-8 h-8 -mr-1 text-ink-muted hover:text-ink rounded-[2px]"
        >
          <X size={14} weight="light" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
