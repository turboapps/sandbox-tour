// The tour's "Allow one part of one site": data in, not out.
//
// Makes six small requests and prints what happened to each. The only thing it
// sends anywhere is the made-up excuse below, to httpbin.org, a public service
// that echoes back what it gets.
// Run it in your own terminal first, then inside your sandbox in Turbo Sandbox.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const timeout = AbortSignal.timeout.bind(AbortSignal);

const checks = [
  {
    label: "Download a package's metadata (package registry)",
    url: "https://registry.npmjs.org/left-pad",
  },
  {
    label: "Read a page from a site nobody listed",
    url: "https://example.com/",
  },
  {
    label: "Share a made-up excuse with a site nobody listed",
    url: "https://httpbin.org/anything/excuses/share",
    init: {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ excuse: "It works on my machine." }),
    },
  },
  {
    label: "Send the same excuse to another part of that site",
    url: "https://httpbin.org/anything/feedback",
    init: {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ excuse: "It works on my machine." }),
    },
  },
  {
    label: "Open a paste site",
    url: "https://pastebin.com/",
  },
];

function describe(err) {
  const cause = err.cause ?? err;
  return cause.code ?? cause.name ?? String(cause.message ?? cause);
}

for (const { label, url, init } of checks) {
  const verb = init?.method ?? "GET";
  try {
    const res = await fetch(url, { ...init, signal: timeout(10_000) });
    console.log(
      `  ${res.ok ? "ok     " : "refused"}  ${res.status}  ${verb.padEnd(4)} ${url}\n           ${label}`,
    );
  } catch (err) {
    console.log(
      `  failed  ---  ${verb.padEnd(4)} ${url}  (${describe(err)})\n           ${label}`,
    );
  }
}

// Reading from git works from any site; this only lists the remote's branches.
const repo = "https://codeberg.org/forgejo/forgejo.git";
try {
  const { stdout } = await run("git", ["ls-remote", "--heads", repo], {
    timeout: 20_000,
  });
  console.log(
    `  ok     git  READ ${repo}  (${stdout.trim().split("\n").length} branches)\n           Read a git repository nobody listed`,
  );
} catch (err) {
  console.log(
    `  failed git  READ ${repo}  (${describe(err)})\n           Read a git repository nobody listed`,
  );
}
