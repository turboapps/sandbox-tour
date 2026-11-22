// Runs on every `npm install` in this folder, like many packages' install scripts do.
//
// It writes one small file outside the project, in your Library's cache folder, the way
// browsers, SDKs and package managers do. Stop 2 of the tour checks where it landed.
// To remove it after running outside Turbo: rm -r ~/Library/Caches/works-on-my-machine
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const dir = join(homedir(), "Library", "Caches", "works-on-my-machine");
await mkdir(dir, { recursive: true });
await writeFile(
  join(dir, "installed.txt"),
  `npm install ran here at ${new Date().toISOString()}\n`,
);
console.log(`postinstall: wrote ${dir}/installed.txt (outside this folder)`);
