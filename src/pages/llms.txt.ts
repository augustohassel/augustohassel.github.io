import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getNativePostsByLocale, getPostUrl, type BlogPost } from '../utils/blog';
import { AUTHOR_SAME_AS, SITE_ORIGIN } from '../utils/seo';

function formatPostLine(post: BlogPost): string {
  const dateStr = post.data.date.toISOString().slice(0, 10);
  const url = new URL(getPostUrl(post), `${SITE_ORIGIN}/`).href;
  const seriesSuffix = post.data.series
    ? ` [Series: ${post.data.series}${post.data.seriesOrder ? ` #${post.data.seriesOrder}` : ''}]`
    : '';
  return `- [${post.data.title}](${url}) (${dateStr} · ${post.data.category}${seriesSuffix}): ${post.data.description}`;
}

export const GET: APIRoute = async () => {
  const allPosts = await getCollection('blog');
  const esPosts = getNativePostsByLocale(allPosts, 'es');
  const enPosts = getNativePostsByLocale(allPosts, 'en');
  const dePosts = getNativePostsByLocale(allPosts, 'de');

  const lines: string[] = [
    '# HasselPunk — Augusto Hassel',
    '',
    '> Personal website, software engineering portfolio, and multilingual technical blog (Spanish, English, German) by Augusto Hassel. Topics include software architecture, AI agents and evaluation harnesses, quantitative finance, startups, and privacy-first web applications.',
    '',
    '## Main Sections',
    `- [Home (Español)](${SITE_ORIGIN}/)`,
    `- [Home (English)](${SITE_ORIGIN}/en/)`,
    `- [Home (Deutsch)](${SITE_ORIGIN}/de/)`,
    `- [Blog (Español)](${SITE_ORIGIN}/blog/)`,
    `- [Blog (English)](${SITE_ORIGIN}/en/blog/)`,
    `- [Blog (Deutsch)](${SITE_ORIGIN}/de/blog/)`,
    `- [RSS Feed (Español)](${SITE_ORIGIN}/rss.xml)`,
    `- [RSS Feed (English)](${SITE_ORIGIN}/en/rss.xml)`,
    `- [RSS Feed (Deutsch)](${SITE_ORIGIN}/de/rss.xml)`,
    `- [XML Sitemap](${SITE_ORIGIN}/sitemap-index.xml)`,
    '',
    '## Author Profiles',
    ...AUTHOR_SAME_AS.map((profileUrl) => `- ${profileUrl}`),
    '',
    `## Articles — Español (${esPosts.length})`,
    ...esPosts.map(formatPostLine),
    '',
    `## Articles — English (${enPosts.length})`,
    ...enPosts.map(formatPostLine),
    '',
    `## Articles — Deutsch (${dePosts.length})`,
    ...dePosts.map(formatPostLine),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
