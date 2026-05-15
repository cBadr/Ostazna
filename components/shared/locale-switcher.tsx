'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';

export function LocaleSwitcher() {
  const current = useLocale();
  const [pending, start] = useTransition();

  function setLocale(next: 'ar' | 'en') {
    start(async () => {
      document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${60 * 60 * 24 * 365}`;
      window.location.reload();
    });
  }

  const next: 'ar' | 'en' = current === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      disabled={pending}
      className="text-xs px-2 py-1 rounded border border-neutral-300 hover:bg-neutral-50"
      aria-label="Switch language"
    >
      {next === 'ar' ? 'AR' : 'EN'}
    </button>
  );
}
