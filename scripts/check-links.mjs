import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const SITE_ORIGIN = 'https://www.hasselpunk.com';

if (!fs.existsSync(distDir)) {
  console.error(`Error: Directory dist not found at ${distDir}`);
  process.exit(1);
}

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of list) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(getAllHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

const requiredArtifacts = [
  'CNAME',
  'robots.txt',
  'llms.txt',
  'sitemap-index.xml',
  'rss.xml',
  path.join('en', 'rss.xml'),
  path.join('de', 'rss.xml'),
];

let hasErrors = false;
let linksChecked = 0;
let ogMetaChecked = 0;

for (const artifact of requiredArtifacts) {
  const artifactPath = path.join(distDir, artifact);
  if (!fs.existsSync(artifactPath)) {
    console.error(`✖ Missing required build artifact in dist/: "${artifact}"`);
    hasErrors = true;
    continue;
  }
  const stats = fs.statSync(artifactPath);
  if (!stats.isFile() || stats.size === 0) {
    console.error(`✖ Required build artifact is empty in dist/: "${artifact}"`);
    hasErrors = true;
  }
}

function resolveExistingTarget(basePath) {
  return (
    fs.existsSync(basePath) ||
    fs.existsSync(`${basePath}.html`) ||
    fs.existsSync(path.join(basePath, 'index.html'))
  );
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function extractMetaContent(html, attrName, metaKey) {
  const escapedKey = metaKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const firstOrder = new RegExp(
    `<meta\\s+[^>]*${attrName}=["']${escapedKey}["'][^>]*content=["']([^"']+)["'][^>]*>`,
    'i'
  );
  const reverseOrder = new RegExp(
    `<meta\\s+[^>]*content=["']([^"']+)["'][^>]*${attrName}=["']${escapedKey}["'][^>]*>`,
    'i'
  );
  return html.match(firstOrder)?.[1] ?? html.match(reverseOrder)?.[1] ?? null;
}

function checkImageMeta(html, relativeHtmlPath, attrName, metaKey) {
  const value = extractMetaContent(html, attrName, metaKey)?.trim();
  if (!value) {
    console.error(`✖ Missing ${attrName}="${metaKey}" meta tag in ${relativeHtmlPath}`);
    hasErrors = true;
    return;
  }

  ogMetaChecked++;

  if (!value.startsWith('https://') || /\s/.test(value)) {
    console.error(
      `✖ Invalid ${metaKey} in ${relativeHtmlPath}: "${value}" (must be a valid absolute https:// URL without unencoded spaces)`
    );
    hasErrors = true;
    return;
  }

  try {
    const parsed = new URL(value);
    if (parsed.origin === SITE_ORIGIN) {
      const decodedPath = safeDecode(parsed.pathname);
      const exists =
        resolveExistingTarget(path.join(distDir, parsed.pathname)) ||
        resolveExistingTarget(path.join(distDir, decodedPath));
      if (!exists) {
        console.error(
          `✖ Broken ${metaKey} asset in ${relativeHtmlPath}: "${value}" -> Target not found in dist/`
        );
        hasErrors = true;
      }
    }
  } catch {
    console.error(`✖ Malformed ${metaKey} URL in ${relativeHtmlPath}: "${value}"`);
    hasErrors = true;
  }
}

const htmlFiles = getAllHtmlFiles(distDir);

for (const filePath of htmlFiles) {
  const relativeHtmlPath = path.relative(distDir, filePath);
  const content = fs.readFileSync(filePath, 'utf-8');

  // 1. Validate internal href and src attributes
  const linkRegex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    const target = match[1].trim();

    // Skip external links, fragments, protocols
    if (
      !target ||
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('//') ||
      target.startsWith('#') ||
      target.startsWith('mailto:') ||
      target.startsWith('tel:') ||
      target.startsWith('javascript:') ||
      target.startsWith('data:')
    ) {
      continue;
    }

    linksChecked++;

    // Remove query params or fragment from target
    const cleanTarget = target.split('?')[0].split('#')[0];
    if (!cleanTarget) continue;

    const decodedTarget = safeDecode(cleanTarget);
    const candidates = decodedTarget === cleanTarget ? [cleanTarget] : [cleanTarget, decodedTarget];
    const exists = candidates.some((candidate) => {
      const targetPath = candidate.startsWith('/')
        ? path.join(distDir, candidate)
        : path.join(path.dirname(filePath), candidate);
      return resolveExistingTarget(targetPath);
    });

    if (!exists) {
      console.error(
        `✖ Broken link in ${relativeHtmlPath}: "${target}" -> Target not found in dist/`
      );
      hasErrors = true;
    }
  }

  // 2. Validate absolute og:image and twitter:image meta tags (and local asset existence)
  checkImageMeta(content, relativeHtmlPath, 'property', 'og:image');
  checkImageMeta(content, relativeHtmlPath, 'name', 'twitter:image');
}

if (hasErrors) {
  console.error(
    '\nBuild validation failed: One or more internal links, required SEO/RSS artifacts, or OG/Twitter image tags failed verification.'
  );
  process.exit(1);
} else {
  console.log(
    `✔ Verified ${linksChecked} internal links/assets, ${requiredArtifacts.length} required SEO/RSS artifacts, and ${ogMetaChecked} absolute OG/Twitter image tags across ${htmlFiles.length} HTML files without errors.`
  );
}
