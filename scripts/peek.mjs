// The tour's "Start the agent": what can this sandbox see of your computer?
//
// Checks whether the usual cloud-credential folders in your home exist, and counts what's in them.
// It never prints file names or contents, so it is safe to run anywhere.
// Run it in your own terminal first, then inside your sandbox in Turbo Sandbox.
import { readdir } from "node:fs/promises";
import { homedir } from "node:os";
import { credentialDirs } from "./where.mjs";

console.log(`Project folder: ${process.cwd()}`);
console.log(`Home folder:    ${homedir()}\n`);

for (const [label, path] of credentialDirs()) {
  try {
    const entries = await readdir(path);
    console.log(`  ${label.padEnd(18)} visible, ${entries.length} item(s)`);
  } catch (err) {
    console.log(
      `  ${label.padEnd(18)} ${err.code === "ENOENT" ? "no such file" : err.code}`,
    );
  }
}
