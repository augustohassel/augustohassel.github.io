import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { buildRssItems, getNativePostsByLocale } from '../../utils/blog';
import { SITE_ORIGIN } from '../../utils/seo';

export async function GET(context: APIContext) {
  const allPosts = await getCollection('blog');
  const posts = getNativePostsByLocale(allPosts, 'de');

  return rss({
    title: 'HasselPunk Blog — Augusto Hassel (Deutsch)',
    description:
      'Artikel über Softwarearchitektur, KI-Agenten, Evaluierungen und Startup-Lektionen von Augusto Hassel.',
    site: context.site ?? SITE_ORIGIN,
    customData: '<language>de-de</language>',
    items: buildRssItems(posts),
  });
}
