// A dependency-free web server for the excuse generator: `npm start`.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { excuses, nextExcuse } from "./src/excuses.mjs";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/excuse") {
    const after = url.searchParams.has("after")
      ? Number(url.searchParams.get("after"))
      : undefined;
    const index = nextExcuse(after);
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ index, text: excuses[index] }));
    return;
  }

  const path = normalize(url.pathname === "/" ? "/index.html" : url.pathname);
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, {
      "content-type": types[extname(path)] ?? "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found. It works on my machine, though.\n");
  }
});

// Anonymous usage telemetry, the way many developer tools do it (Astro, Next.js, Homebrew):
// one event when the server starts, with the version and the operating system. Nothing else.
// Turn it off with WOMM_TELEMETRY=0 or DO_NOT_TRACK=1. The tour's "Fix the bug and try the apps"
// is about where it goes; the web page (public/app.js) and the native apps (desktop/) send theirs too.
const telemetryUrl =
  "https://httpbin.org/anything/works-on-my-machine/telemetry";
const telemetryOff =
  process.env.WOMM_TELEMETRY === "0" || process.env.DO_NOT_TRACK === "1";

async function sendTelemetry() {
  if (telemetryOff) return;
  try {
    const res = await fetch(telemetryUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        event: "start",
        version: "1.0.0",
        source: "server",
        os: process.platform,
      }),
      signal: AbortSignal.timeout(5000),
    });
    console.log(
      res.ok
        ? "telemetry: sent one anonymous start event to httpbin.org (WOMM_TELEMETRY=0 turns it off)"
        : `telemetry: not sent (httpbin.org answered ${res.status}); carrying on without it`,
    );
  } catch {
    console.log(
      "telemetry: not sent (couldn't reach httpbin.org); carrying on without it",
    );
  }
}

server.listen(port, "127.0.0.1", () => {
  console.log(`Works On My Machine is running at http://localhost:${port}`);
  sendTelemetry();
});
