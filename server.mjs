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

server.listen(port, "127.0.0.1", () => {
  console.log(`Works On My Machine is running at http://localhost:${port}`);
});
