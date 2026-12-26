/* Two languages, one set of components. English lives at the root and Spanish under /es with the
   same slugs, so every page has a twin and the language switch is a prefix. Copy stays next to
   the markup that shows it: t("English", "Español"). */
import { createContext, useContext } from "react";

export type Locale = "en" | "es";

export const LocaleContext = createContext<Locale>("en");
export const useLocale = () => useContext(LocaleContext);

/** Picks the copy for the page's language. Works for strings and for JSX. */
export function useT() {
  const locale = useLocale();
  return <A, B>(en: A, es: B): A | B => (locale === "es" ? es : en);
}

/** Splits "/es/info" into its language and the path it shares with the other one. */
export function splitLocale(path: string): { locale: Locale; path: string } {
  if (path === "/es") return { locale: "es", path: "/" };
  if (path.startsWith("/es/")) return { locale: "es", path: path.slice(3) };
  return { locale: "en", path };
}

/** The address of a page in a language. */
export function localHref(path: string, locale: Locale): string {
  // The Bark case is a static page with its own Spanish address.
  if (path === "/bark") return locale === "es" ? "/bark/es" : "/bark";
  if (locale === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

export function useHref() {
  const locale = useLocale();
  return (path: string) => localHref(path, locale);
}
