import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "./config";
import en from "./en";
import ar from "./ar";

/**
 * The visitor's language: the "lang" cookie set by the language switcher,
 * otherwise the browser's preferred language (Arabic browsers get Arabic).
 */
export function getLocale(): Locale {
  const fromCookie = cookies().get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;
  const accept = headers().get("accept-language") ?? "";
  if (/^\s*ar\b/i.test(accept)) return "ar";
  return defaultLocale;
}

export function getDict(locale: Locale = getLocale()) {
  return locale === "ar" ? ar : en;
}
