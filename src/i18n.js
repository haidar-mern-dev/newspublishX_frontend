import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import store from './store/store';

// Import content management resources
import enAuth from './locales/en/auth.json';
import enCommon from './locales/en/common.json';
import enPages from './locales/en/pages.json';
import enUI from './locales/en/ui.json';
import arAuth from './locales/ar/auth.json';
import arCommon from './locales/ar/common.json';
import arPages from './locales/ar/pages.json';
import arUI from './locales/ar/ui.json';

// Initialize with content management resources
i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
      ui: enUI,
      pages: enPages,
      translations: enCommon, // Legacy support
    },
    ar: {
      common: arCommon,
      auth: arAuth,
      ui: arUI,
      pages: arPages,
      translations: arCommon, // Legacy support
    },
  },
  ns: ['common', 'auth', 'ui', 'pages', 'translations'],
  defaultNS: 'common',
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});
const updateBodyDirection = (language) => {
  if (language == 'ar') {
    document.body.classList.add('r-to-l');
    document.body.classList.remove('l-to-r');
  } else {
    document.body.classList.remove('r-to-l');
    document.body.classList.add('l-to-r');
  }
};

// Update i18n resources from store when languages change
store.subscribe(() => {
  const state = store.getState();
  const { translations, currentLanguage } = state.language;

  // Add language resources to i18n
  Object.keys(translations).forEach((lang) => {
    i18n.addResourceBundle(lang, 'translation', translations[lang], true, true);
  });

  updateBodyDirection(currentLanguage);

  // Switch to current language if it's available
  if (currentLanguage && translations[currentLanguage]) {
    i18n.changeLanguage(currentLanguage);
  }
});

export default i18n;
