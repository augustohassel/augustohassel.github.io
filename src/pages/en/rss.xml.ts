import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { buildRssItems, getNativePostsByLocale } from '../../utils/blog';
import { SITE_ORIGIN } from '../../utils/seo';

export async function GET(context: APIContext) {
  const allPosts = await getCollection('blog');
  const posts = getNativePostsByLocale(allPosts, 'en');

  return rss({
    title: 'HasselPunk Blog — Augusto Hassel (English)',
    description:
      'Articles on software architecture, AI agents, evaluation harnesses, and startup lessons by Augusto Hassel.',
    site: context.site ?? SITE_ORIGIN,
    customData: '<language>en-us</language>',
    items: buildRssItems(posts),
  });
}
