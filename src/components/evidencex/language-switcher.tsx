import { useEffect } from "react";
import { Globe2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRouter } from "@tanstack/react-router";
import {
  changeAppLanguage,
  isAppLanguage,
  LANGUAGE_STORAGE_KEY,
  languages,
  type AppLanguage,
} from "@/lib/i18n";

export function LanguageEffects() {
  const { i18n } = useTranslation();
  const router = useRouter();
  useEffect(() => {
    // Apply a saved preference after the initial SSR tree has hydrated. Changing
    // i18n during Suspense hydration would replace localized text mid-hydration.
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isAppLanguage(saved) && saved !== i18n.resolvedLanguage)
          void i18n.changeLanguage(saved);
      } catch {
        // Simplified Chinese remains the default when storage is unavailable.
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [i18n]);
  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? "zh-CN";
    void router.invalidate();
  }, [i18n.resolvedLanguage, router]);
  return null;
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? "zh-CN";
  return (
    <label className={`language-switcher ${compact ? "compact" : ""}`}>
      <Globe2 size={15} aria-hidden="true" />
      <span className="sr-only">{t("common.language")}</span>
      <select
        aria-label={t("common.language")}
        value={current}
        onChange={(event) => void changeAppLanguage(event.target.value as AppLanguage)}
      >
        {languages.map((language) => (
          <option value={language.code} key={language.code}>
            {compact ? language.short : language.label}
          </option>
        ))}
      </select>
    </label>
  );
}
