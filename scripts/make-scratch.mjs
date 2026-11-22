// Stop 7 of the tour. Run this in your own terminal, OUTSIDE Turbo, before you start.
// It makes a folder in your home with one file in it, so you have something to delete later.
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const dir = join(homedir(), "works-on-my-machine-scratch");
await mkdir(dir, { recursive: true });
await writeFile(
  join(dir, "still-here.txt"),
  "If you can read this after the tour's last stop, the delete hit the copy.\n",
);
console.log(`made ${dir}`);
