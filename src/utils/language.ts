import { languageEnum, languageKey } from "@/common/constants";

export function setLanguage(lang: languageEnum) {
  if (typeof window !== "undefined") {
    localStorage.setItem(languageKey, lang);
  }
}

export function getLanguage(): languageEnum {
  // SSR fallback
  if (typeof window === "undefined") return languageEnum.en;

  const stored = localStorage.getItem(languageKey) as languageEnum | null;
  if (stored && Object.values(languageEnum).includes(stored)) {
    return stored;
  }

  const browserLang = navigator.language?.split("-")[0]?.toLowerCase();

  const normalized =
    browserLang === "vn" ? languageEnum.vi : browserLang === "vi" ? languageEnum.vi : browserLang === "en" ? languageEnum.en : languageEnum.en;

  localStorage.setItem(languageKey, normalized);

  return normalized;
}
