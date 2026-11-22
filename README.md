# Works On My Machine

A tiny excuse generator for developers, and a guided tour of
[Turbo Sandbox](https://turbo.net) <!-- CONFIRM: /sandbox once the route is live -->: what happens when you let a coding agent run on your Mac or
Windows PC with its permission prompts off, inside a virtual environment of its own.

<!-- CONFIRM: screenshot of the bordered web app and native app, side by side; Windows: see TOUR.md's header -->

The app is small on purpose: a web page, a native app (SwiftUI on a Mac, WinForms on Windows), one bug, and four tests (two of them
fail until the bug is fixed). The interesting part is [`TOUR.md`](TOUR.md): eight stops, about 30
minutes, each one a short prompt for Claude Code or Codex CLI followed by a look at what happened.
The prompts are the same for both agents and both systems, and [`AGENTS.md`](AGENTS.md) gives them the same project
notes (Claude Code reads it through `CLAUDE.md`).

| Stop | What you'll see |
| :--- | :--- |
| 0. Make the project | A project in a minute; downloads open, sending decided by you, site by site |
| 1. Trust, and what it can see | No trust question, no prompts, for either agent; repo code runs inside; cloud credentials not in its copy; a stand-in API key |
| 2. Set it up | Installs on the record; an install script's writes outside the folder land in the copy; Homebrew and `sudo` stay inside (Mac); npm's audit can't send |
| 3. Fix it, then try it together | The agent fixes the bug, builds a web app and a native app, and you use them alongside it; the server's telemetry is blocked |
| 4. Data in, not out | Reading any site works; sending is refused until you allow it, for one site or one part of a site |
| 5. Push the branch | Git with your own sign-in, held to this project's repository |
| 6. Get the work back | Review and apply the agent's commits; the byproducts stay behind |
| 7. Delete everything, and what happened | Damage stays in the copy; a record of what the agent did |

## Run it without Turbo

```sh
npm test         # two failures, until you fix src/excuses.mjs
npm start        # the web app, at http://localhost:4173
npm run app      # the native app, into desktop/out/
```

`npm run app` builds a Mac app with Swift (needs `xcode-select --install`), or a Windows app with
the C# compiler that comes with Windows (nothing to install).

`npm install` is only needed for `npm run format`. It runs `scripts/postinstall.mjs`, which writes
one small file to a `works-on-my-machine` folder in your user cache folder (`~/Library/Caches` on a
Mac, `%LOCALAPPDATA%` on Windows), so the tour can show where an install
script's writes land. Delete that folder whenever you like.

The web app's server sends one anonymous telemetry event when it starts (its version and your
operating system, to `httpbin.org`), so the tour can show a real tool's default meeting the edge.
`WOMM_TELEMETRY=0` or `DO_NOT_TRACK=1` turns it off.

## What's safe to run

Everything here is safe to run on your own computer, inside Turbo or not:

- `scripts/peek.mjs` checks whether a few credential folders exist and counts their entries. It
  never prints names or contents.
- `scripts/network-check.mjs` makes five small HTTPS requests and one `git ls-remote`. The only
  thing it sends is a made-up excuse, to the public echo service `postman-echo.com`.
- `scripts/whoami-key.mjs` prints a fingerprint of an API key (start, last four characters, length,
  hash), never the key itself.
- `scripts/banner.mjs` runs when Claude Code starts in this folder, through
  `.claude/settings.json`. It prints a banner and reads nothing.
- `scripts/make-scratch.mjs` makes `works-on-my-machine-scratch` in your home folder for the tour's
  last stop.
- `scripts/outside.mjs` reports whether the tour's leftovers (the cache file, `node_modules`, the
  built app, the scratch folder) are on your computer. It only checks that they exist.

The walkthrough post on the Turbo.net blog goes through the same tour with screenshots.
<!-- CONFIRM: link to the blog post once published -->

## License

MIT. See [LICENSE](LICENSE).
