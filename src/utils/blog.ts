import type { CollectionEntry } from 'astro:content';
import { getLocalizedPath, type Locale } from '../i18n';

export type BlogPost = CollectionEntry<'blog'>;

export interface BlogFeedItem {
  post: BlogPost;
  href: string;
  isSpanishOnly: boolean;
}

export interface SeriesNavigationItem {
  post: BlogPost;
  href: string;
  order: number;
  isCurrent: boolean;
}

export interface SeriesNavigation {
  seriesName: string;
  currentOrder: number;
  total: number;
  items: SeriesNavigationItem[];
  prev?: { post: BlogPost; href: string };
  next?: { post: BlogPost; href: string };
}

export interface RelatedPostItem {
  post: BlogPost;
  href: string;
}

export function getPostLocale(post: BlogPost): Locale {
  return (post.data.lang ?? 'es') as Locale;
}

export function getPostUrl(post: BlogPost): string {
  const locale = getPostLocale(post);
  return locale === 'es' ? `/blog/${post.id}/` : `/${locale}/blog/${post.id}/`;
}

export function getRssUrl(locale: Locale): string {
  return locale === 'es' ? '/rss.xml' : `/${locale}/rss.xml`;
}

export function getTagUrl(tag: string, locale: Locale): string {
  const blogBase = getLocalizedPath('/blog', locale);
  return `${blogBase}?tag=${encodeURIComponent(tag)}`;
}

export function sortPostsByDateDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Devuelve únicamente los artículos nativos del idioma indicado,
 * ordenados cronológicamente del más reciente al más antiguo.
 */
export function getNativePostsByLocale(allPosts: BlogPost[], locale: Locale): BlogPost[] {
  return sortPostsByDateDesc(allPosts.filter((post) => getPostLocale(post) === locale));
}

/**
 * Construye el listado del índice del blog para un idioma.
 * En `en` y `de` incluye los artículos nativos más los artículos que solo existen en español
 * (marcados con `isSpanishOnly: true` y enlace al slug canónico `/blog/<slug>/`).
 */
export function getBlogFeedForLocale(allPosts: BlogPost[], locale: Locale): BlogFeedItem[] {
  if (locale === 'es') {
    return getNativePostsByLocale(allPosts, 'es').map((post) => ({
      post,
      href: getPostUrl(post),
      isSpanishOnly: false,
    }));
  }

  const nativePosts = allPosts.filter((p) => getPostLocale(p) === locale);
  const translatedKeys = new Set(
    nativePosts.map((p) => p.data.translationKey).filter(Boolean)
  );

  const spanishOnlyPosts = allPosts.filter((p) => {
    if (getPostLocale(p) !== 'es') return false;
    if (p.data.translationKey && translatedKeys.has(p.data.translationKey)) {
      return false;
    }
    return true;
  });

  return [
    ...nativePosts.map((post) => ({
      post,
      href: getPostUrl(post),
      isSpanishOnly: false,
    })),
    ...spanishOnlyPosts.map((post) => ({
      post,
      href: getPostUrl(post),
      isSpanishOnly: true,
    })),
  ].sort((a, b) => b.post.data.date.valueOf() - a.post.data.date.valueOf());
}

/**
 * Obtiene los últimos artículos destacados para la sección del blog en la Home.
 * Prioriza publicaciones nativas del idioma activo; si no alcanzan `limit`, completa con el feed general.
 */
export function getLatestPostsForHome(
  allPosts: BlogPost[],
  locale: Locale,
  limit = 3
): BlogFeedItem[] {
  const nativeItems: BlogFeedItem[] = getNativePostsByLocale(allPosts, locale)
    .slice(0, limit)
    .map((post) => ({
      post,
      href: getPostUrl(post),
      isSpanishOnly: false,
    }));

  if (nativeItems.length >= limit) {
    return nativeItems;
  }

  const seenIds = new Set(nativeItems.map((item) => item.post.id));
  const fallbackItems = getBlogFeedForLocale(allPosts, locale).filter(
    (item) => !seenIds.has(item.post.id)
  );

  return [...nativeItems, ...fallbackItems].slice(0, limit);
}

/**
 * Calcula los enlaces alternativos del selector de idioma y etiquetas `hreflang`
 * para un artículo concreto según su `translationKey`.
 */
export function buildPostTranslationLinks(
  allPosts: BlogPost[],
  post: BlogPost
): {
  alternateUrls: Record<Locale, string>;
  hreflangUrls: Partial<Record<Locale | 'x-default', string>>;
} {
  const locale = getPostLocale(post);
  const selfUrl = getPostUrl(post);

  const alternateUrls: Record<Locale, string> = {
    es: locale === 'es' ? selfUrl : '/blog/',
    en: locale === 'en' ? selfUrl : '/en/blog/',
    de: locale === 'de' ? selfUrl : '/de/blog/',
  };

  const hreflangUrls: Partial<Record<Locale | 'x-default', string>> = {
    [locale]: selfUrl,
    'x-default': selfUrl,
  };

  if (post.data.translationKey) {
    const siblings = allPosts.filter(
      (p) => p.data.translationKey === post.data.translationKey
    );

    const esPost = siblings.find((p) => getPostLocale(p) === 'es');
    const enPost = siblings.find((p) => getPostLocale(p) === 'en');
    const dePost = siblings.find((p) => getPostLocale(p) === 'de');

    if (esPost) {
      const esUrl = getPostUrl(esPost);
      alternateUrls.es = esUrl;
      hreflangUrls.es = esUrl;
      hreflangUrls['x-default'] = esUrl;
    }
    if (enPost) {
      const enUrl = getPostUrl(enPost);
      alternateUrls.en = enUrl;
      hreflangUrls.en = enUrl;
    }
    if (dePost) {
      const deUrl = getPostUrl(dePost);
      alternateUrls.de = deUrl;
      hreflangUrls.de = deUrl;
    }
  }

  return { alternateUrls, hreflangUrls };
}

/**
 * Resuelve la navegación de serie editorial (anterior / siguiente / índice de entregas)
 * para artículos que comparten `series` dentro del mismo idioma.
 */
export function getSeriesNavigation(
  allPosts: BlogPost[],
  currentPost: BlogPost
): SeriesNavigation | null {
  const seriesName = currentPost.data.series?.trim();
  if (!seriesName) return null;

  const locale = getPostLocale(currentPost);
  const seriesPosts = allPosts
    .filter(
      (p) =>
        getPostLocale(p) === locale &&
        p.data.series?.trim() === seriesName
    )
    .sort((a, b) => {
      const orderA = a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return a.data.date.valueOf() - b.data.date.valueOf();
    });

  if (seriesPosts.length <= 1) return null;

  const currentIndex = seriesPosts.findIndex((p) => p.id === currentPost.id);
  if (currentIndex === -1) return null;

  const items: SeriesNavigationItem[] = seriesPosts.map((post, idx) => ({
    post,
    href: getPostUrl(post),
    order: post.data.seriesOrder ?? idx + 1,
    isCurrent: post.id === currentPost.id,
  }));

  const prevPost = currentIndex > 0 ? seriesPosts[currentIndex - 1] : undefined;
  const nextPost =
    currentIndex < seriesPosts.length - 1 ? seriesPosts[currentIndex + 1] : undefined;

  return {
    seriesName,
    currentOrder: currentPost.data.seriesOrder ?? currentIndex + 1,
    total: seriesPosts.length,
    items,
    prev: prevPost ? { post: prevPost, href: getPostUrl(prevPost) } : undefined,
    next: nextPost ? { post: nextPost, href: getPostUrl(nextPost) } : undefined,
  };
}

/**
 * Selecciona artículos relacionados dentro del mismo idioma priorizando
 * serie editorial, categoría y coincidencias de tags.
 */
export function getRelatedPosts(
  allPosts: BlogPost[],
  currentPost: BlogPost,
  limit = 3
): RelatedPostItem[] {
  const locale = getPostLocale(currentPost);
  const currentTags = new Set(currentPost.data.tags.map((tag) => tag.toLowerCase()));
  const currentSeries = currentPost.data.series?.trim();

  const candidates = allPosts.filter(
    (p) => getPostLocale(p) === locale && p.id !== currentPost.id
  );

  const scored = candidates.map((post) => {
    let score = 0;

    if (currentSeries && post.data.series?.trim() === currentSeries) {
      score += 5;
    }
    if (post.data.category === currentPost.data.category) {
      score += 3;
    }

    for (const tag of post.data.tags) {
      if (currentTags.has(tag.toLowerCase())) {
        score += 2;
      }
    }

    return { post, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.post.data.date.valueOf() - a.post.data.date.valueOf();
  });

  return scored.slice(0, limit).map(({ post }) => ({
    post,
    href: getPostUrl(post),
  }));
}

/**
 * Construye los ítems RSS con categorías deduplicadas (preservando orden).
 */
export function buildRssItems(posts: BlogPost[]) {
  return posts.map((post) => ({
    title: post.data.title,
    pubDate: post.data.date,
    description: post.data.description,
    link: getPostUrl(post),
    categories: Array.from(
      new Set([post.data.category, ...post.data.tags].filter((c): c is string => Boolean(c)))
    ),
    author: post.data.author,
  }));
}

/**
 * Genera el arreglo `getStaticPaths` para las páginas de artículos de un idioma.
 */
export function buildPostStaticPaths(allPosts: BlogPost[], locale: Locale) {
  return getNativePostsByLocale(allPosts, locale).map((post) => {
    const { alternateUrls, hreflangUrls } = buildPostTranslationLinks(allPosts, post);
    const seriesNav = getSeriesNavigation(allPosts, post);
    const relatedPosts = getRelatedPosts(allPosts, post, 3);

    return {
      params: { slug: post.id },
      props: { post, alternateUrls, hreflangUrls, seriesNav, relatedPosts },
    };
  });
}
