"use client";
import { ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { initI18n } from '../../lib/i18n/config';

export function I18nProvider({ children }: { children: ReactNode }) {
  const i18n = initI18n();
  // Ensure path-based locale influences i18next
  useEffect(() => {
    const pathLocale = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : undefined;
    if (pathLocale && i18n.language !== pathLocale) {
      i18n.changeLanguage(pathLocale);
    }
  }, [i18n]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
