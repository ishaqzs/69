import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enStrings from "./locales/en.json";
import psStrings from "./locales/ps.json";
import faStrings from "./locales/fa.json";

type Resource = {
  translation: any;
  caption: string;
  localCaption: string;
};

type Resources = {
  [key: string]: Resource;
};

// the translations
export const resources: Resources = {
  en: { translation: faStrings, caption: "English", localCaption: "English" },
  ps: { translation: psStrings, caption: "پښتو", localCaption: "پښتو" },
  fa: { translation: enStrings, caption: "فارسی", localCaption: "فارسی" },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: getDefaultLang(),
    debug: false,
    // keySeparator: ".",

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export function getLanguageDirection(lang: string): "rtl" | "ltr" {
  return ["ps", "fa"].includes(lang) ? "rtl" : "ltr";
}

export function getLocalCaption(lang: string): string | null {
  return resources[lang] ? resources[lang].localCaption : null;
}

export function getLanguages(): string[] {
  return Object.keys(resources);
}

export function getDefaultLang(): string {
  return "en";
}

export default i18n;
