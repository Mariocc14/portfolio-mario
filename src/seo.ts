/* Per-route metadata for the prerendered HTML.
   Every page used to ship the same <title> and description, which is what a crawler saw
   for the whole site. This is the single source for both: the prerender writes it into
   the served HTML, and the components set the same document.title at runtime, so a
   client-side render and a crawler read the same thing. */
import { projects } from "./projects";
import { projectsFor, resourcesFor } from "./content";
import { resources } from "./resources";
import { audits } from "./audits";
import { formacion, servicios } from "./servicios";
import { localHref, splitLocale, type Locale } from "./i18n";
import { normalisePath } from "./routes";

export const SITE_URL = "https://www.marioclv.com";
export const AUTHOR = "Mario Calvo";
export const HOME_TITLE = "Mario Calvo — CRM & Lifecycle Marketing Consultant";

const HOME_DESCRIPTION =
  "CRM & Lifecycle Marketing Consultant. Lifecycle journeys, marketing automation and multichannel CRM for marketplaces, ecommerce and subscription products.";

/** Meta descriptions get truncated in results anyway; cut on a word boundary, not mid-word. */
function clamp(text: string, max = 158): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—-]$/, "") + "…";
}

export type PageMeta = {
  title: string;
  description: string;
  canonical: string;
  /** Absolute URL, or undefined when the page has no representative image. */
  image?: string;
  ogType: "website" | "article" | "profile";
  lang: string;
  /** JSON-LD objects to embed. Empty when there is nothing truthful to declare. */
  jsonLd: Record<string, unknown>[];
  /** The same page in each language, for hreflang. Absent when it exists in only one. */
  alternates?: { lang: Locale; href: string }[];
  /** Pages that should not be indexed (the not-found fallbacks). */
  noindex?: boolean;
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR,
  url: SITE_URL,
  image: `${SITE_URL}/imagen_perfil/mario-avatar.png`,
  jobTitle: "CRM & Lifecycle Marketing Consultant",
  email: "mailto:mariocalvocst@gmail.com",
  sameAs: ["https://www.linkedin.com/in/mariocalvocastillo/"],
  knowsAbout: [
    "CRM",
    "Lifecycle marketing",
    "Marketing automation",
    "Email deliverability",
    "Salesforce Marketing Cloud",
    "Iterable",
  ],
};

const ONLY_EN = (path: string) => path.startsWith("/audit/");
const ONLY_ES = (path: string) => path === "/servicios" || path === "/formacion";
const absolute = (path: string, locale: Locale) => {
  const href = localHref(path, locale);
  return `${SITE_URL}${href === "/" ? "" : href}`;
};

export function metaForPath(pathname: string): PageMeta {
  const { locale, path } = splitLocale(normalisePath(pathname));
  const meta = locale === "es" ? metaEs(path) : metaEn(path);
  if (meta.noindex || ONLY_EN(path) || ONLY_ES(path)) return meta;
  return {
    ...meta,
    alternates: (["en", "es"] as const).map((lang) => ({ lang, href: absolute(path, lang) })),
  };
}

const AVATAR = `${SITE_URL}/imagen_perfil/mario-avatar.png`;

function metaEs(path: string): PageMeta {
  const canonical = absolute(path, "es");
  const base = { canonical, image: AVATAR, ogType: "website" as const, lang: "es", jsonLd: [] };
  const person = { ...personLd, jobTitle: "Consultor de CRM y automatización" };
  const author = { "@type": "Person", name: AUTHOR, url: SITE_URL };

  if (path === "/") {
    return {
      ...base,
      title: "Mario Calvo — Consultor de CRM y automatización",
      description:
        "Consultor de CRM y automatización de marketing en España. Ayudo a empresas a ordenar sus contactos, responder a cada consulta y vender más a sus clientes.",
      jsonLd: [person],
    };
  }
  if (path === "/info") {
    return {
      ...base,
      title: "Sobre mí — Mario Calvo",
      description:
        "Quién soy y cómo trabajo: del Derecho a la automatización, pasando por Fever, Magnific (Freepik) y The Knot Worldwide.",
      ogType: "profile",
      jsonLd: [person],
    };
  }
  if (path === "/servicios") {
    return {
      ...base,
      title: `${servicios.title} — Mario Calvo`,
      description: clamp(servicios.description),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: servicios.title,
          description: servicios.description,
          url: canonical,
          serviceType: "Consultoría de CRM y automatización",
          areaServed: "ES",
          provider: author,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: servicios.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    };
  }
  if (path === "/formacion") {
    return {
      ...base,
      title: `${formacion.title} — Mario Calvo`,
      description: clamp(formacion.description),
      image: `${SITE_URL}/mario-portrait-bw.jpg`,
      jsonLd: [person],
    };
  }
  if (path === "/resources") {
    return {
      ...base,
      title: "Recursos — Mario Calvo",
      description:
        "Guías prácticas sobre entregabilidad, automatización, CRM e inteligencia artificial. Gratis para leer y descargar.",
      image: undefined,
    };
  }
  if (path.startsWith("/resources/")) {
    const r = resourcesFor("es").find((x) => x.slug === path.slice("/resources/".length));
    if (!r) return { ...notFound(canonical, "Recurso no encontrado — Mario Calvo"), lang: "es" };
    return {
      ...base,
      title: `${r.title} — Mario Calvo`,
      description: clamp(r.subtitle),
      image: undefined,
      ogType: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: r.title,
          description: r.subtitle,
          inLanguage: "es",
          url: canonical,
          author,
          publisher: author,
          ...(r.datePublished ? { datePublished: r.datePublished } : {}),
          ...(r.dateModified ? { dateModified: r.dateModified } : {}),
          articleSection: r.category,
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        },
      ],
    };
  }

  const p = projectsFor("es").find((x) => x.slug === path.slice(1));
  if (!p) return { ...notFound(canonical, "Página no encontrada — Mario Calvo"), lang: "es" };
  return {
    ...base,
    title: `${p.title} — Mario Calvo`,
    description: clamp(`${p.company}, ${p.year} — ${p.shortDesc}`),
    image: p.thumb ? `${SITE_URL}${p.thumb}` : undefined,
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: p.title,
        description: p.shortDesc,
        inLanguage: "es",
        url: canonical,
        creator: author,
      },
    ],
  };
}

function metaEn(path: string): PageMeta {
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;

  if (path === "/") {
    return {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      canonical,
      image: `${SITE_URL}/imagen_perfil/mario-avatar.png`,
      ogType: "website",
      lang: "en",
      jsonLd: [
        personLd,
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: HOME_TITLE,
          url: SITE_URL,
        },
      ],
    };
  }

  if (path === "/info") {
    return {
      title: "Info — Mario Calvo",
      description:
        "Background, how I work, and what I've built across CRM and lifecycle marketing — from Law to automation, via Fever, Freepik, Magnific and The Knot Worldwide.",
      canonical,
      image: `${SITE_URL}/imagen_perfil/mario-avatar.png`,
      ogType: "profile",
      lang: "en",
      jsonLd: [personLd],
    };
  }

  if (path === "/resources") {
    return {
      title: "Resources — Mario Calvo",
      description:
        "Practical playbooks and guides on email deliverability, lifecycle automation and CRM × product integrations. Free to read, free to download.",
      canonical,
      ogType: "website",
      lang: "en",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Resources",
          url: canonical,
          author: { "@type": "Person", name: AUTHOR },
        },
      ],
    };
  }

  if (path.startsWith("/resources/")) {
    const slug = path.slice("/resources/".length);
    const r = resources.find((x) => x.slug === slug);
    if (!r) return notFound(canonical, "Resource not found — Mario Calvo");
    return {
      title: `${r.title} — Mario Calvo`,
      description: clamp(r.subtitle),
      canonical,
      ogType: "article",
      lang: r.language,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: r.title,
          description: r.subtitle,
          inLanguage: r.language,
          url: canonical,
          author: { "@type": "Person", name: AUTHOR, url: SITE_URL },
          publisher: { "@type": "Person", name: AUTHOR, url: SITE_URL },
          ...(r.datePublished ? { datePublished: r.datePublished } : {}),
          ...(r.dateModified ? { dateModified: r.dateModified } : {}),
          articleSection: r.category,
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
        },
      ],
    };
  }

  if (path.startsWith("/audit/")) {
    const a = audits.find((x) => x.slug === path.slice("/audit/".length));
    if (!a) return notFound(canonical, "Page not found — Mario Calvo");
    return {
      title: `${a.title} — Mario Calvo`,
      description: clamp(a.description),
      canonical,
      image: `${SITE_URL}/imagen_perfil/mario-avatar.png`,
      ogType: "website",
      lang: "en",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: a.title,
          description: a.description,
          url: canonical,
          serviceType: "Lifecycle marketing audit",
          provider: { "@type": "Person", name: AUTHOR, url: SITE_URL },
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "Free audit" },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: a.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    };
  }

  const p = projects.find((x) => x.slug === path.slice(1));
  if (!p) return notFound(canonical, "Project not found — Mario Calvo");
  return {
    title: `${p.title} — Mario Calvo`,
    description: clamp(`${p.company}, ${p.year} — ${p.shortDesc}`),
    canonical,
    image: p.thumb ? `${SITE_URL}${p.thumb}` : undefined,
    ogType: "article",
    lang: "en",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: p.title,
        description: p.shortDesc,
        url: canonical,
        creator: { "@type": "Person", name: AUTHOR, url: SITE_URL },
      },
    ],
  };
}

function notFound(canonical: string, title: string): PageMeta {
  return {
    title,
    description: "This page does not exist.",
    canonical,
    ogType: "website",
    lang: "en",
    jsonLd: [],
    noindex: true,
  };
}

/** Every path the prerender should emit, and the sitemap should list. */
export function allRoutes(): string[] {
  const shared = [
    "/",
    "/info",
    "/resources",
    ...resources.map((r) => `/resources/${r.slug}`),
    // /bark is a static page served outside the SPA, so it is not prerendered here.
    ...projects.filter((p) => p.slug !== "bark").map((p) => `/${p.slug}`),
  ];
  return [
    ...shared,
    ...audits.map((a) => `/audit/${a.slug}`),
    ...shared.map((p) => localHref(p, "es")),
    "/es/servicios",
    "/es/formacion",
  ];
}
