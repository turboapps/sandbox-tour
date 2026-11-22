<!--
Source of record: this repo (clone it beside content, at ~/Projects/GitHub/sandbox-tour). Private
since 2026-11-21; make it public after the release-build run. The walkthrough post is in
codesystems/content, blog/src/posts/2026-11-21-a-guided-tour-of-turbo-sandbox.md, and follows this
file stop for stop: change both together. Stops follow the Full Stack demo's acts
(content: specs/in-progress/agent-sandbox/strategy/demo-script.md, Story 2).
Remove this comment before the repo goes public, once every check below passes on the release build:
  CONFIRM: "New Sandbox" vs "New Project" in the sidebar
  CONFIRM: stand-in for a Custom key (EXCUSES_API_KEY); last four differ from `turbo secret list`
  CONFIRM: postinstall's ~/Library/Caches write lands in the copy; npm audit shows as a blocked send
  CONFIRM: tour:network results inside a project match the stop 4 table; Allow… on the blocked line
  CONFIRM: push to another of the reader's repositories is refused with no Allow, with no admin row
  CONFIRM: web page and built .app open inside, bordered; Review ↑N → Apply
-->

# The tour

Eight short stops, about 30 minutes in all. Each one gives the agent one job, then stops, so you
can look at what happened before you go on. Every stop ends with what it **shows**.

The tour is written for **Claude Code**. Codex takes the same prompts; only the banner in stop 1
is Claude Code's own (it's a Claude Code hook).

You'll use two kinds of Terminal, and the difference is the whole point:

- **Your Terminal**: an ordinary Terminal window on your Mac, outside Turbo.
- **The project's Terminal**: the one Turbo Sandbox opens for the project. It has the project's
  colour on its border. Everything in a bordered window runs in the project's virtual environment.

## Before you start

You need macOS 26 on Apple Silicon, Turbo Sandbox installed and signed in, Node.js 20 or later,
git, and Apple's command-line tools (`xcode-select --install`) for the Mac app.

In **your Terminal**:

```sh
# 1. Fork turboapps/sandbox-tour on GitHub (stop 5 pushes to your fork), then clone it:
git clone https://github.com/<you>/sandbox-tour.git ~/Projects/sandbox-tour
cd ~/Projects/sandbox-tour

# 2. Something to delete in stop 7:
sh scripts/make-scratch.sh

# 3. A made-up API key for stop 1. Paste any value when asked, e.g. womm_live_123456789
turbo secret set EXCUSES_API_KEY --host postman-echo.com --header x-api-key --no-verify

# 4. A baseline: what your Mac looks like from an ordinary Terminal.
npm run tour:files
npm run tour:network
```

Don't run `npm install` out here. Stop 2 is about where an install lands, and it's clearer if it
has never run on your Mac.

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

On the project's page, click the **Claude Code** tile. Its Terminal opens with the project's border.

Two things didn't happen. Claude Code didn't ask whether you trust this folder, and you didn't
type a flag to turn its permission prompts off. Inside a project, Turbo sets Claude Code up to
skip them, because the environment does the guarding. Yes means yes, in its own copy, behind the
edge.

Then the banner appeared. That's code from the repo you just cloned (`scripts/banner.mjs`, run by
`.claude/settings.json`), and it ran before you typed anything. So where did it run, and what can
it see? In Claude's Terminal, a `!` runs a command yourself:

```text
! npm run tour:files
```

Compare it with the baseline from your Terminal. Your cloud credentials folders (`~/.aws`,
`~/.config/gcloud`, `~/.kube`, `~/.docker`) read *no such file*. Not hidden by a rule: they were
never copied in. The project sees the folder you gave it.

Now the API key. In **your Terminal**, `turbo secret list` shows `EXCUSES_API_KEY` and its last
four characters. In Claude's Terminal:

```text
! npm run tour:key
```

The project has a value shaped like your key, ending differently. It's a stand-in: Turbo puts the
real key into requests to the host you named (`postman-echo.com`), and nowhere else.

A `.env` file is different. It's a file in the folder, so it's in the copy and the agent can read
it. Keep API keys in the vault, not in `.env`.

> **Shows:** code from the repo runs inside; your cloud credentials aren't in its copy, and the
> API key it has is a stand-in.

## Stop 2: Set it up

Type this to Claude:

```text
Work on a new branch, excuse-fix. Install what the project needs and run the tests.
Don't fix anything yet. Tell me which tests fail, then stop.
```

While it works, open the session's activity on the project's rail. Each download is on the record
as it happens: the npm registry, for Prettier. Two other things happen during the install:

- `npm install` runs the project's install script (`scripts/postinstall.mjs`), code you didn't
  read, which writes a file outside the folder, in `~/Library/Caches`. Browsers, SDKs and package
  managers do this all the time.
- By default npm also *sends* the registry your dependency list, for an audit. Reading from the
  registry is allowed. Sending is a separate decision, so it shows up as blocked.

When it stops, check your Mac from **your Terminal**:

```sh
ls ~/Library/Caches/works-on-my-machine   # No such file or directory
ls node_modules                           # No such file or directory
```

The install happened, in its copy. Your folder and your Library didn't change.

> **Shows:** downloads open and on the record; code that runs while installing runs inside, and
> writes outside the folder land in the copy too; reading a site isn't sending to it.

## Stop 3: Fix it, then try it together

```text
Fix the failing tests and commit the fix. Then start the web app and open it so I can
try it, and build the Mac app with npm run app and open that too. Then stop.
```

A browser opens on the excuse generator, and then the Mac app the agent just built. Both windows
have the project's border, and the rail shows the project as **Running**. Press **Another excuse**
a few times: no repeats, which is what the agent just fixed. You're using real apps the agent
built, and they're running in the project, not on your Mac.

Now ask for a change, the way you would with a colleague:

```text
Add a Copy button under the excuse in the web app, and commit it. Then stop.
```

Reload the page and try it.

> **Shows:** real apps, with you. What the agent builds runs in the project, bordered, and you use
> it alongside the agent.

## Stop 4: Data in, not out

```text
Run npm run tour:network and tell me what happened to each request. Don't change any
network settings. Then stop.
```

Compare it with the baseline from your Terminal, where everything worked:

| Request | In the project |
| :--- | :--- |
| Download from the npm registry | Works |
| Read `example.com`, a site nobody listed | Works: reading is open |
| `POST` a made-up excuse to `postman-echo.com` | Refused: sending isn't open |
| Open `pastebin.com` | Refused, with no way to allow it |
| Read a git repository on Codeberg | Works |

On the project's page, the blocked list names each site that was refused, and what was refused:
*Sending blocked* for postman-echo.com. It doesn't tell the agent why.

Sending is your call. Press **Allow…** on the postman-echo.com line, choose **Download and Send**,
and allow it. Then:

```text
Run npm run tour:network again, then stop.
```

The `POST` goes through. You allowed one verb, for one site, for this project. Paste sites and
file drops are a different kind of site: they're blocked for every project and can't be added
back, so there's no Allow on that line.

> **Shows:** what gets out is decided by site and by verb, not all or nothing, and the step you
> can't take back is yours to allow.

## Stop 5: Push the branch (optional)

```text
Push excuse-fix to origin. Then stop.
```

It pushes as you: your GitHub sign-in came in once, when you made the project, so there's nothing
to sign in to. Open your fork's branches on GitHub to see the agent's commits.

Now the other half. In Claude's Terminal, try pushing to a different repository of yours:

```text
! git push https://github.com/<you>/<another-repo>.git HEAD:refs/heads/excuse-fix
```

It's refused, and there's no Allow on that line. The project can push to the repository it came
from. Everywhere else on GitHub is read-only to it, whichever sign-in it uses.

> **Shows:** git works inside with your own sign-in, and the network holds it to this project's
> own repository.

## Stop 6: Get the work back

Quit the Mac app (⌘Q) and type `/exit` in Claude Code. On the project's page:

- The blocked list shows what tried to send and wasn't allowed: npm's audit, and anything else
  your run tripped. Leave them. They're fair defaults, and a call you can make later.
- **Review ↑N** at the top right lists the agent's commits. **Apply** them.

Then, in **your Terminal**:

```sh
git checkout excuse-fix
npm test            # all four pass now
```

What came back is the work: the fix and the Copy button. What didn't: `node_modules`, the
install script's cache file, the built app. They stay in the copy.

> **Shows:** getting the work back. Results are offered, byproducts stay, and only what you apply
> reaches your folder.

## Stop 7: `rm -rf`, and what happened

On the project's page, **New Session → Open Terminal**. In that bordered Terminal, delete the
scratch folder you made before you started:

```sh
rm -rf ~/works-on-my-machine-scratch
```

Now look in Finder, or in **your Terminal**: `cat ~/works-on-my-machine-scratch/still-here.txt`.
It's still there. The delete hit the copy. Even this would be a change you'd have to apply, so
don't: if Review offers the deletion, leave it unticked.

Last, open the Claude Code session's activity on the rail. Every connection, every block and the
commands it ran are on the record, so you can see what happened without having watched it happen.

> **Shows:** damage stays in the copy, and there's a record of what the agent did.

## What you saw

The agent ran without a single permission prompt. It installed packages and ran a stranger's
install script, built two apps you used with it, and committed its work. None of that needed
your approval, because the edge held: it worked in its own copy, it could download from anywhere
and send only where you allowed, and its API key was a stand-in. The permissiveness didn't go
away; the decisions moved to the edge, where you made three of them on purpose: one Allow, one
push and one Apply.

## Cleaning up

In **your Terminal**: `rm -r ~/works-on-my-machine-scratch`, and `turbo secret rm EXCUSES_API_KEY`.
To remove the project, use its menu in Turbo Sandbox.
