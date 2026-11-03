import fa from "./fa";
import en from "./en";

export const dictionaries = {
  fa,
  en,
};

export function getDictionary(locale) {
  return dictionaries[locale] ?? dictionaries.fa;
}
