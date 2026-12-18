import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { buildRssItems, getNativePostsByLocale } from '../utils/blog';
import { SITE_ORIGIN } from '../utils/seo';

export async function GET(context: APIContext) {
  const allPosts = await getCollection('blog');
  const posts = getNativePostsByLocale(allPosts, 'es');

  return rss({
    title: 'HasselPunk Blog — Augusto Hassel (Español)',
    description:
      'Artículos sobre arquitectura de software, agentes de inteligencia artificial, lecciones de startups y archivo técnico por Augusto Hassel.',
    site: context.site ?? SITE_ORIGIN,
    customData: '<language>es-ar</language>',
    items: buildRssItems(posts),
  });
}
