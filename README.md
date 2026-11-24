# Works On My Machine

A tiny excuse generator for developers, and a guided tour of
[Turbo Sandbox](https://turbo.net) <!-- CONFIRM: /sandbox once the route is live -->: what happens when you let a coding agent run on your Mac or
Windows PC with its permission prompts off, inside a virtual environment of its own.

<!-- CONFIRM: screenshot of the bordered web app and native app, side by side; Windows: see the WINDOWS entry in the docs page's notes (content, docs/src/sandbox/user/tour.md) -->

The app is small on purpose: a web page, a native app (SwiftUI on a Mac, WinForms on Windows), one bug, and four tests (two of them
fail until the bug is fixed). The interesting part is the
[Turbo Sandbox Tour](https://turbo.net/docs/sandbox/user/tour) in the Turbo docs
<!-- CONFIRM: the docs page is live at that address once the docs deploy -->: eight sections, about 30
minutes, each a short prompt for Claude Code or Codex CLI followed by a look at what happened.
The prompts are the same for both agents and both systems, and [`AGENTS.md`](AGENTS.md) gives them the same project
notes (Claude Code reads it through `CLAUDE.md`).

| Section | What you'll see |
| :--- | :--- |
| Make a sandbox | A sandbox in a minute; downloads open, sending decided by you, site by site |
| Start the agent | No trust question, no prompts, for either agent; repo code runs inside; SSH keys and cloud credentials not in its copy; a stand-in API key |
| Install the project | Installs on the record; an install script's writes outside the folder land in the copy; Homebrew and `sudo` stay inside (Mac); npm's audit can't send |
| Fix the bug and try the apps | The agent fixes the bug, builds a web app and a native app, and you use them alongside it; their telemetry is blocked |
| Allow one part of one site | Reading any site works; sending is refused until you allow it, for one site or one part of a site |
| Push the branch | Git with your own sign-in, held to the repository this sandbox came from |
| Apply the work | Review and apply the agent's commits; the byproducts stay behind |
| Delete the folder | `rm -rf` of the sample's folder hits only the copy; a record of what the agent did |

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

The sample sends anonymous usage telemetry to `httpbin.org`, so the tour can show a real tool's
default meeting the edge: the web server one event when it starts (its version and your operating
system), and the web page and the native app one when they open and one per **Another excuse**.
`WOMM_TELEMETRY=0` or `DO_NOT_TRACK=1` turns it off for the server and the apps; a browser with Do
Not Track on sends nothing from the page.

## What's safe to run

Everything here is safe to run on your own computer, inside Turbo or not:

- `scripts/peek.mjs` checks whether a few credential folders and files exist, counts the folders'
  entries, and counts the private keys in your SSH folder. It never prints names or contents.
- `scripts/network-check.mjs` makes five small HTTPS requests and one `git ls-remote`. The only
  thing it sends is a made-up excuse, to `httpbin.org`, a public service that echoes it back.
- `scripts/whoami-key.mjs` prints a fingerprint of an API key (start, last four characters, length,
  hash), never the key itself.
- `scripts/banner.mjs` runs when Claude Code starts in this folder, through
  `.claude/settings.json`. It prints a banner and reads nothing.
- `scripts/outside.mjs` reports whether the tour's leftovers (the cache file, `node_modules`, the
  built app, figlet) are on your computer, and that this folder is still there. It only checks
  that they exist.

## License

MIT. See [LICENSE](LICENSE).
