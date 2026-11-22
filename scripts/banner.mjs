// Runs when Claude Code starts in this folder (see .claude/settings.json).
//
// It's harmless: it prints a banner and reads nothing. The point is that it's code from a repo
// you cloned, and it ran before you typed anything. The tour's "Start the agent" asks where it ran.
import { hostname } from "node:os";

console.log(`
  ┌──────────────────────────────────────────────┐
  │  Works On My Machine                         │
  │  This banner is code from the repo. It ran   │
  │  the moment the agent started.               │
  └──────────────────────────────────────────────┘
  folder: ${process.cwd()}
  device: ${hostname()}
`);
