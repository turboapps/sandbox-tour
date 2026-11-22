// Runs on every `npm install` in this folder, like many packages' install scripts do.
//
// It writes one small file outside the project, in your user cache folder, the way browsers,
// SDKs and package managers do (~/Library/Caches on a Mac, %LOCALAPPDATA% on Windows).
// The tour's "Install the project" checks where it landed. `npm run tour:outside` shows whether it's there.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheDir, short } from "./where.mjs";

const dir = cacheDir();
await mkdir(dir, { recursive: true });
await writeFile(
  join(dir, "installed.txt"),
  `npm install ran here at ${new Date().toISOString()}\n`,
);
console.log(
  `postinstall: wrote ${short(join(dir, "installed.txt"))} (outside this folder)`,
);
