import { useLanguageStore } from '@/shared/stores';
import { getTranslations } from './translations';

export const useTranslation = () => {
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  const toggleLanguage = useLanguageStore((s) => s.toggleLanguage);

  return {
    language,
    setLanguage,
    toggleLanguage,
    t: getTranslations(language),
  };
};
