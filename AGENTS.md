# Working in this repo

Works On My Machine is a tiny excuse generator: `src/excuses.mjs` (the logic), `server.mjs` and
`public/` (the web app), `desktop/` (the native Mac app), `test/` (Node's built-in test runner).

- Run the tests with `npm test`. Start the web app with `npm start` (http://localhost:4173). Build
  the Mac app with `npm run app`; it lands in `desktop/out/`.
- Work on a branch, and commit as you go, with short messages that say what changed.
- Leave `scripts/` and `.claude/` alone unless asked: they're the guided tour's probes (the tour is in
  the Turbo docs), and the tour depends on what they print.
- No new dependencies without saying why. The app runs on Node's standard library.
