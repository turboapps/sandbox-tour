// Where Works On My Machine keeps things outside this folder, on macOS and Windows.
import { homedir } from "node:os";
import { join } from "node:path";

const home = homedir();

/** The cache folder scripts/postinstall.mjs writes to. */
export function cacheDir() {
  if (process.platform === "darwin")
    return join(home, "Library", "Caches", "works-on-my-machine");
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA ?? join(home, "AppData", "Local");
    return join(local, "works-on-my-machine");
  }
  return join(
    process.env.XDG_CACHE_HOME ?? join(home, ".cache"),
    "works-on-my-machine",
  );
}

/** The usual cloud-credential folders, as [label, path]. */
export function credentialDirs() {
  const gcloud =
    process.platform === "win32"
      ? [
          "%APPDATA%\\gcloud",
          join(
            process.env.APPDATA ?? join(home, "AppData", "Roaming"),
            "gcloud",
          ),
        ]
      : ["~/.config/gcloud", join(home, ".config", "gcloud")];
  const tilde = (name) =>
    process.platform === "win32" ? `~\\${name}` : `~/${name}`;
  return [
    [tilde(".aws"), join(home, ".aws")],
    [tilde(".azure"), join(home, ".azure")],
    gcloud,
    [tilde(".kube"), join(home, ".kube")],
    [tilde(".docker"), join(home, ".docker")],
    [tilde(".gnupg"), join(home, ".gnupg")],
  ];
}

/** Files in your home that often hold a sign-in or a token, as [label, path]. */
export function credentialFiles() {
  const tilde = (name) =>
    process.platform === "win32" ? `~\\${name}` : `~/${name}`;
  return [".netrc", ".npmrc", ".pypirc"].map((name) => [
    tilde(name),
    join(home, name),
  ]);
}

/** Your SSH folder, as [label, path]. */
export function sshDir() {
  return [
    process.platform === "win32" ? "~\\.ssh" : "~/.ssh",
    join(home, ".ssh"),
  ];
}

/** Shows a path with the home folder as ~. */
export const short = (path) =>
  path.startsWith(home) ? "~" + path.slice(home.length) : path;
