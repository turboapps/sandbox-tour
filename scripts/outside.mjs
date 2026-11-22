// Run this in your own terminal, OUTSIDE Turbo, in your own copy of the repo: stops 2, 6 and 7.
//
// Shows what the tour's steps left on your computer: the install script's cache file,
// node_modules and the built app in this folder, and the scratch folder from before you started.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { cacheDir, scratchDir, short } from "./where.mjs";

const app =
  process.platform === "win32"
    ? join("desktop", "out", "WorksOnMyMachine.exe")
    : join("desktop", "out", "Works On My Machine.app");

const checks = [
  ["Install script's cache file", join(cacheDir(), "installed.txt")],
  ["node_modules in this folder", "node_modules"],
  ["Built app in this folder", app],
  ["Scratch folder's file", join(scratchDir, "still-here.txt")],
];

console.log(`On this computer, in ${process.cwd()}:\n`);
for (const [label, path] of checks) {
  console.log(
    `  ${existsSync(path) ? "present " : "not here"}  ${label.padEnd(28)} ${short(path)}`,
  );
}
