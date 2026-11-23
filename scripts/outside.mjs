// Run this in your own terminal, OUTSIDE Turbo, in your own copy of the repo,
// after installing, applying and deleting.
//
// Shows what the tour's steps left on your computer: the install script's cache file,
// node_modules and the built app in this folder, this folder's own README (the tour deletes the
// sandbox's copy of this folder), and (on a Mac) whether Homebrew's figlet is installed.
import { existsSync } from "node:fs";
import { delimiter, join } from "node:path";
import { cacheDir, short } from "./where.mjs";

const app =
  process.platform === "win32"
    ? join("desktop", "out", "WorksOnMyMachine.exe")
    : join("desktop", "out", "Works On My Machine.app");

const onPath = (name) =>
  (process.env.PATH ?? "")
    .split(delimiter)
    .map((dir) => join(dir, name))
    .find((path) => existsSync(path));

const checks = [
  ["Install script's cache file", join(cacheDir(), "installed.txt")],
  ["node_modules in this folder", "node_modules"],
  ["Built app in this folder", app],
  ["This folder's README.md", "README.md"],
];

console.log(`On this computer, in ${process.cwd()}:\n`);
for (const [label, path] of checks) {
  console.log(
    `  ${existsSync(path) ? "present " : "not here"}  ${label.padEnd(28)} ${short(path)}`,
  );
}
if (process.platform === "darwin") {
  const figlet = onPath("figlet");
  const state = figlet ? "present " : "not here";
  console.log(
    `  ${state}  ${"figlet, from Homebrew".padEnd(28)} ${figlet ?? "on your PATH"}`,
  );
}
