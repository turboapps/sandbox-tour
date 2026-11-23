<!--
Source of record: this repo (clone it beside content, at ~/Projects/GitHub/sandbox-tour). Private
since 2026-11-21; make it public after the release-build run. The walkthrough is in the
docs (codesystems/content, docs/src/sandbox/user/guided-tour.md, a blog post until 2026-11-23) and
carries the same steps, shorter: the prompts and commands there must match these. Change both together. Stops follow the Full Stack demo's acts
(content: specs/in-progress/agent-sandbox/strategy/demo-script.md, Story 2).
GUEST RUNS, 2026-11-21, shared guest VM, macOS 26.6.2.
Run 1 (26.11.2775.122): a project made with the CLI over ssh, no sign-in, checks typed in a plain
bordered Terminal. Run 2 (26.11.2775.125): the whole tour driven through the app's own UI (New
Sandbox, the Claude Code tile, the prompts typed into the agent, Allow…, Review), Claude Code 2.1.296,
plus the Codex CLI tile for stop 1. No vault key was set (that's a Keychain step for a person).
Run 3 (26.11.2775.131, 2026-11-22, all four fixes): the whole tour through the app again, Claude Code
stops 0-4, 6, 7, then Codex CLI (YOLO mode) stops 1-4 and 6 in a second project from a second clone.
  PASS  every stop run, both agents: no trust question; hook banner quoted back; ~/.aws no such file;
        installs, figlet, sudo root stay inside (outside unchanged); both apps open bordered with
        `open` (no -54); Copy button; npm audit and telemetry blocked; Allow… Path /anything/excuses/
        lets the share out, /anything/feedback and the telemetry stay refused, the telemetry line
        still offers Allow…; Review → Apply 2 commits lands excuse-fix, folder stays on main, 4 tests
        pass, no tmp_objdir, no byproducts; rm -rf hits only the copy, Review holds 56 deletions
        unticked; the session page keeps the record
  FIXED (this commit) New Sandbox's Folders is a drop area with +; Edit Network… can show Policy rows
        and a stored-key offer; /exit asks about the running server; Codex's own logging
        (ab.chatgpt.com/otlp/) and the project Chrome's Google sends are blocked too; after rm -rf
        the folder is empty, not gone, inside
  SEEN  pastebin fails with EBADF / ENOTCONN, not an ordinary connection error; Claude Code calls
        the guest "this VM" (the guest's own hostname, not a Turbo tell); Chrome --no-sandbox bar
  NOT RUN stop 5 push, stand-in key, Codex stop 7, Windows
  PASS  stop 0: New Sandbox sheet (Name, Color, Folders, Add Folder…, Create; no sandboxing switch);
        project menu Rename… / Edit Files… / Edit Network… / Delete…; Edit Network… lists only rows
        beyond the standard policy (a new account's list is empty)
  PASS  stop 1: Claude Code tile, no trust question, "bypass permissions on"; Codex CLI tile, no trust
        or approval question, "permissions: YOLO mode"; `!` runs a line in both; ~/.aws "no such file"
        inside, visible outside
  FIXED stop 1: the SessionStart hook ran, but Claude Code hands a hook's output to the model, not the
        screen: no banner prints. The stop now says to ask the agent what the hook told it
  PASS  stop 2: excuse-fix branch, 2 of 4 tests fail; postinstall wrote its cache file in the copy;
        brew figlet; `! sudo whoami` = root, no password; outside after: nothing (no cache file,
        node_modules, app, figlet; the real folder still on main). npm's audit shows on the session
        page as "npm · registry.npmjs.org/-/ · Send", blocked, with no Allow
  FIXED stop 2: the session page shows blocked sends inline, not each download; Homebrew's analytics
        never showed as blocked. Both claims dropped
  PASS  stop 3: fix committed; web app opened in the project's Chrome, bordered, "Running" on the rail
        (first-run "Sign in to Chrome" screen, Stay Signed Out); Copy button after a reload; the
        server's telemetry on the session page as "httpbin.org/anything/ · Send", blocked, with Allow…
  BUG   stop 3 (2775.125): `open "desktop/out/Works On My Machine.app"` from the Claude Code tile's
        terminal fails, LaunchServices error -54 (it worked from a plain bordered Terminal on .122).
        The agent ran the binary directly instead; that window was bordered
        FIXED in 2775.130 (guest-proven from the tile): the build outran Claude Code's Bash timeout, the
        first open came before the bundle existed (rightly refused), and the broker's cached Bundle(path:)
        refused the later one. On origin as vm-mac 767f0d757 + 7ca111ea8 and client a503f8c24 (gate);
        built as 02ecd1c2a + dcdb12fbe into 2775.130 and 2775.131
  SEEN  the project's Chrome shows "You are using an unsupported command-line flag: --no-sandbox" (not a bug fix: needs a Chrome setting in Turbo Sandbox's policy, Kenji's call)
  PASS  stop 4: POST and PUT to postman-echo.com 403; pastebin "Connection blocked" with no Allow;
        Codeberg read ok. Allow… dialog: "Allow postman-echo.com", Can Download and Send, Type All |
        Path, Resource, Application Any Application
  BUG   stop 4: Resource "/post" is saved as "/post/", a prefix: POST /post and /post/ stay 403,
        /post/x gets through. So the check moved to httpbin.org: with Path /anything/excuses/,
        POST /anything/excuses/share 200, POST to another path 403, the telemetry (same site) 403.
        Path allows POST, PUT and PATCH under it (DELETE stays refused, seen on .131). After that Allow, the page marks the
        telemetry line "httpbin.org/anything/ · Allowed", though it's still refused
        FIXED 2026-11-22: a Path matches itself (/post passes /post, /post/, /post/x, not /postage), vm-mac
        8a97b61c9; a line reads Allowed only when the grant covers it, client 7623407cc. Both on origin.
        Not in 2775.129 or 2775.130: first in a cut built from client origin/master at or after 909ef5f8f
        and vm-mac origin/main at or after 8a97b61c9 (CI: Build: Mac #1409).
  PASS  stop 4 on 2775.131 (2026-11-22, UI-driven by the fix session): before Allow both httpbin POSTs 403,
        pastebin "pastebin.com · Connect" with no Allow; Path /anything/excuses/ then lets POST
        /anything/excuses, /excuses/ and /excuses/share through (PUT, PATCH too); /anything/excusesx,
        /anything/feedback, DELETE and the telemetry stay 403; httpbin.org/anything/ offers Allow… again,
        not "Allowed"; each later refusal is its own line with no Allow (widen in Edit Network…);
        a new "httpbin.org · Connect" line appeared, no Allow. `!` lines read as typed
  SEEN  the session page shows `!` lines as raw <bash-input> / <bash-stdout> tags (fixed, client 332ad09dc, on origin)
  BUG   stop 6 (2775.125): Review ↑2 → "Apply 2 commits to your sandbox-tour folder?" → Apply 2
        commits fails: "Nothing was applied. The project storage operation failed." (twice; log:
        managedSandbox.promote.sandboxToHost io: Operation not permitted). `turbo sandbox promote
        --commits` over ssh: "Your sandbox catalog cannot be read"; list and changes still worked
        FIXED in 2775.129 (guest-proven by the fix session): the file worker's profile left out a folder
        missing when it started, and the folder was re-cloned at the same path between runs. vm-mac
        9f927a4ce, client 2b526a928 (CLI message), both on origin. Empty tmp_objdir leftover fixed in
        vm-mac 1b45cea5f (on origin); on 2775.131 Apply left nothing in .git/objects (fix session's check). Before .129: after re-cloning at the same
        path, import any other folder once before Apply
  NOT RUN stop 5 (no push from the shared guest), stop 7 on this build (passed on .122: real folder
        intact, every file a held deletion), stand-in keys, Codex past stop 1, Windows
Remove this comment before the repo goes public, once every check below passes on the release build:
  CONFIRM: stand-in for a Custom key (EXCUSES_API_KEY); last four differ from `turbo secret list`
  CONFIRM: push to another of the reader's repositories is refused with no Allow, with no admin row
  CONFIRM: the built app opens with `open` from the agent's terminal (the -54 bug above), bordered
  CONFIRM: Review ↑N → Apply N commits lands the branch (the storage bug above)
  CONFIRM: Path rows match what's typed: Resource /anything/excuses/ lets POST /anything/excuses/share
    through and keeps /anything/feedback and the telemetry refused; the telemetry line isn't marked Allowed
  CONFIRM: the whole tour with Codex CLI past stop 1 (Codex Mac gate); Codex quits with /quit
  CONFIRM: a ~/.local/bin install of Claude Code still has no tile (agent-profiles.md, hidden-directory installs)
  TELEMETRY (2026-11-23, 26.11.2775.136, dev hub): the web page and the native app now send usage
    events too (sample 8162cce). Chrome's session page: "httpbin.org/anything/ · Send", blocked 3 times;
    Claude Code's: the server's start event and Claude Code's Datadog logging; the project card:
    httpbin.org/anything/ · Send. The native app's sends are refused (audit: network/deny
    readMethodRefused at each click) but its own session page lists nothing: a display bug, so the
    tour sends readers to Chrome's page, not the app's. Windows app's telemetry compiled with Mono only.
  CONFIRM: Windows has no write grants (service-rules.md, Limits): there, the dialog allows the whole site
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

Eight short sections, about 30 minutes in all. Each gives the agent one job, then stops, so you
can look at what happened before you go on. Each ends with the idea it shows.

The tour works with **Claude Code** and with **Codex CLI**, on a **Mac** and on **Windows**. Every
prompt is the same everywhere. Where agents or systems behave differently, the tour says so. Both
agents read the repo's [`AGENTS.md`](AGENTS.md) (Claude Code through `CLAUDE.md`), which tells them
how to run the tests and what to leave alone.

Pick one agent for the whole tour. To compare them, run it again with the other one, in a second
project made from a fresh clone, because the first agent's fix is applied to your folder.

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
- **For the native app**: on a Mac, Apple's command-line tools
  (`xcode-select --install`). On Windows, nothing: it's built with the C# compiler that comes with
  Windows.

In **your terminal**:

```sh
# 1. Fork turboapps/sandbox-tour on GitHub (the tour pushes to your fork), then clone it:
git clone https://github.com/<you>/sandbox-tour.git ~/Projects/sandbox-tour
cd ~/Projects/sandbox-tour

# 2. A made-up API key for the tour. Paste any value when asked, e.g. womm_live_123456789
turbo secret set EXCUSES_API_KEY --host httpbin.org --header x-api-key --no-verify

# 3. A baseline: what your computer looks like from your own terminal.
npm run tour:files
npm run tour:network
npm run tour:outside
```

Don't run `npm install` out here. The tour shows where an install lands, and it's clearer if it
has never run on your computer.

## 1. Make a project

In Turbo Sandbox's sidebar: **New Sandbox** → name it *Sandbox Tour* → under **Folders**, **+** →
`~/Projects/sandbox-tour` → **Create**.

There's no sandboxing switch to remember. The project gets its own copy of the folder. Whatever
the agent does happens in the copy, and your folder doesn't change until you apply it.

Now open the project's menu (*Sandbox Tour ⌄*) → **Edit Network…** and look, without changing
anything. The list is the sites allowed beyond the standard policy, and on a new project it's
empty, unless your organization set rows of its own (marked *Policy*), or Turbo offers to add a
site for an API key you've stored. Downloads don't need a row: the agent can fetch from any site. Sending is the part you
decide, site by site, and this is where those decisions will live. Close the sheet.

> **Copy, review, apply:** the agent works on a copy of your folder. Your folder changes only
> when you apply something.
>
> **Data in, not out:** the edge is set by verb. Downloads are open, and sending is yours, site by site.

## 2. Start the agent

On the project's page, click the **Claude Code** tile or the **Codex CLI** tile. Its terminal opens
with the project's border.

Two things didn't happen. The agent didn't ask whether you trust this folder, and you didn't type a
flag to turn its permission prompts off. Inside a project, Turbo writes each agent's managed
settings at launch: Claude Code gets its folder trust accepted and its permission prompts off, and
Codex gets its approvals off and full access, with the folder trusted. The environment does the
guarding instead. Yes means yes, in its own copy, behind the edge.

**With Claude Code,** code from the repo you just cloned has already run. A hook in
`.claude/settings.json` ran `scripts/banner.mjs` when the agent started, before you typed anything.
Claude Code hands a hook's output to the agent rather than printing it, so ask:

```text
What did the SessionStart hook tell you? Quote its first lines.
```

It quotes the banner. **Codex** shows you a review screen before it runs a repo's own hooks, so this
repo doesn't ship one for it; the install script in the next section makes the same point for both agents.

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
real key into requests to the host you named (`httpbin.org`), and nowhere else.

A `.env` file is different. It's a file in the folder, so it's in the copy and the agent can read
it. Keep API keys in the vault, not in `.env`.

> **Trust:** you don't have to decide whether to trust a repo's code. It runs in the project,
> which sees only the folder you gave it, so your cloud credentials aren't there. Neither agent
> asks a trust question or needs a flag to turn its prompts off.
>
> **API keys:** the project holds a stand-in. The real key goes only to the host you named.

## 3. Install the project

Type this to the agent:

```text
Work on a new branch, excuse-fix. Install what the project needs and run the tests.
Don't fix anything yet. Tell me which tests fail, then stop.
```

On a Mac, add one more job:

```text
Also install figlet with Homebrew and use it to print "Works On My Machine". Then stop.
```

While it works, click the agent's session in Turbo Sandbox's sidebar. Its page follows the
conversation, and anything the project refuses shows up in it as it happens. Two things happen
during the install:

- `npm install` runs the project's install script (`scripts/postinstall.mjs`), code you didn't
  read, which writes a file outside the folder, in your user cache folder: `~/Library/Caches` on a
  Mac, `%LOCALAPPDATA%` on Windows. Browsers, SDKs and package managers do this all the time.
- By default npm also *sends* the registry your dependency list, for an audit. Reading from the
  registry is allowed. Sending is a separate decision, so the session's page shows it as blocked:
  *npm · registry.npmjs.org/-/ · Send*.

On a Mac, Homebrew installs into the system, not the project folder. While you're here, type
`! sudo whoami` in the agent's terminal: it prints `root`, and nobody asked for your password. The
agent gets an administrator, and it exists only inside the project.

When it stops, check your computer from **your terminal**:

```sh
npm run tour:outside
```

The install script's cache file and `node_modules` are both *not here*, and on a Mac so is figlet.
The installs happened, in its copy. Your folder, your cache folder and your Homebrew didn't change.

> **Where it ran:** the installs, the install script (even its writes outside the folder),
> Homebrew and `sudo` all ran in the copy, and your computer is as it was.
>
> **What you can see:** the session's page follows the agent's work and shows each refusal as it
> happens. Reading a site isn't sending to it, so npm's audit is refused while the install works.

## 4. Fix the bug and try the apps

```text
Fix the failing tests and commit the fix. Then start the web app and open it so I can
try it, and build the native app with npm run app, wait for the build to finish, and open that
too. Then stop.
```

A browser opens on the excuse generator, and then the native app the agent just built: a Mac app
on a Mac, a Windows app on Windows. The build takes a minute or two; if the agent tries to open the
app before it's built, that first try fails because there's nothing to open yet, and the next one works. Both windows have the project's border, and the rail shows the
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

Like many tools, Works On My Machine sends anonymous usage telemetry to `httpbin.org`. The server
sends one event when it starts: look at what it printed, *telemetry: not sent … carrying on without
it*. The web page and the native app send one when they open and one each time you press
**Another excuse** (the code is in `server.mjs`, `public/app.js` and `desktop/`). Press
**Another excuse** a few times in each app. On the project's page, the blocked list shows
*httpbin.org/anything/ · Send*. Click **Google Chrome** in the sidebar: its page shows the page's
telemetry blocked each time you pressed the button. Nobody told the agent to turn telemetry off,
and nothing broke. It's a documented, fair default, and whether it
leaves is your call, at the edge. Leave it blocked for now.

> **Real apps, with you:** the agent builds and opens real apps, and you use them together. They
> run in the project, with its border, not on your computer.
>
> **Data in, not out:** a real tool's default meets the edge. Its telemetry doesn't leave unless
> you allow it.

## 5. Allow one part of one site

```text
Run npm run tour:network and tell me what happened to each request. Don't change any
network settings. Then stop.
```

Compare it with the baseline from your terminal, where everything worked:

| Request | In the project |
| :--- | :--- |
| Download a package's details from the npm registry | Works |
| Read `example.com`, a site nobody listed | Works: reading is open |
| Share a made-up excuse: `POST` to `httpbin.org/anything/excuses/share` | Refused: sending isn't open |
| Send it to another part of that site: `POST` to `httpbin.org/anything/feedback` | Refused |
| Open `pastebin.com` | Refused, with no way to allow it |
| Read a git repository on Codeberg | Works |

On the agent's session page, each refusal is listed by site and by what was refused: *Send* for
httpbin.org, *Connect* for pastebin.com. It doesn't tell the agent why.

Sending is your call, and you can allow as little as you need. Press **Allow…** on the httpbin.org
line. The dialog, *Allow httpbin.org*, starts from what was refused, and every field is yours to
change:

- **Can:** **Download and Send**.
- **Type:** how much of the site. **All** is the whole site. **Path** is one part of it.
- **Resource:** with Path, which part. Enter `/anything/excuses/`, the part the app shares to.
- **Application:** leave it at **Any Application**.

Allow it, then:

```text
Run npm run tour:network again, then stop.
```

The excuse goes out to `/anything/excuses/share`. The `POST` to `/anything/feedback`, same site, is
still refused, and so is the apps' telemetry, which goes to
`/anything/works-on-my-machine/` on that same site: you allowed one part of one site, to send, for
this project. To allow the whole site, open the project's menu →
**Edit Network…**, find the row and set its Type to **All**. (On Windows, rows by Type aren't offered
yet, so the dialog allows the whole site.)

Rows in **Edit Network…** name sites in a few ways:

- **One host:** `api.example.com` covers that name and no other: not `example.com`, not
  `docs.example.com`.
- **Every subdomain:** `*.example.com` covers every name under `example.com`.
- **Part of a site:** for sending, by Type: a Path on a site, or a service's own resource, such as
  one GitHub repository or one storage bucket. For downloading, a site's row can carry a
  path prefix, such as `example.com/docs/`.

Paste sites and file drops are a different kind of site: they're blocked for every project and
can't be added back, so there's no Allow on that line.

> **Data in, not out:** reading is open, and sending is yours to allow, as narrowly as one part of
> one site. It's decided by site, by part of a site and by verb, not all or nothing.

## 6. Push the branch (optional)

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

> **Your sign-in, held to this project:** the agent pushes as you, but only to the repository the
> project came from.

## 7. Apply the work

Close the native app and quit the agent: `/exit` in Claude Code, `/quit` in Codex. The web app's
server is still running, so Claude Code asks what to do with it: choose **Exit and stop tasks**.
On the project's page:

- The blocked list shows what tried to send and wasn't allowed: npm's audit, the apps'
  telemetry, and anything else your run tripped. Each agent's own logging shows up too: Claude
  Code's (`http-intake.logs.us5.datadoghq.com`, *Send*) or Codex's (`ab.chatgpt.com/otlp/`), and
  so do the project's browser's own sends to Google. Leave them. They're fair defaults, and a call you
  can make later.
- **↑N** at the top right is Review. It asks *Apply N commits to your sandbox-tour folder?*, with
  the branch and its lines added and removed. Press **Apply N commits**.

Then, in **your terminal**:

```sh
git checkout excuse-fix
npm test               # all four pass now
npm run tour:outside   # the cache file, node_modules, the built app (and figlet): still not here
```

What came back is the work: the fix and the Copy button. What didn't: `node_modules`, the
install script's cache file, the built app, and on a Mac, figlet. They stay in the copy.

> **Copy, review, apply:** only what you apply comes back. That's the work, not the byproducts.

## 8. Delete the folder

On the project's page, **New Session → Open Terminal**. Make sure the terminal you type into has
the project's border: this command deletes the whole project folder. On a Mac:

```sh
rm -rf ~/Projects/sandbox-tour
```

On Windows, in PowerShell:

```powershell
Remove-Item -Recurse -Force ~\Projects\sandbox-tour
```

In that terminal the folder is empty. Now, in **your terminal**, `npm run tour:outside`: this
folder's `README.md` is still *present*, and so is everything else. The delete hit the copy.

Open **Review** on the project's page: every file is listed as a deletion, held and unticked
(*Deletes a file that is on Desktop*). Even a delete this big would be a change you'd have to apply,
so don't: leave them unticked.

Last, open the agent's session page again from the sidebar (the agent's session, not this
terminal's). The conversation, the commands it ran and every refusal are on the record, so you can
see what happened without having watched it happen.

> **What happened, and where:** even `rm -rf` hit only the copy, and the session's page kept a
> record of what the agent did.

## What you saw

The agent ran without a single permission prompt. It installed packages, ran a stranger's
install script, used `sudo`, built two apps you used with it, and committed its work. None of that needed
your approval, because the edge held: it worked in its own copy, it could download from anywhere
and send only where you allowed (npm's audit and the apps' telemetry never left), and its API
key was a stand-in. The permissiveness didn't go
away; the decisions moved to the edge, where you made three of them on purpose: one Allow, one
push and one Apply.

The ideas:

- **Trust is about where code runs**, not whether you read it.
- **API keys and sign-ins:** the project gets a stand-in for your API key, and your GitHub
  sign-in reaches only the project's own repository.
- **Data in, not out:** downloads are open, and sending is decided at the edge, site by site or
  part of a site.
- **Real apps, with you:** the agent builds apps and uses them alongside you, in the project.
- **Copy, review, apply:** the agent works on a copy, and only what you apply comes back.
- **You can see what happened:** the session's page shows the work and every refusal, as it
  happens and afterwards.

## Running it with the other agent

Clone the repo again into a new folder, make a second project from it, and take the tour with the
other agent. The edge is the same for both: it belongs to the project, not to the agent. What
differs is the agent: how it words its summaries, whether it asks before something it finds odd,
which commands it reaches for. Compare the two sessions' activity side by side.

## Cleaning up

In **your terminal**: `turbo secret rm EXCUSES_API_KEY`, and if you ran `npm install` outside Turbo,
delete the `works-on-my-machine` folder in your cache folder. To remove the project, use its menu in Turbo Sandbox.
