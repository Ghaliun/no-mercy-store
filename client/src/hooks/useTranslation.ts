import { useTranslation as useReactI18n } from 'react-i18next';

export const useTranslation = () => {
  const { t, i18n } = useReactI18n();

  return {
    t,
    i18n,
    currentLanguage: i18n.language,
    isArabic: i18n.language === 'ar',
    isEnglish: i18n.language === 'en',
    switchLanguage: (lang: 'ar' | 'en') => i18n.changeLanguage(lang),
  };
};
