import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "locales/en.json";
import ar from "locales/ar.json";

// The site has two languages: English and Arabic (right-to-left).
const LANGUAGES = ["en", "ar"];
const STORAGE_KEY = "lang.public";

const firstLanguage = () => {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* private mode */ }
  if (LANGUAGES.includes(saved)) return saved;
  return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
};

/** Switch language and remember it for the next visit. */
export const setLanguage = (code) => {
  try { localStorage.setItem(STORAGE_KEY, code); } catch { /* keep it for this visit only */ }
  i18n.changeLanguage(code);
};

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: firstLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
