import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

// Materialize pointers only into static build outputs, not the source tree.
const outputs = process.argv.slice(2);
const destinations = (outputs.length ? outputs : [
  "dist/client",
  ".output/public",
  ".output/client",
  ".vercel/output/static",
]).filter((directory) => existsSync(directory));

if (destinations.length === 0) {
  throw new Error("No static build output found. Build the app for your host first.");
}

const pointers = [
  "src/assets/azmera_jobs_logo.jpg.asset.json",
  "src/assets/azmera_jobs_symbol.jpg.asset.json",
];
const temporary = await mkdtemp(join(tmpdir(), "azmera-branding-"));

try {
  // Finish all downloads before changing output; never hide a broken export.
  const downloads = [];
  for (const pointer of pointers) {
    const asset = JSON.parse(await readFile(pointer, "utf8"));
    if (!/^\/__l5e\/assets-v1\/[a-f0-9-]+\/[a-zA-Z0-9_.-]+$/.test(asset.url)) {
      throw new Error(`Invalid branding asset path in ${pointer}`);
    }
    const local = join(temporary, asset.original_filename);
    execFileSync("lovable-assets", ["get", "--file", pointer, "--output", local], {
      stdio: "pipe",
    });
    const bytes = await readFile(local);
    if (bytes.length !== asset.size || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
      throw new Error(`Downloaded branding image failed validation: ${pointer}`);
    }
    downloads.push({ local, relative: asset.url.slice(1) });
  }

  for (const output of destinations) {
    for (const image of downloads) {
      const destination = resolve(output, image.relative);
      await mkdir(dirname(destination), { recursive: true });
      await copyFile(image.local, destination);
    }
    console.log(`Original Azmera logos included in ${output}`);
  }
} finally {
  await rm(temporary, { recursive: true, force: true });
}