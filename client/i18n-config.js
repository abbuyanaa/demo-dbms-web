// i18n.js
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import resourcesToBackend from 'i18next-resources-to-backend';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(resourcesToBackend((lng, ns) => import(`./public/locales/${lng}/${ns}.json`)))
  .init({
    fallbackLng: 'ko-KR',
    detection: {
      order: ['cookie', 'navigator'],
      caches: ['cookie'],
    },
    interpolation: {
      escapeValue: false,
    },
    // debug: process.env.NODE_ENV !== 'production',
    supportedLngs: ['ko-KR', 'en-US'],
    nonExplicitSupportedLngs: false, // 정확한 코드만 매칭 (ko ≠ ko-KR)
  });

export default i18n;
