// Guards what the repository may contain, for CI and before every commit:
//
// 1. public/ holds only the images the demo-media generator drew, byte for
//    byte (scripts/demo-media/checksums.json), and each carries no EXIF, XMP,
//    IPTC or ICC metadata;
// 2. no other raster, video, PDF, design or environment file is tracked
//    anywhere (photographs, captures, CVs, design sources, secrets);
// 3. no tracked file is unexpectedly large.
//
// Usage: npm run check:assets
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const checksums = JSON.parse(readFileSync(path.join(root, "scripts", "demo-media", "checksums.json"), "utf8"));

/** Tracked files plus untracked ones that are not ignored: what a commit could include. */
const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" })
  .split("\n")
  .filter(Boolean)
  .filter((file) => {
    try {
      return statSync(path.join(root, file)).isFile();
    } catch {
      return false; // deleted in the working tree
    }
  });

const problems = [];
const binary = /\.(png|jpe?g|gif|webp|avif|bmp|tiff?|heic|psd|pen|fig|sketch|xd|pdf|mp4|webm|mov|zip|7z|rar)$/i;
const MAX_BYTES = 512 * 1024;

for (const file of files) {
  const base = path.basename(file);
  if (/^\.env(\..+)?$/.test(base) && base !== ".env.example") problems.push(`${file}: environment files stay out of Git`);
  if (/\.(pem|key|p12|pfx|ovpn|crt)$/i.test(base)) problems.push(`${file}: key or certificate file`);
  if (binary.test(file) && !/^public\/media\/[a-z0-9-]+\.webp$/.test(file)) problems.push(`${file}: binary asset outside public/media`);
  if (file.startsWith("public/") && !file.startsWith("public/media/")) problems.push(`${file}: public/ serves only public/media`);
  const size = statSync(path.join(root, file)).size;
  if (size > MAX_BYTES && file !== "package-lock.json") problems.push(`${file}: ${(size / 1024).toFixed(0)} KB, over the ${MAX_BYTES / 1024} KB limit`);
}

const served = files.filter((file) => file.startsWith("public/media/"));
const expected = Object.keys(checksums).map((id) => `public/media/${id}.webp`);
for (const file of expected) if (!served.includes(file)) problems.push(`${file}: listed in checksums.json but missing`);
for (const file of served) {
  const id = path.basename(file, ".webp");
  const entry = checksums[id];
  if (!entry) {
    problems.push(`${file}: not drawn by scripts/demo-media (no checksum)`);
    continue;
  }
  const bytes = readFileSync(path.join(root, file));
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  if (sha256 !== entry.sha256) problems.push(`${file}: differs from the generated image`);
  const meta = await sharp(bytes).metadata();
  for (const key of ["exif", "xmp", "iptc", "icc"]) if (meta[key]) problems.push(`${file}: carries ${key.toUpperCase()} metadata`);
}

if (problems.length) {
  console.error(`Asset check failed (${problems.length}):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`Asset check passed: ${files.length} files, ${served.length} generated images, no metadata, nothing unexpected.`);
