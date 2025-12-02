import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import Arabic content files
import arAuth from './ar/auth.json';
import arCommon from './ar/common.json';
// Import English content files
import enAuth from './en/auth.json';
import enCommon from './en/common.json';
import enPages from './en/pages.json';
import enUI from './en/ui.json';

i18n.use(initReactI18next).init({
  fallbackLng: 'en',
  lng: 'en',
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
      ui: enUI,
      pages: enPages,
      // Legacy support
      translations: enCommon,
    },
    ar: {
      common: arCommon,
      auth: arAuth,
      // Legacy support
      translations: arCommon,
    },
  },
  ns: ['common', 'auth', 'ui', 'pages', 'translations'],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

