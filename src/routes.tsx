/* Route resolution, shared by the browser entry (main.tsx) and the build-time
   prerender (entry-server.tsx). Both must pick the same component for the same
   path or the prerendered HTML and the hydrated app disagree. */
import type { ReactElement } from "react";
import App from "./App.tsx";
import AppInfo from "./AppInfo.tsx";
import AppProject from "./AppProject.tsx";
import AppResources from "./AppResources.tsx";
import AppResource from "./AppResource.tsx";
import AppAudit from "./AppAudit.tsx";
import AppServicios from "./AppServicios.tsx";
import AppFormacion from "./AppFormacion.tsx";
import { LocaleContext, splitLocale, type Locale } from "./i18n";

/** Strip the trailing slash so "/info/" and "/info" resolve identically. */
export function normalisePath(pathname: string): string {
  const p = pathname.replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

export function routeFor(pathname: string): ReactElement {
  const { locale, path } = splitLocale(normalisePath(pathname));
  return <LocaleContext value={locale}>{pageFor(path, locale)}</LocaleContext>;
}

function pageFor(path: string, locale: Locale): ReactElement {
  if (path === "/") return <App />;
  if (path === "/info") return <AppInfo />;
  if (path === "/resources") return <AppResources />;
  if (path.startsWith("/resources/")) {
    return <AppResource slug={path.slice("/resources/".length)} />;
  }
  // Spanish only: the offer for small companies and the teaching page.
  if (locale === "es" && path === "/servicios") return <AppServicios />;
  if (locale === "es" && path === "/formacion") return <AppFormacion />;
  // English only: the outreach landings.
  if (locale === "en" && path.startsWith("/audit/")) return <AppAudit slug={path.slice("/audit/".length)} />;
  // Anything else is treated as a project slug, e.g. /event-lifecycle-automation
  return <AppProject slug={path.slice(1)} />;
}
