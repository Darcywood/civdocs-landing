#!/usr/bin/env node
/**
 * Submit CivDocs URLs to IndexNow after a production deploy.
 *
 * Choice: submit every URL from the live sitemap.xml on each production deploy.
 * Mapping changed source files to public URLs is fiddly in this Next.js app
 * (App Router pages, markdown blog slugs, and shared data files). The sitemap
 * is the list of URLs we want indexed, and IndexNow accepts up to 10,000 URLs
 * per request. This script never throws a failing exit code, so a submit error
 * cannot fail the deploy.
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs
 *   node scripts/indexnow-submit.mjs --dry-run
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'www.civdocs.com.au';
const SITE = `https://${HOST}`;
const SITEMAP_URL = `${SITE}/sitemap.xml`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10000;
const KEY_PATTERN = /^[a-f0-9]{32}$/;

const dryRun = process.argv.includes('--dry-run') || process.env.INDEXNOW_DRY_RUN === '1';

function log(message) {
  console.log(`[indexnow] ${message}`);
}

async function findKeyFile() {
  const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
  const entries = await readdir(publicDir);
  const keyFiles = entries.filter((name) => KEY_PATTERN.test(name.replace(/\.txt$/, '')) && name.endsWith('.txt'));
  if (keyFiles.length !== 1) {
    throw new Error(`Expected one 32 character hex IndexNow key file in public/, found ${keyFiles.length}`);
  }
  const fileName = keyFiles[0];
  const key = (await readFile(path.join(publicDir, fileName), 'utf8')).trim();
  if (!KEY_PATTERN.test(key) || fileName !== `${key}.txt`) {
    throw new Error('IndexNow key file name and contents must be the same 32 character hex key');
  }
  return { key, keyLocation: `${SITE}/${fileName}` };
}

function extractLocs(xml) {
  const urls = [];
  const pattern = /<loc>\s*([^<]+)\s*<\/loc>/gi;
  let match = pattern.exec(xml);
  while (match) {
    urls.push(match[1].trim());
    match = pattern.exec(xml);
  }
  return urls;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/xml,text/xml,text/plain,*/*' },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  return response.text();
}

async function collectSitemapUrls(sitemapUrl, seen = new Set()) {
  if (seen.has(sitemapUrl)) return [];
  seen.add(sitemapUrl);
  const xml = await fetchText(sitemapUrl);
  const locs = extractLocs(xml);
  const nestedSitemaps = locs.filter((loc) => loc.endsWith('.xml') || loc.includes('sitemap'));
  const pageUrls = locs.filter((loc) => !nestedSitemaps.includes(loc));
  const nested = [];
  for (const nestedUrl of nestedSitemaps) {
    nested.push(...(await collectSitemapUrls(nestedUrl, seen)));
  }
  return [...pageUrls, ...nested];
}

function uniqueSiteUrls(urls) {
  const unique = [];
  const seen = new Set();
  for (const raw of urls) {
    let parsed;
    try {
      parsed = new URL(raw);
    } catch {
      continue;
    }
    if (parsed.hostname !== HOST) continue;
    parsed.hash = '';
    const href = parsed.toString().replace(/\/$/, '') || SITE;
    const normalised = href === SITE ? `${SITE}/` : href;
    if (seen.has(normalised)) continue;
    seen.add(normalised);
    unique.push(normalised);
    if (unique.length >= MAX_URLS) break;
  }
  return unique;
}

async function submit(urls, key, keyLocation) {
  const body = {
    host: HOST,
    key,
    keyLocation,
    urlList: urls,
  };
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  log(`IndexNow responded ${response.status} ${response.statusText}${text ? `: ${text}` : ''}`);
  if (!response.ok) {
    throw new Error(`IndexNow submit failed with status ${response.status}`);
  }
}

async function main() {
  const { key, keyLocation } = await findKeyFile();
  log(`Using key file ${keyLocation}`);
  const sitemapUrls = uniqueSiteUrls(await collectSitemapUrls(SITEMAP_URL));
  log(`Collected ${sitemapUrls.length} URL(s) from ${SITEMAP_URL}`);
  if (sitemapUrls.length === 0) {
    throw new Error('No sitemap URLs found');
  }
  if (dryRun) {
    log('Dry run: not posting to IndexNow');
    log(`Would POST ${sitemapUrls.length} URL(s) to ${INDEXNOW_ENDPOINT}`);
    console.log(JSON.stringify({ host: HOST, key, keyLocation, urlCount: sitemapUrls.length, sample: sitemapUrls.slice(0, 5) }, null, 2));
    return;
  }
  await submit(sitemapUrls, key, keyLocation);
}

main().catch((error) => {
  console.error(`[indexnow] ${error instanceof Error ? error.message : error}`);
  console.error('[indexnow] Submit failed, but the deploy is left unchanged');
  process.exitCode = 0;
});
