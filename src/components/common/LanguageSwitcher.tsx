"use client";

import { LANGUAGES, type Lang } from "@/i18n/translations";
import { useLang } from "@/i18n/LanguageProvider";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <label className="lang-switch">
      <span className="lang-icon" aria-hidden="true">🌐</span>
      <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label={t("language")}>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </label>
  );
}
