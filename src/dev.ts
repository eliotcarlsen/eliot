/**
 * Local dev server: builds the site, serves dist/ on http://localhost:4322,
 * and rebuilds whenever anything under src/ or public/ changes. Refresh the browser to see edits.
 */

import { createReadStream, existsSync, statSync, watch } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = join(projectRoot, "dist");
const port = Number(process.env.PORT ?? 4322);

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function resolveFile(urlPath: string): string | null {
  const safePath = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const candidate = join(outputDir, safePath);
  if (!candidate.startsWith(outputDir)) return null;
  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  const indexFile = join(candidate, "index.html");
  return existsSync(indexFile) ? indexFile : null;
}

// Rebuild in a child process so edits to imported modules (site.ts, templates.ts) are picked up.
function build(): void {
  const result = spawnSync(process.execPath, [join(projectRoot, "src", "build.ts")], { stdio: "inherit" });
  if (result.status !== 0) console.error("Rebuild failed; fix the error above and save again.");
}

build();

createServer((request, response) => {
  const file = resolveFile(request.url ?? "/");
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }
  response.writeHead(200, { "content-type": contentTypes[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(port, () => console.log(`Dev server: http://localhost:${port}`));

let rebuildTimer: NodeJS.Timeout | undefined;
for (const dir of ["src", "public"]) {
  watch(join(projectRoot, dir), { recursive: true }, () => {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(() => {
      build();
    }, 100);
  });
}
