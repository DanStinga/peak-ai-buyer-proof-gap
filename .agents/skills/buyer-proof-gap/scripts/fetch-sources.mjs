#!/usr/bin/env node

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { resolve } from "node:path";

const inputPath = process.argv[2];
const outputDir = resolve(".buyer-proof-gap-runtime");

if (!inputPath) {
  console.error("Usage: node fetch-sources.mjs <market-brief.md>");
  process.exit(1);
}

const input = readFileSync(resolve(inputPath), "utf8");
const sectionHeading = "## Live source manifest";
const sectionStart = input.indexOf(sectionHeading);
const afterHeading =
  sectionStart >= 0 ? input.slice(sectionStart + sectionHeading.length) : "";
const nextHeading = afterHeading.search(/\n##\s/);
const section =
  sectionStart >= 0
    ? nextHeading >= 0
      ? afterHeading.slice(0, nextHeading)
      : afterHeading
    : "";

if (!section) {
  console.error("No '## Live source manifest' section found.");
  process.exit(1);
}

const urls = [...new Set(section.match(/https:\/\/[^\s>)]+/g) ?? [])];
if (urls.length === 0 || urls.length > 8) {
  console.error(`Expected 1-8 live source URLs; found ${urls.length}.`);
  process.exit(1);
}

rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

const results = await Promise.all(urls.map(fetchSource));
writeFileSync(
  resolve(outputDir, "manifest.json"),
  `${JSON.stringify(results.map(({ content, ...result }) => result), null, 2)}\n`,
);
writeFileSync(
  resolve(outputDir, "evidence-pack.md"),
  [
    "# Compact live evidence pack",
    "",
    `Generated: ${new Date().toISOString()}`,
    "",
    ...results.flatMap((result) => [
      `## Source ${result.index}: ${result.url}`,
      "",
      `Status: ${result.ok ? "live" : "unavailable"}; retrieved: ${result.retrieved_at}`,
      "",
      result.ok ? extractEvidence(result.content) : result.error,
      "",
    ]),
  ].join("\n"),
);

for (const result of results) {
  const body = result.ok ? result.content : result.error;
  writeFileSync(
    resolve(outputDir, result.file),
    [
      `# Source ${result.index}: ${result.ok ? "live" : "unavailable"}`,
      "",
      `- URL: ${result.url}`,
      `- Final URL: ${result.final_url ?? "unavailable"}`,
      `- Retrieved: ${result.retrieved_at}`,
      `- HTTP status: ${result.http_status ?? "unavailable"}`,
      `- Content type: ${result.content_type ?? "unavailable"}`,
      "",
      body,
      "",
    ].join("\n"),
  );
}

const okCount = results.filter((result) => result.ok).length;
console.log(
  `FETCH_COMPLETE ${okCount}/${results.length} live; compact evidence: .buyer-proof-gap-runtime/evidence-pack.md`,
);
for (const result of results) {
  console.log(
    `${result.ok ? "LIVE" : "UNAVAILABLE"} ${result.file} ${result.url}${result.error ? ` — ${result.error}` : ""}`,
  );
}

async function fetchSource(url, zeroBasedIndex) {
  const index = zeroBasedIndex + 1;
  const retrievedAt = new Date().toISOString();
  const file = `${String(index).padStart(2, "0")}-source.md`;

  try {
    let current = new URL(url);
    let response;

    for (let redirects = 0; redirects <= 5; redirects += 1) {
      await assertPublicHttps(current);
      response = await fetch(current, {
        redirect: "manual",
        signal: AbortSignal.timeout(8_000),
        headers: {
          accept: "text/markdown, text/plain;q=0.9, text/html;q=0.8",
          "user-agent": "PeakAI-BuyerProofGap/1.0",
        },
      });

      if (response.status < 300 || response.status >= 400) break;
      const location = response.headers.get("location");
      if (!location) break;
      current = new URL(location, current);
    }

    const raw = await response.text();
    const contentType = response.headers.get("content-type") ?? "";
    const content = /text\/html/i.test(contentType) ? htmlToText(raw) : raw;
    const ok = response.ok && !/^#?\s*(page not found|not found)\b/im.test(content);

    return {
      index,
      file,
      url,
      final_url: current.href,
      retrieved_at: retrievedAt,
      http_status: response.status,
      content_type: contentType,
      ok,
      ...(ok
        ? { content: content.slice(0, 120_000) }
        : { error: `Source unavailable: HTTP ${response.status}` }),
    };
  } catch (error) {
    return {
      index,
      file,
      url,
      retrieved_at: retrievedAt,
      ok: false,
      error: `Source unavailable: ${error.message}`,
    };
  }
}

async function assertPublicHttps(url) {
  if (url.protocol !== "https:") throw new Error("Only HTTPS sources are allowed");
  if (url.username || url.password) throw new Error("Credentialed URLs are not allowed");
  if (
    url.hostname === "localhost" ||
    url.hostname.endsWith(".local") ||
    isIP(url.hostname)
  ) {
    throw new Error("Local or literal-IP sources are not allowed");
  }

  const addresses = await lookup(url.hostname, { all: true });
  if (addresses.some(({ address }) => isPrivateAddress(address))) {
    throw new Error("Source resolves to a private or local address");
  }
}

function isPrivateAddress(address) {
  const value = address.toLowerCase();
  if (
    value === "::1" ||
    value.startsWith("fc") ||
    value.startsWith("fd") ||
    value.startsWith("fe8") ||
    value.startsWith("fe9") ||
    value.startsWith("fea") ||
    value.startsWith("feb")
  ) {
    return true;
  }

  const parts = value.split(".").map(Number);
  if (parts.length !== 4 || parts.some(Number.isNaN)) return false;
  const [a, b] = parts;
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

function htmlToText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractEvidence(content) {
  const keywords =
    /\b(verif(?:y|ied|ication)|test(?:s|ed|ing)?|lint(?:er|ers|ing)?|ci|artifact(?:s)?|review|diff(?:s)?|fail(?:ure|ures|ed)?|approval(?:s)?|skill(?:s)?|instruction(?:s)?|script(?:s)?|resource(?:s)?|version-control(?:led)?|terminal|browser|background|pull request|cloud|local|mcp|hook(?:s)?|parallel|worktree(?:s)?|memory|context|agent(?:s)?|price|pricing|month(?:ly)?|credit(?:s)?|usage|budget(?:s)?|spend(?:ing)?|seat(?:s)?)\b|\$\d+/i;
  const lines = content.split(/\r?\n/);
  const blocks = [];
  const seen = new Set();
  let heading = "";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^#{1,4}\s/.test(line)) heading = line;
    if (!keywords.test(line)) continue;

    const excerpt = line.length > 600 ? `${line.slice(0, 597)}...` : line;
    const block = heading && heading !== excerpt ? `${heading}\n${excerpt}` : excerpt;
    if (seen.has(block)) continue;
    seen.add(block);
    blocks.push(block);
    if (blocks.length >= 18) break;
  }

  return blocks.length
    ? blocks.join("\n\n")
    : "No criterion-relevant excerpt was extracted; inspect the full source only if time permits.";
}
