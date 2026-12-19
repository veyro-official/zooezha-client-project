import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const publicImageDir = path.join(root, "public", "images");
const configText = fs.readFileSync(path.join(root, "app", "site-config.ts"), "utf8");
const basePath = configText.match(/BASE_PATH\s*=\s*["']([^"']+)["']/)?.[1];

if (!basePath) {
  throw new Error("Could not read BASE_PATH from app/site-config.ts");
}

const htmlPath = path.join(outDir, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const imagePrefix = `${basePath}/images/`;
const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag);
const problems = [];

function existsWithExactCase(rootDir, relativePath) {
  let current = rootDir;

  for (const segment of relativePath.split("/")) {
    if (!fs.existsSync(current) || !fs.readdirSync(current).includes(segment)) return false;
    current = path.join(current, segment);
  }

  return fs.existsSync(current) && fs.statSync(current).isFile();
}

if (imageTags.length === 0) {
  problems.push("No <img> tags found in out/index.html");
}

for (const [index, tag] of imageTags.entries()) {
  const src = tag.match(/\bsrc="([^"]+)"/i)?.[1];
  if (!src) {
    problems.push(`Image ${index + 1} has no src attribute`);
    continue;
  }

  if (!src.startsWith(imagePrefix)) {
    problems.push(`Image ${index + 1} has unexpected src: ${src}`);
    continue;
  }

  const relativePath = src.slice(basePath.length + 1).split(/[?#]/, 1)[0];
  if (!relativePath.startsWith("images/")) {
    problems.push(`Image ${index + 1} is outside the images directory: ${src}`);
    continue;
  }

  if (!existsWithExactCase(publicImageDir, relativePath.slice("images/".length))) {
    problems.push(`Image ${index + 1} does not match a file in public/images/: ${src}`);
  }

  if (!existsWithExactCase(outDir, relativePath)) {
    problems.push(`Image ${index + 1} is missing from the export: ${src}`);
  }
}

const faviconTag = html.match(/<link\b[^>]*rel="icon"[^>]*>/i)?.[0];
const faviconHref = faviconTag?.match(/\bhref="([^"]+)"/i)?.[1];
if (!faviconHref?.startsWith(imagePrefix)) {
  problems.push(`Favicon has unexpected href: ${faviconHref ?? "(not found)"}`);
} else {
  const faviconPath = faviconHref.slice(basePath.length + 1).split(/[?#]/, 1)[0];
  if (!existsWithExactCase(outDir, faviconPath)) {
    problems.push(`Favicon is missing from the export: ${faviconHref}`);
  }
}

if (problems.length > 0) {
  console.error("Export asset validation failed:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${imageTags.length} image tags and favicon under ${basePath}/images/ (exact filename case and exported files match).`);
}
