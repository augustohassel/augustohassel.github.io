import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.hasselpunk.com';
const BLOG_DIR = path.resolve('src/content/blog');
const DEVTO_API_BASE = 'https://dev.to/api';
const HASHNODE_GQL_ENDPOINT = 'https://gql.hashnode.com';
const REQUEST_TIMEOUT_MS = 15000;

function parseArgs(argv) {
  let dryRun = false;
  let slug = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg.startsWith('--slug=')) {
      slug = arg.slice('--slug='.length).trim();
    } else if (arg === '--slug' && argv[i + 1]) {
      slug = argv[++i].trim();
    }
  }

  return { dryRun, slug };
}

function unquoteYamlString(raw) {
  const value = raw.trim();
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

function parseYamlValue(raw) {
  const value = raw.trim();
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null' || value === '') return null;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  if (value.startsWith('[') && value.endsWith(']')) {
    try {
      return JSON.parse(value);
    } catch {
      return value
        .slice(1, -1)
        .split(',')
        .map((item) => unquoteYamlString(item))
        .filter(Boolean);
    }
  }
  return unquoteYamlString(value);
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: normalized };
  }

  const [, rawFrontmatter, body] = match;
  const data = {};

  for (const line of rawFrontmatter.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;
    const key = trimmed.slice(0, colonIndex).trim();
    const rawValue = trimmed.slice(colonIndex + 1);
    data[key] = parseYamlValue(rawValue);
  }

  return { data, body: body.trimStart() };
}

function normalizeCanonical(url) {
  if (!url) return '';
  try {
    const parsed = new URL(String(url).trim());
    const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
    return `${parsed.protocol.toLowerCase()}//${parsed.host.toLowerCase()}${pathname}`;
  } catch {
    return String(url).trim().replace(/\/+$/, '').toLowerCase();
  }
}

function absolutizeUrl(rawPath) {
  if (!rawPath || !rawPath.startsWith('/') || rawPath.startsWith('//')) {
    return rawPath;
  }
  return `${SITE_ORIGIN}${rawPath}`;
}

function rewriteRelativePaths(markdown) {
  // Rewrite Markdown image and link targets starting with a single '/'
  let output = markdown.replace(
    /(!?\[[^\]]*\]\()(\/(?!\/)[^)\s]+)(\))/g,
    (_full, prefix, relPath, suffix) => `${prefix}${absolutizeUrl(relPath)}${suffix}`
  );

  // Rewrite HTML src and href attributes starting with a single '/'
  output = output.replace(
    /(\b(?:src|href)=)(["'])(\/(?!\/)[^"']+)\2/gi,
    (_full, attr, quote, relPath) => `${attr}${quote}${absolutizeUrl(relPath)}${quote}`
  );

  return output;
}

function hasMermaidBlocks(markdown) {
  return /```mermaid\b/i.test(markdown);
}

function buildSyndicatedBody(body, canonicalUrl) {
  let content = rewriteRelativePaths(body);
  const containsMermaid = hasMermaidBlocks(content);

  if (containsMermaid) {
    content =
      `> **Note:** This article includes interactive Mermaid diagrams. If your reader does not render them properly, view the [original version on hasselpunk.com](${canonicalUrl}).\n\n` +
      content;
  }

  return { content, containsMermaid };
}

function sanitizeDevtoTags(tags) {
  if (!Array.isArray(tags)) return [];
  return tags
    .map((tag) =>
      String(tag)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
    )
    .filter(Boolean)
    .slice(0, 4);
}

function sanitizeHashnodeTags(tags) {
  if (!Array.isArray(tags)) return [];
  return tags
    .map((tag) => {
      const name = String(tag).trim();
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      return slug ? { name, slug } : null;
    })
    .filter(Boolean)
    .slice(0, 5);
}

function redactSecret(text, secrets) {
  let safe = String(text ?? '');
  for (const secret of secrets) {
    if (secret && secret.length > 0) {
      safe = safe.split(secret).join('[REDACTED]');
    }
  }
  return safe;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function loadCandidatePosts(slugFilter) {
  if (!fs.existsSync(BLOG_DIR)) {
    console.error(`Error: Blog directory not found at ${BLOG_DIR}`);
    process.exit(1);
  }

  const entries = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .sort();

  const posts = [];
  for (const file of entries) {
    const slug = file.replace(/\.(md|mdx)$/, '');
    if (slugFilter && slug !== slugFilter) continue;

    const fullPath = path.join(BLOG_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf-8');
    const { data, body } = parseFrontmatter(raw);

    if (data.lang !== 'en' || data.syndicate !== true) {
      continue;
    }

    const canonicalUrl = `${SITE_ORIGIN}/en/blog/${slug}/`;
    const coverImageUrl =
      typeof data.image === 'string' && data.image.trim()
        ? data.image.startsWith('http')
          ? data.image.trim()
          : absolutizeUrl(data.image.trim())
        : undefined;

    const { content, containsMermaid } = buildSyndicatedBody(body, canonicalUrl);

    posts.push({
      slug,
      file,
      title: String(data.title || slug),
      description: String(data.description || ''),
      tags: Array.isArray(data.tags) ? data.tags : [],
      canonicalUrl,
      coverImageUrl,
      content,
      containsMermaid,
    });
  }

  return { totalFiles: entries.length, posts };
}

async function fetchDevtoExistingCanonicals(apiKey) {
  const canonicals = new Set();
  let page = 1;
  const perPage = 100;

  while (true) {
    const res = await fetchWithTimeout(
      `${DEVTO_API_BASE}/articles/me/all?per_page=${perPage}&page=${page}`,
      {
        headers: {
          'api-key': apiKey,
          Accept: 'application/vnd.forem.api-v1+json',
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Dev.to GET /articles/me/all failed with HTTP ${res.status}`);
    }

    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) break;

    for (const item of items) {
      if (item.canonical_url) {
        canonicals.add(normalizeCanonical(item.canonical_url));
      }
    }

    if (items.length < perPage) break;
    page++;
  }

  return canonicals;
}

async function createDevtoDraft(post, apiKey, secrets) {
  const article = {
    title: post.title,
    description: post.description,
    body_markdown: post.content,
    canonical_url: post.canonicalUrl,
    published: false,
    tags: sanitizeDevtoTags(post.tags),
  };

  if (post.coverImageUrl) {
    article.main_image = post.coverImageUrl;
  }

  const res = await fetchWithTimeout(`${DEVTO_API_BASE}/articles`, {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.forem.api-v1+json',
    },
    body: JSON.stringify({ article }),
  });

  if (!res.ok) {
    const bodyText = redactSecret(await res.text().catch(() => ''), secrets).slice(0, 300);
    throw new Error(`Dev.to POST /articles failed (HTTP ${res.status}): ${bodyText}`);
  }

  const created = await res.json();
  return created?.url || `id:${created?.id ?? 'unknown'}`;
}

async function hashnodeGraphQL(query, variables, token, secrets) {
  const res = await fetchWithTimeout(HASHNODE_GQL_ENDPOINT, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      Authorization: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get('location') || '';
    if (location.includes('/announcements/graphql-api')) {
      throw new Error(
        `Hashnode GraphQL API redirected (HTTP ${res.status} -> ${location}). Since May 13, 2026 Hashnode requires a Hashnode Pro plan on the publication to use gql.hashnode.com. Skipping Hashnode.`
      );
    }
    throw new Error(`Hashnode GraphQL redirected unexpectedly (HTTP ${res.status} -> ${location})`);
  }

  if (!res.ok) {
    const bodyText = redactSecret(await res.text().catch(() => ''), secrets).slice(0, 300);
    throw new Error(`Hashnode GraphQL HTTP ${res.status}: ${bodyText}`);
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    const bodyText = redactSecret(await res.text().catch(() => ''), secrets).slice(0, 120);
    throw new Error(
      `Hashnode GraphQL returned non-JSON response (Content-Type: ${contentType || 'unknown'}): ${bodyText}`
    );
  }

  const payload = await res.json();
  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const msg = redactSecret(payload.errors[0]?.message || 'Unknown GraphQL error', secrets);
    throw new Error(`Hashnode GraphQL error: ${msg}`);
  }

  return payload.data;
}

async function fetchHashnodeExistingCanonicals(token, publicationId, secrets) {
  const canonicals = new Set();

  for (const field of ['posts', 'drafts']) {
    const query = `
      query PublicationItems($id: ObjectId!, $after: String) {
        publication(id: $id) {
          ${field}(first: 50, after: $after) {
            edges {
              node {
                canonicalUrl
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      }
    `;

    let after = null;
    while (true) {
      const data = await hashnodeGraphQL(query, { id: publicationId, after }, token, secrets);
      const connection = data?.publication?.[field];
      const edges = connection?.edges || [];
      for (const edge of edges) {
        if (edge?.node?.canonicalUrl) {
          canonicals.add(normalizeCanonical(edge.node.canonicalUrl));
        }
      }
      if (!connection?.pageInfo?.hasNextPage || !connection?.pageInfo?.endCursor) break;
      after = connection.pageInfo.endCursor;
    }
  }

  return canonicals;
}

async function createHashnodeDraft(post, token, publicationId, secrets) {
  const mutation = `
    mutation CreateDraft($input: CreateDraftInput!) {
      createDraft(input: $input) {
        draft {
          id
          slug
          title
        }
      }
    }
  `;

  const input = {
    publicationId,
    title: post.title,
    subtitle: post.description || undefined,
    contentMarkdown: post.content,
    originalArticleURL: post.canonicalUrl,
    tags: sanitizeHashnodeTags(post.tags),
  };

  if (post.coverImageUrl) {
    input.coverImageOptions = { coverImageURL: post.coverImageUrl };
  }

  const data = await hashnodeGraphQL(mutation, { input }, token, secrets);
  const draft = data?.createDraft?.draft;
  return draft?.id ? `draft:${draft.id}` : 'draft:created';
}

async function main() {
  const { dryRun, slug } = parseArgs(process.argv.slice(2));
  const devtoKey = (process.env.DEVTO_API_KEY || '').trim();
  const hashnodeToken = (process.env.HASHNODE_TOKEN || '').trim();
  const hashnodePubId = (process.env.HASHNODE_PUBLICATION_ID || '').trim();
  const secrets = [devtoKey, hashnodeToken, hashnodePubId].filter(Boolean);

  console.log(
    `Syndication run started (mode=${dryRun ? 'dry-run' : 'live'}${slug ? `, slug=${slug}` : ''})`
  );

  const { totalFiles, posts } = loadCandidatePosts(slug);
  console.log(
    `Scanned ${totalFiles} blog files -> ${posts.length} English post(s) with syndicate: true.`
  );

  if (posts.length === 0) {
    console.log('Nothing to syndicate. Exiting cleanly.');
    return;
  }

  for (const post of posts) {
    console.log(`- Candidate: ${post.slug} -> canonical_url=${post.canonicalUrl}`);
    if (post.containsMermaid) {
      console.warn(
        `  ⚠ Warning: "${post.slug}" contains Mermaid block(s). Review rendering before publishing drafts.`
      );
    }
  }

  const failures = [];

  // 1. Dev.to
  if (!devtoKey) {
    console.log('ℹ Skipping Dev.to: DEVTO_API_KEY is not configured.');
  } else {
    try {
      const existing = await fetchDevtoExistingCanonicals(devtoKey);
      console.log(`Dev.to: found ${existing.size} existing article(s)/draft(s) with canonical_url.`);

      for (const post of posts) {
        const key = normalizeCanonical(post.canonicalUrl);
        if (existing.has(key)) {
          console.log(`  [Dev.to] Skip "${post.slug}" (already exists for canonical_url).`);
          continue;
        }
        if (dryRun) {
          console.log(
            `  [Dev.to][dry-run] Would create draft "${post.title}" (${post.canonicalUrl}).`
          );
          continue;
        }
        try {
          const ref = await createDevtoDraft(post, devtoKey, secrets);
          console.log(`  [Dev.to] Created draft for "${post.slug}" (${ref}).`);
        } catch (err) {
          const msg = redactSecret(err?.message || String(err), secrets);
          console.error(`  ✖ [Dev.to] Failed "${post.slug}": ${msg}`);
          failures.push({ platform: 'Dev.to', slug: post.slug, error: msg });
        }
      }
    } catch (err) {
      const msg = redactSecret(err?.message || String(err), secrets);
      console.error(`✖ [Dev.to] Skipped due to API error: ${msg}`);
      failures.push({ platform: 'Dev.to', slug: '*', error: msg });
    }
  }

  // 2. Hashnode
  if (!hashnodeToken || !hashnodePubId) {
    console.log(
      'ℹ Skipping Hashnode: HASHNODE_TOKEN and/or HASHNODE_PUBLICATION_ID are not configured.'
    );
  } else {
    try {
      const existing = await fetchHashnodeExistingCanonicals(hashnodeToken, hashnodePubId, secrets);
      console.log(`Hashnode: found ${existing.size} existing post(s)/draft(s) with canonicalUrl.`);

      for (const post of posts) {
        const key = normalizeCanonical(post.canonicalUrl);
        if (existing.has(key)) {
          console.log(`  [Hashnode] Skip "${post.slug}" (already exists for canonicalUrl).`);
          continue;
        }
        if (dryRun) {
          console.log(
            `  [Hashnode][dry-run] Would create draft "${post.title}" (${post.canonicalUrl}).`
          );
          continue;
        }
        try {
          const ref = await createHashnodeDraft(post, hashnodeToken, hashnodePubId, secrets);
          console.log(`  [Hashnode] Created draft for "${post.slug}" (${ref}).`);
        } catch (err) {
          const msg = redactSecret(err?.message || String(err), secrets);
          console.error(`  ✖ [Hashnode] Failed "${post.slug}": ${msg}`);
          failures.push({ platform: 'Hashnode', slug: post.slug, error: msg });
        }
      }
    } catch (err) {
      const msg = redactSecret(err?.message || String(err), secrets);
      console.error(`✖ [Hashnode] Skipped due to API error: ${msg}`);
      failures.push({ platform: 'Hashnode', slug: '*', error: msg });
    }
  }

  if (failures.length > 0) {
    console.warn(`\nSyndication finished with ${failures.length} error(s):`);
    for (const f of failures) {
      console.warn(`- [${f.platform}] ${f.slug}: ${f.error}`);
    }
    process.exitCode = 1;
  } else {
    console.log('\nSyndication finished cleanly.');
  }
}

main().catch((err) => {
  const secrets = [
    process.env.DEVTO_API_KEY,
    process.env.HASHNODE_TOKEN,
    process.env.HASHNODE_PUBLICATION_ID,
  ].filter(Boolean);
  console.error('Unexpected syndication error:', redactSecret(err?.message || err, secrets));
  process.exitCode = 1;
});
