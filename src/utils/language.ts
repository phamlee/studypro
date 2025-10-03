import { languageEnum, languageKey } from "@/common/constants";

export function setLanguage(lang: languageEnum) {
  if (typeof window !== "undefined") {
    localStorage.setItem(languageKey, lang);
  }
}

export function getLanguage(): languageEnum {
  if (typeof window !== "undefined") {
    const lang = localStorage.getItem(languageKey) as languageEnum | null;
    return lang ?? languageEnum.en; // default = en
  }
  return languageEnum.en; // fallback SSR
}
