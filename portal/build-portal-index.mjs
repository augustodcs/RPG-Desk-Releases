import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const postsDir = path.join(__dirname, 'posts');
const outPath = path.join(__dirname, 'portal-index.json');

const ALLOWED_CATEGORIES = new Set(['changelog', 'feed']);
const ALLOWED_BADGES = new Set([
  'MAJOR UPDATE',
  'FEATURE ADDITION',
  'FEATURE REMOVAL',
  'FEATURE UPGRADE',
  'HOTFIX',
  'DEVLOG',
  'EVENTO',
  'COMUNIDADE',
]);

function stripQuotes(raw) {
  const s = raw.trim();
  if (
    (s.startsWith('"') && s.endsWith('"') && s.length >= 2) ||
    (s.startsWith("'") && s.endsWith("'") && s.length >= 2)
  ) {
    return s.slice(1, -1);
  }
  return s;
}

function assertSafeHttpsUrl(rawUrl, fieldName, fileName) {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`[${fileName}] Campo "${fieldName}" contém URL inválida.`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`[${fileName}] Campo "${fieldName}" deve usar HTTPS.`);
  }
  return parsed.toString();
}

export function parseMarkdownPost(rawContent, fileName) {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) {
    throw new Error(`[${fileName}] Frontmatter YAML obrigatório (delimitado por ---) não encontrado.`);
  }

  const frontmatterLines = match[1].split('\n');
  const body = match[2].trim();
  const meta = {};

  for (const rawLine of frontmatterLines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx <= 0) {
      throw new Error(`[${fileName}] Linha inválida no frontmatter: "${line}"`);
    }
    const key = line.slice(0, colonIdx).trim();
    const val = stripQuotes(line.slice(colonIdx + 1));
    meta[key] = val;
  }

  const id = String(meta.id ?? '').trim();
  const title = String(meta.title ?? '').trim();
  const subtitle = String(meta.subtitle ?? '').trim();
  const category = String(meta.category ?? '').trim();
  const updateBadge = String(meta.updateBadge ?? '').trim();
  const versionRaw = String(meta.version ?? '').trim();
  const publishedAtRaw = String(meta.publishedAt ?? '').trim();
  const pinned = String(meta.pinned ?? '').trim().toLowerCase() === 'true';
  const coverImageUrl = assertSafeHttpsUrl(meta.coverImageUrl, 'coverImageUrl', fileName);
  const relatedPostIdRaw = String(meta.relatedPostId ?? '').trim();

  if (!id || !/^[a-z0-9][a-z0-9-]{1,80}$/.test(id)) {
    throw new Error(`[${fileName}] "id" obrigatório deve usar apenas minúsculas, números e hífen.`);
  }
  if (!title) {
    throw new Error(`[${fileName}] "title" obrigatório não informado.`);
  }
  if (!ALLOWED_CATEGORIES.has(category)) {
    throw new Error(`[${fileName}] "category" deve ser "changelog" ou "feed".`);
  }
  if (!ALLOWED_BADGES.has(updateBadge)) {
    throw new Error(
      `[${fileName}] "updateBadge" inválido (${updateBadge}). Valores aceitos: ${Array.from(ALLOWED_BADGES).join(', ')}`
    );
  }
  if (versionRaw && !/^\d+\.\d+\.\d+(?:-\d+)?$/.test(versionRaw)) {
    throw new Error(`[${fileName}] "version" inválida: "${versionRaw}"`);
  }
  if (relatedPostIdRaw && !/^[a-z0-9][a-z0-9-]{1,80}$/.test(relatedPostIdRaw)) {
    throw new Error(`[${fileName}] "relatedPostId" inválido: "${relatedPostIdRaw}"`);
  }
  const parsedDate = new Date(publishedAtRaw);
  if (!publishedAtRaw || Number.isNaN(parsedDate.getTime())) {
    throw new Error(`[${fileName}] "publishedAt" inválido (use ISO 8601, ex: 2026-12-09T21:45:00-03:00).`);
  }
  if (!body) {
    throw new Error(`[${fileName}] Corpo da postagem não pode estar vazio.`);
  }
  if (/<\s*script|javascript:|onerror\s*=|onload\s*=/i.test(body)) {
    throw new Error(`[${fileName}] Conteúdo inseguro detectado no Markdown.`);
  }

  return {
    id,
    title,
    subtitle: subtitle || null,
    category,
    updateBadge,
    version: versionRaw || null,
    pinned,
    publishedAt: parsedDate.toISOString(),
    coverImageUrl,
    relatedPostId: relatedPostIdRaw || null,
    bodyMarkdown: body,
  };
}

function collectMarkdownFilesRecursive(rootDir, currentDir = rootDir) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFilesRecursive(rootDir, fullPath));
    } else if (
      entry.isFile() &&
      entry.name.endsWith('.md') &&
      entry.name.toLowerCase() !== 'readme.md'
    ) {
      const relPath = path.relative(rootDir, fullPath).split(path.sep).join('/');
      results.push(relPath);
    }
  }

  return results.sort();
}

export function buildPortalIndex(targetPostsDir = postsDir, targetOutPath = outPath) {
  fs.mkdirSync(targetPostsDir, { recursive: true });
  const files = collectMarkdownFilesRecursive(targetPostsDir);

  const seenIds = new Set();
  const posts = [];

  for (const relFile of files) {
    const raw = fs.readFileSync(path.join(targetPostsDir, relFile), 'utf8');
    const parsed = parseMarkdownPost(raw, relFile);

    if (relFile.startsWith('feed/') && parsed.category !== 'feed') {
      throw new Error(
        `[${relFile}] Arquivos dentro de portal/posts/feed/ devem usar category: "feed" (encontrado "${parsed.category}").`
      );
    }
    if (relFile.startsWith('changelog/') && parsed.category !== 'changelog') {
      throw new Error(
        `[${relFile}] Arquivos dentro de portal/posts/changelog/ devem usar category: "changelog" (encontrado "${parsed.category}").`
      );
    }

    if (seenIds.has(parsed.id)) {
      throw new Error(`ID duplicado detectado em portal/posts: "${parsed.id}" (${relFile})`);
    }
    seenIds.add(parsed.id);
    posts.push(parsed);
  }

  posts.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const dateCmp = b.publishedAt.localeCompare(a.publishedAt);
    if (dateCmp !== 0) return dateCmp;
    return a.id.localeCompare(b.id);
  });

  const latestPublished = posts.reduce(
    (max, p) => (p.publishedAt > max ? p.publishedAt : max),
    '2026-01-01T00:00:00.000Z'
  );

  const output = {
    formatVersion: 1,
    generatedAt: latestPublished,
    posts,
  };

  fs.writeFileSync(targetOutPath, JSON.stringify(output, null, 2) + '\n', 'utf8');
  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = buildPortalIndex();
  console.log(`Portal index gerado com sucesso: ${result.posts.length} postagem(ns) em ${outPath}`);
}
