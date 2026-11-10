const LOCALE_MAP = {
  fa: "fa-IR",
  en: "en-US",
};

export function formatNumber(number, locale = "fa", options = {}) {
  const resolvedLocale = LOCALE_MAP[locale] || locale;

  return new Intl.NumberFormat(resolvedLocale, options).format(number);
}
