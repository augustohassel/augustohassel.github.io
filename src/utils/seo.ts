import type { Locale } from '../i18n';
import { toISODateString } from './date';

export const SITE_ORIGIN = 'https://www.hasselpunk.com';
export const SITE_NAME = 'HasselPunk';
export const AUTHOR_NAME = 'Augusto Hassel';
export const DEFAULT_OG_IMAGE = '/img/og-default.jpg';

export const AUTHOR_SAME_AS = [
  'https://github.com/augustohassel',
  'https://linkedin.com/in/augustohassel',
  'https://www.youtube.com/@AugustoHassel',
] as const;

export const OG_LOCALE_MAP: Record<Locale, string> = {
  es: 'es_AR',
  en: 'en_US',
  de: 'de_DE',
};

export const BCP47_LOCALE_MAP: Record<Locale, string> = {
  es: 'es-AR',
  en: 'en-US',
  de: 'de-DE',
};

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface BlogPostingSchemaInput {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: Date;
  author?: string;
  category?: string;
  tags?: string[];
  locale: Locale;
  siteOrigin?: string;
}

/**
 * Normaliza `Astro.site` o una URL base eliminando la barra final.
 */
export function normalizeSiteOrigin(site?: URL | string): string {
  const raw = typeof site === 'string' ? site : site?.href;
  return (raw || SITE_ORIGIN).replace(/\/$/, '');
}

/**
 * Normaliza y codifica una ruta o URL a una URL absoluta segura sobre `siteOrigin`.
 * Codifica automáticamente espacios y caracteres especiales (ej. rutas históricas de 2020)
 * y aplica fallback seguro a `DEFAULT_OG_IMAGE` si el valor falta o es inválido.
 */
export function resolveAbsoluteUrl(
  inputPath: string | undefined,
  siteOrigin: string = SITE_ORIGIN,
  fallbackPath: string = DEFAULT_OG_IMAGE
): string {
  const cleanOrigin = normalizeSiteOrigin(siteOrigin);
  const trimmed = (inputPath ?? '').trim();

  if (!trimmed) {
    return new URL(fallbackPath, `${cleanOrigin}/`).href;
  }

  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return new URL(trimmed).href;
    }
    const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    return new URL(normalizedPath, `${cleanOrigin}/`).href;
  } catch {
    return new URL(fallbackPath, `${cleanOrigin}/`).href;
  }
}

/**
 * Serializa datos estructurados JSON-LD escapando `<` como `\u003c`
 * para prevenir cierre prematuro de etiquetas `<script>` o inyección XSS.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildPersonSchema(siteOrigin: string = SITE_ORIGIN): Record<string, unknown> {
  const cleanOrigin = normalizeSiteOrigin(siteOrigin);
  return {
    '@type': 'Person',
    '@id': `${cleanOrigin}/#person`,
    name: AUTHOR_NAME,
    alternateName: SITE_NAME,
    url: `${cleanOrigin}/`,
    image: resolveAbsoluteUrl('/img/AugustoHassel.jpeg', cleanOrigin),
    jobTitle: 'Software Architect & AI Engineer',
    sameAs: [...AUTHOR_SAME_AS],
  };
}

export function buildWebSiteSchema(
  description: string,
  siteOrigin: string = SITE_ORIGIN
): Record<string, unknown> {
  const cleanOrigin = normalizeSiteOrigin(siteOrigin);
  return {
    '@type': 'WebSite',
    '@id': `${cleanOrigin}/#website`,
    url: `${cleanOrigin}/`,
    name: SITE_NAME,
    description,
    inLanguage: ['es-AR', 'en-US', 'de-DE'],
    publisher: {
      '@id': `${cleanOrigin}/#person`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  siteOrigin: string = SITE_ORIGIN
): Record<string, unknown> {
  const cleanOrigin = normalizeSiteOrigin(siteOrigin);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: resolveAbsoluteUrl(item.url, cleanOrigin, '/'),
    })),
  };
}

export function buildBlogPostingSchema(
  input: BlogPostingSchemaInput
): Record<string, unknown> {
  const cleanOrigin = normalizeSiteOrigin(input.siteOrigin);
  const absoluteUrl = resolveAbsoluteUrl(input.url, cleanOrigin, '/blog/');
  const absoluteImage = resolveAbsoluteUrl(input.image, cleanOrigin, DEFAULT_OG_IMAGE);
  const isoDate = toISODateString(input.datePublished);

  const schema: Record<string, unknown> = {
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    image: absoluteImage,
    inLanguage: BCP47_LOCALE_MAP[input.locale],
    url: absoluteUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl,
    },
    author: {
      '@type': 'Person',
      '@id': `${cleanOrigin}/#person`,
      name: input.author ?? AUTHOR_NAME,
      url: `${cleanOrigin}/`,
    },
    publisher: {
      '@id': `${cleanOrigin}/#person`,
    },
  };

  if (isoDate) {
    schema.datePublished = isoDate;
    schema.dateModified = isoDate;
  }

  if (input.category) {
    schema.articleSection = input.category;
  }

  if (input.tags && input.tags.length > 0) {
    schema.keywords = input.tags.join(', ');
  }

  return schema;
}

export function buildJsonLdGraph(nodes: Record<string, unknown>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
