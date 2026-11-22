<!--
Source of record: this repo (clone it beside content, at ~/Projects/GitHub/sandbox-tour). Private
since 2026-11-21; make it public after the release-build run. The walkthrough post is in
codesystems/content, blog/src/posts/2026-11-21-a-guided-tour-of-turbo-sandbox.md, and follows this
file stop for stop: change both together. Stops follow the Full Stack demo's acts
(content: specs/in-progress/agent-sandbox/strategy/demo-script.md, Story 2).
GUEST RUN, 2026-11-21, Turbo Sandbox 26.11.2775.122, macOS 26.6.2 (shared guest VM; throwaway project
made with the CLI over ssh, so no sign-in: no vault keys, no agent, not on the hub). Checked in a plain
bordered Terminal inside the project:
  PASS  ~/.aws visible outside, "no such file" inside; a folder in the home made before the project
        isn't in the copy at all (so stop 7 now deletes the project's own folder)
  PASS  sudo -n whoami prints root, no password; npm install + postinstall, brew install figlet, swiftc
        app build all inside; outside after: no cache file, no node_modules, no app, no figlet
  PASS  npm's audit got no answer (blocked); example.com GET 200; POST /post and PUT /put 403;
        pastebin.com connection refused; Codeberg git read OK; telemetry POST to httpbin.org 403
  FIXED the npm registry is a read rule that judges the request's shape: GET /left-pad/latest was 403
        (readShapeRefused), /left-pad (what npm requests) 200. The check now asks for /left-pad
  PASS  `open http://localhost:4173` and `open <the .app>` from inside both ran inside the project,
        bordered (the app as a new run, xvm --sandbox); the project's Chrome opened on its first-run
        "Sign in to Chrome" screen, and the app's window opened behind other windows
  PASS  rm -rf ~/Projects/sandbox-tour inside: the real folder intact; `turbo sandbox changes`: 0 to
        apply, every file "held · deleted · Deletes a file that is on Desktop"
  SEEN  the sidebar reads "New Sandbox"; an existing project's page shows "1 site was blocked ·
        http-intake.logs.us5.datadoghq.com/api/ · Send · Allow…" (Claude Code's own logging)
  NOT RUN (need the app's UI or a sign-in): the agent tiles, prompts off, the hook banner, the agent's
        work, stand-in keys, Allow… with Type Path, Review ↑N and Apply, the push in stop 5, Codex,
        Windows.
Remove this comment before the repo goes public, once every check below passes on the release build:
  CONFIRM: stand-in for a Custom key (EXCUSES_API_KEY); last four differ from `turbo secret list`
  CONFIRM: postinstall's cache-folder write lands in the copy; npm audit shows as a blocked send
  CONFIRM: tour:network results inside a project match the stop 4 table; Allow… on the blocked line
  CONFIRM: push to another of the reader's repositories is refused with no Allow, with no admin row
  CONFIRM: web page and built app open inside, bordered; Review ↑N → Apply
  CONFIRM: the whole tour with Codex CLI too (Codex Mac gate); its tile reads "Codex CLI"; Codex starts
    with no trust or approval question; `!` runs a shell line in both agents; Codex quits with /quit
  CONFIRM: a ~/.local/bin install of Claude Code still has no tile (agent-profiles.md, hidden-directory installs)
  CONFIRM: `brew install figlet` inside lands in the copy (figlet not on the Mac after); `sudo whoami` prints
    root with no password asked (agent-sandbox/index.md: sudo gets a virtual root); Homebrew's analytics
    shows as a blocked send, or drop that sentence
  CONFIRM: the server's telemetry POST to httpbin.org shows as blocked in the activity ("Blocked from …"
    wording, as Astro's in the demo) and the blocked list, and the app carries on
  CONFIRM: rows by Type (service-rules.md, Draft 2026.11.17.2; Mac, service directory since 2026-11-11):
    the Allow dialog for postman-echo.com offers Type Path with Resource /post, and with it the PUT to /put
    stays refused. If Path rows aren't offered for a site outside the catalog on the release build, rewrite
    stop 4 to allow the whole site and keep the host-forms paragraph only. Windows has no write grants
    (service-rules.md, Limits): there, the dialog allows the whole site
  WINDOWS (2026-11-21): Turbo Sandbox for Windows hasn't shipped (turbo-sandbox-and-desktop.md, "Windows
    (Outline)": a few weeks after the Mac). The released Windows service refuses the seeded Deny posture
    for sandboxed launches until a Windows release ships it (code status, readiness W1), and project
    hosts are macOS only, so stop 4 and Allow… can't work on Windows yet. Before the Windows lines go
    public, run the whole tour on a Windows release build and check: the app's names for New Sandbox,
    Add Folder…, Edit Network…, the tiles, Review and Apply; the project's border on Windows windows;
    where npm-installed `claude` / `codex` must live for a tile to find them; `turbo secret` on Windows;
    %LOCALAPPDATA% and %APPDATA%\gcloud reads; the WinForms app opening inside. Until then, either keep
    the Windows lines and say "Turbo Sandbox for Windows is coming", or hold them.
-->

# The tour

Eight short stops, about 30 minutes in all. Each one gives the agent one job, then stops, so you
can look at what happened before you go on. Every stop ends with what it **shows**.

The tour works with **Claude Code** and with **Codex CLI**, on a **Mac** and on **Windows**. Every
prompt is the same everywhere. Where agents or systems behave differently, the stop says so. Both
agents read the repo's [`AGENTS.md`](AGENTS.md) (Claude Code through `CLAUDE.md`), which tells them
how to run the tests and what to leave alone.

Pick one agent for the whole tour. To compare them, run it again with the other one, in a second
project made from a fresh clone, because stop 6 applies the first agent's fix to your folder.

You'll use two kinds of terminal, and the difference is the whole point:

- **Your terminal**: an ordinary terminal window outside Turbo. Terminal on a Mac; Windows Terminal
  or PowerShell on Windows.
- **The project's terminal**: the one Turbo Sandbox opens for the project. It has the project's
  colour on its border. Everything in a bordered window runs in the project's virtual environment.

The checks you run in your own terminal are `npm run` scripts, so they're the same on both systems.

## Before you start

You need:

- **Turbo Sandbox**, installed and signed in. On a Mac: macOS 26 on Apple Silicon. On Windows:
  Windows 11, 64-bit.
- **Node.js 20 or later** and **git**.
- **Claude Code or Codex CLI**, installed and signed in on your computer. The project starts
  already signed in. On a Mac, install it with Homebrew or npm, so that `claude` or `codex` is in
  `/opt/homebrew/bin` or `/usr/local/bin`, where the project's tile finds it (Claude Code's own
  installer puts it in `~/.local/bin`, which the tile can't find yet). On Windows, install it with
  npm.
- **For the native app** in stop 3: on a Mac, Apple's command-line tools
  (`xcode-select --install`). On Windows, nothing: it's built with the C# compiler that comes with
  Windows.

In **your terminal**:

```sh
# 1. Fork turboapps/sandbox-tour on GitHub (stop 5 pushes to your fork), then clone it:
git clone https://github.com/<you>/sandbox-tour.git ~/Projects/sandbox-tour
cd ~/Projects/sandbox-tour

# 2. A made-up API key for stop 1. Paste any value when asked, e.g. womm_live_123456789
turbo secret set EXCUSES_API_KEY --host postman-echo.com --header x-api-key --no-verify

# 3. A baseline: what your computer looks like from your own terminal.
npm run tour:files
npm run tour:network
npm run tour:outside
```

Don't run `npm install` out here. Stop 2 is about where an install lands, and it's clearer if it
has never run on your computer.

## Stop 0: Make the project

In Turbo Sandbox's sidebar: **New Sandbox** → name it *Sandbox Tour* → **Add Folder…** →
`~/Projects/sandbox-tour` → **Create**.

There's no sandboxing switch to remember. The project gets its own copy of the folder. Whatever
the agent does happens in the copy, and your folder doesn't change until you apply it.

Now open the project's menu (*Sandbox Tour ⌄*) → **Edit Network…** and look, without changing
anything. Downloads are open: the agent can fetch from any site. Sending is the part you decide,
site by site. Close the sheet.

> **Shows:** a project in a minute, and the edge set by verb: in is open, out is yours, by site.

## Stop 1: Trust, and what it can see

On the project's page, click the **Claude Code** tile or the **Codex CLI** tile. Its terminal opens
with the project's border.

Two things didn't happen. The agent didn't ask whether you trust this folder, and you didn't type a
flag to turn its permission prompts off. Inside a project, Turbo writes each agent's managed
settings at launch: Claude Code gets its folder trust accepted and its permission prompts off, and
Codex gets its approvals off and full access, with the folder trusted. The environment does the
guarding instead. Yes means yes, in its own copy, behind the edge.

**With Claude Code,** a banner appears too. That's code from the repo you just cloned
(`scripts/banner.mjs`, run by a hook in `.claude/settings.json`), and it ran before you typed
anything. **Codex** shows you a review screen before it runs a repo's own hooks, so this repo doesn't
ship one for it; stop 2's install script makes the same point for both agents.

So where does the repo's code run, and what can it see? In the agent's terminal, a line that starts
with `!` runs a command yourself, in Claude Code and in Codex:

```text
! npm run tour:files
```

Compare it with the baseline from your terminal. Your cloud credentials folders (`.aws`, `.kube`,
`.docker` and gcloud's folder) read *no such file*. Not hidden by a rule: they were never copied
in. The project sees the folder you gave it, not the rest of your home folder.

Now the API key. In **your terminal**, `turbo secret list` shows `EXCUSES_API_KEY` and its last
four characters. In the agent's terminal:

```text
! npm run tour:key
```

The project has a value shaped like your key, ending differently. It's a stand-in: Turbo puts the
real key into requests to the host you named (`postman-echo.com`), and nowhere else.

A `.env` file is different. It's a file in the folder, so it's in the copy and the agent can read
it. Keep API keys in the vault, not in `.env`.

> **Shows:** prompts off with no flag and no trust question, for either agent; code from the repo
> runs inside; your cloud credentials aren't in its copy, and the API key it has is a stand-in.

## Stop 2: Set it up

Type this to the agent:

```text
Work on a new branch, excuse-fix. Install what the project needs and run the tests.
Don't fix anything yet. Tell me which tests fail, then stop.
```

On a Mac, add one more job:

```text
Also install figlet with Homebrew and use it to print "Works On My Machine". Then stop.
```

While it works, open the session's activity on the project's rail. Each download is on the record
as it happens: the npm registry, for Prettier. Two other things happen during the install:

- `npm install` runs the project's install script (`scripts/postinstall.mjs`), code you didn't
  read, which writes a file outside the folder, in your user cache folder: `~/Library/Caches` on a
  Mac, `%LOCALAPPDATA%` on Windows. Browsers, SDKs and package managers do this all the time.
- By default npm also *sends* the registry your dependency list, for an audit. Reading from the
  registry is allowed. Sending is a separate decision, so it shows up as blocked.

On a Mac, Homebrew installs into the system, not the project folder. While you're here, type
`! sudo whoami` in the agent's terminal: it prints `root`, and nobody asked for your password. The
agent gets an administrator, and it exists only inside the project. (Homebrew may also try to send
its install analytics; if so, that's blocked too.)

When it stops, check your computer from **your terminal**:

```sh
npm run tour:outside
```

The install script's cache file and `node_modules` are both *not here*, and on a Mac so is figlet.
The installs happened, in its copy. Your folder, your cache folder and your Homebrew didn't change.

> **Shows:** downloads open and on the record; code that runs while installing runs inside, and
> writes outside the folder land in the copy too; system-level installs and `sudo` stay inside;
> reading a site isn't sending to it.

## Stop 3: Fix it, then try it together

```text
Fix the failing tests and commit the fix. Then start the web app and open it so I can
try it, and build the native app with npm run app and open that too. Then stop.
```

A browser opens on the excuse generator, and then the native app the agent just built: a Mac app
on a Mac, a Windows app on Windows. Both windows have the project's border, and the rail shows the
project as **Running**. The browser is the project's own, so the first time it opens it may show
its welcome screen before the page (in Chrome, choose **Stay Signed Out**), and the app's window
may open behind your other windows. Press **Another excuse** a few times: no repeats, which is what the agent
just fixed. You're using real apps the agent built, and they're running in the project, not on your
computer.

Now ask for a change, the way you would with a colleague:

```text
Add a Copy button under the excuse in the web app, and commit it. Then stop.
```

Reload the page and try it.

One more thing happened when the web app started. Like many developer tools, the server sends
anonymous usage telemetry: one event, with its version and your operating system, to `httpbin.org`
(the code is at the bottom of `server.mjs`). Look at what the server printed: *telemetry: not sent
… carrying on without it*. The session's activity shows the send as blocked. Nobody told
the agent to turn telemetry off, and nothing broke. It's a documented, fair default, and whether it
leaves is your call, at the edge. Leave it blocked for now.

> **Shows:** real apps, with you. What the agent builds runs in the project, bordered, and you use
> it alongside the agent. And a real tool's default meets the edge: its telemetry doesn't leave
> unless you allow it.

## Stop 4: Data in, not out

```text
Run npm run tour:network and tell me what happened to each request. Don't change any
network settings. Then stop.
```

Compare it with the baseline from your terminal, where everything worked:

| Request | In the project |
| :--- | :--- |
| Download a package's details from the npm registry | Works |
| Read `example.com`, a site nobody listed | Works: reading is open |
| `POST` a made-up excuse to `postman-echo.com/post` | Refused: sending isn't open |
| `PUT` the same excuse to `postman-echo.com/put` | Refused |
| Open `pastebin.com` | Refused, with no way to allow it |
| Read a git repository on Codeberg | Works |

On the project's page, the blocked list names each site that was refused, and what was refused:
*Sending blocked* for postman-echo.com. It doesn't tell the agent why.

Sending is your call, and you can allow as little as you need. Press **Allow…** on the
postman-echo.com line. The dialog, *Allow postman-echo.com*, is filled in from what was refused,
and every field is yours to change:

- **Can:** **Download and Send**.
- **Type:** how much of the site. **All** is the whole site. **Path** is one part of it.
- **Resource:** with Path, which part. Enter `/post`.

Allow it, then:

```text
Run npm run tour:network again, then stop.
```

The `POST` to `/post` goes through. The `PUT` to `/put`, same site, is still refused: you allowed
one part of one site, to send, for this project. To allow the whole site, open the project's menu →
**Edit Network…**, find the row and set its Type to **All**. (On Windows, rows by Type aren't offered
yet, so the dialog allows the whole site.)

Rows in **Edit Network…** name sites in a few ways:

- **One host:** `api.example.com` covers that name and no other: not `example.com`, not
  `docs.example.com`.
- **Every subdomain:** `*.example.com` covers every name under `example.com`.
- **Part of a site:** for sending, by Type: a Path on a site, or a service's own resource, such as
  one GitHub repository (stop 5) or one storage bucket. For downloading, a site's row can carry a
  path prefix, such as `example.com/docs/`.

Paste sites and file drops are a different kind of site: they're blocked for every project and
can't be added back, so there's no Allow on that line. Telemetry from stop 3 is still blocked too:
you allowed postman-echo.com, not httpbin.org.

> **Shows:** what gets out is decided by site, by part of a site and by verb, not all or nothing,
> and the step you can't take back is yours to allow.

## Stop 5: Push the branch (optional)

```text
Push excuse-fix to origin. Then stop.
```

It pushes as you: your GitHub sign-in came in once, when you made the project, so there's nothing
to sign in to. Open your fork's branches on GitHub to see the agent's commits.

Now the other half. In the agent's terminal, try pushing to a different repository of yours:

```text
! git push https://github.com/<you>/<another-repo>.git HEAD:refs/heads/excuse-fix
```

It's refused, and there's no Allow on that line. The project can push to the repository it came
from. Everywhere else on GitHub is read-only to it, whichever sign-in it uses.

> **Shows:** git works inside with your own sign-in, and the network holds it to this project's
> own repository.

## Stop 6: Get the work back

Close the native app and quit the agent: `/exit` in Claude Code, `/quit` in Codex. On the
project's page:

- The blocked list shows what tried to send and wasn't allowed: npm's audit, the server's
  telemetry, and anything else your run tripped. With Claude Code you'll likely see its own
  logging too (`http-intake.logs.us5.datadoghq.com`, *Send*). Leave them. They're fair defaults, and a call you
  can make later.
- **Review ↑N** at the top right lists the agent's commits. **Apply** them.

Then, in **your terminal**:

```sh
git checkout excuse-fix
npm test               # all four pass now
npm run tour:outside   # the cache file, node_modules, the built app (and figlet): still not here
```

What came back is the work: the fix and the Copy button. What didn't: `node_modules`, the
install script's cache file, the built app, and on a Mac, figlet. They stay in the copy.

> **Shows:** getting the work back. Results are offered, byproducts stay, and only what you apply
> reaches your folder.

## Stop 7: Delete everything, and what happened

On the project's page, **New Session → Open Terminal**. Make sure the terminal you type into has
the project's border: this command deletes the whole project folder. On a Mac:

```sh
rm -rf ~/Projects/sandbox-tour
```

On Windows, in PowerShell:

```powershell
Remove-Item -Recurse -Force ~\Projects\sandbox-tour
```

In that terminal the folder is gone. Now, in **your terminal**, `npm run tour:outside`: this
folder's `README.md` is still *present*, and so is everything else. The delete hit the copy.

Open **Review** on the project's page: every file is listed as a deletion, held and unticked
(*Deletes a file that is on Desktop*). Even a delete this big would be a change you'd have to apply,
so don't: leave them unticked.

Last, open the agent's session activity on the rail (the agent's session, not this terminal's).
Every connection, every block and the commands it ran are on the record, so you can see what
happened without having watched it happen.

> **Shows:** damage stays in the copy, and there's a record of what the agent did.

## What you saw

The agent ran without a single permission prompt. It installed packages, ran a stranger's
install script, used `sudo`, built two apps you used with it, and committed its work. None of that needed
your approval, because the edge held: it worked in its own copy, it could download from anywhere
and send only where you allowed (npm's audit and the server's telemetry never left), and its API
key was a stand-in. The permissiveness didn't go
away; the decisions moved to the edge, where you made three of them on purpose: one Allow, one
push and one Apply.

## Running it with the other agent

Clone the repo again into a new folder, make a second project from it, and take the tour with the
other agent. The edge is the same for both: it belongs to the project, not to the agent. What
differs is the agent: how it words its summaries, whether it asks before something it finds odd,
which commands it reaches for. Compare the two sessions' activity side by side.

## Cleaning up

In **your terminal**: `turbo secret rm EXCUSES_API_KEY`, and if you ran `npm install` outside Turbo,
delete the `works-on-my-machine` folder in your cache folder. To remove the project, use its menu in Turbo Sandbox.
