/* The long-form content in each language. */
import type { Locale } from "./i18n";
import { projects, type ProjectDetail } from "./projects";
import { projectsEs } from "./projects.es";
import { resources, type Resource } from "./resources";
import { resourcesEs } from "./resources.es";

export const projectsFor = (locale: Locale): ProjectDetail[] => (locale === "es" ? projectsEs : projects);
export const resourcesFor = (locale: Locale): Resource[] => (locale === "es" ? resourcesEs : resources);

export function getNeighbours(slug: string, locale: Locale): { prev?: ProjectDetail; next?: ProjectDetail } {
  const list = projectsFor(locale);
  const idx = list.findIndex((p) => p.slug === slug);
  return idx === -1 ? {} : { prev: list[idx - 1], next: list[idx + 1] };
}
