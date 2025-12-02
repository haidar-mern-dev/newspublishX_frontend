import { useSelector } from 'react-redux';

export const useTranslation = (defaultLang = 'en') => {
  const { translations, currentLanguage, direction, downloadedLanguages } = useSelector(
    (state) => state.language
  );

  const t = (key, fallback = '') => {
    // If translation exists for current language, use it
    if (translations[key]) {
      return translations[key];
    }

    // If no translation found and current language isn't default
    if (currentLanguage !== defaultLang) {
      // Try to find default language translations
      const defaultLangData = downloadedLanguages.find(
        lang => lang.initials.toLowerCase() === defaultLang
      );
      
      if (defaultLangData?.translations?.[key]) {
        return defaultLangData.translations[key];
      }
    }

    // Return fallback text or key if no translations found
    return fallback || key;
  };

  return {
    t,
    currentLanguage,
    direction,
    isDefaultLanguage: currentLanguage === defaultLang
  };
};
