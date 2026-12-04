import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import zhCN from "@/locales/zh-CN.json";
import en from "@/locales/en.json";
import zhTW from "@/locales/zh-TW.json";
import ja from "@/locales/ja.json";
import ko from "@/locales/ko.json";
import zhCNOperations from "@/locales/operations/zh-CN.json";
import enOperations from "@/locales/operations/en.json";
import zhTWOperations from "@/locales/operations/zh-TW.json";
import jaOperations from "@/locales/operations/ja.json";
import koOperations from "@/locales/operations/ko.json";
import zhCNSeo from "@/locales/seo/zh-CN.json";
import enSeo from "@/locales/seo/en.json";
import zhTWSeo from "@/locales/seo/zh-TW.json";
import jaSeo from "@/locales/seo/ja.json";
import koSeo from "@/locales/seo/ko.json";
import zhCNSystem from "@/locales/system/zh-CN.json";
import enSystem from "@/locales/system/en.json";
import zhTWSystem from "@/locales/system/zh-TW.json";
import jaSystem from "@/locales/system/ja.json";
import koSystem from "@/locales/system/ko.json";

export const LANGUAGE_STORAGE_KEY = "evidencex-language-v1";
export const languages = [
  { code: "zh-CN", label: "简体中文", short: "中文" },
  { code: "en", label: "English", short: "EN" },
  { code: "zh-TW", label: "繁體中文", short: "繁體" },
  { code: "ja", label: "日本語", short: "日本語" },
  { code: "ko", label: "한국어", short: "한국어" },
] as const;
export type AppLanguage = (typeof languages)[number]["code"];

export function isAppLanguage(value: unknown): value is AppLanguage {
  return typeof value === "string" && languages.some((language) => language.code === value);
}
export function storedLanguage(value: unknown): AppLanguage {
  return isAppLanguage(value) ? value : "zh-CN";
}

const bundles: Record<AppLanguage, Record<string, string>> = {
  "zh-CN": { ...zhCN, ...zhCNOperations, ...zhCNSeo, ...zhCNSystem },
  en: { ...en, ...enOperations, ...enSeo, ...enSystem },
  "zh-TW": { ...zhTW, ...zhTWOperations, ...zhTWSeo, ...zhTWSystem },
  ja: { ...ja, ...jaOperations, ...jaSeo, ...jaSystem },
  ko: { ...ko, ...koOperations, ...koSeo, ...koSystem },
};

void i18n.use(initReactI18next).init({
  resources: Object.fromEntries(
    languages.map(({ code }) => [code, { translation: bundles[code] }]),
  ),
  lng: "zh-CN",
  fallbackLng: "zh-CN",
  supportedLngs: languages.map(({ code }) => code),
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  returnEmptyString: false,
});

export async function changeAppLanguage(language: AppLanguage) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Language still changes for this visit when storage is unavailable.
    }
  }
  await i18n.changeLanguage(language);
}

export default i18n;
