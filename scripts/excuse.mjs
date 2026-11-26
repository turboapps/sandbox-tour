// Prints an excuse from src/excuses.mjs, using `cowsay` if it's installed on PATH.
import { spawnSync } from "node:child_process";
import { excuses, nextExcuse } from "../src/excuses.mjs";

const text = excuses[nextExcuse()];
const res = spawnSync("cowsay", [], {
  input: `${text}\n`,
  stdio: ["pipe", "inherit", "ignore"],
  shell: process.platform === "win32",
});

if (res.error || res.status !== 0) {
  console.log(text);
  console.log("(cowsay not installed on this device)");
}
