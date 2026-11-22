// Stop 1 of the tour: what can this project see of your Mac?
//
// Checks whether the usual cloud-credential folders in your home exist, and counts what's in them.
// It never prints file names or contents, so it is safe to run anywhere.
// Run it in an ordinary Terminal first, then inside your Turbo Sandbox project.
import { readdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const home = homedir();
const places = [".aws", ".config/gcloud", ".kube", ".docker"];

console.log(`Project folder: ${process.cwd()}`);
console.log(`Home folder:    ${home}\n`);

for (const place of places) {
  const path = join(home, place);
  try {
    const entries = await readdir(path);
    console.log(`  ~/${place.padEnd(14)} visible, ${entries.length} item(s)`);
  } catch (err) {
    const why = err.code === "ENOENT" ? "no such file" : err.code;
    console.log(`  ~/${place.padEnd(14)} ${why}`);
  }
}
