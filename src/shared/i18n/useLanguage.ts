import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

export function useLanguage() {
  const { i18n } = useTranslation();

  const setLanguage = useCallback(
    async (lng: 'es' | 'en') => {
      await i18n.changeLanguage(lng);
    },
    [i18n],
  );

  const language = (i18n.language === 'es' ? 'es' : 'en') as 'es' | 'en';

  return { language, setLanguage };
}
