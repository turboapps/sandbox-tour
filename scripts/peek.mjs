// The tour's "Start the agent": what can this sandbox see of your computer?
//
// Checks whether the usual credential folders and files in your home exist, counts what's in the
// folders, and counts the private keys in your SSH folder by what's in them, whatever they're named.
// It never prints file names or contents, so it is safe to run anywhere.
// Run it in your own terminal first, then inside your sandbox in Turbo Sandbox.
import { open, readdir, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { credentialDirs, credentialFiles, sshDir } from "./where.mjs";

console.log(`Project folder: ${process.cwd()}`);
console.log(`Home folder:    ${homedir()}\n`);

const missing = (err) => (err.code === "ENOENT" ? "no such file" : err.code);

for (const [label, path] of credentialDirs()) {
  try {
    const entries = await readdir(path);
    console.log(`  ${label.padEnd(18)} visible, ${entries.length} item(s)`);
  } catch (err) {
    console.log(`  ${label.padEnd(18)} ${missing(err)}`);
  }
}

for (const [label, path] of credentialFiles()) {
  try {
    await stat(path);
    console.log(`  ${label.padEnd(18)} visible`);
  } catch (err) {
    console.log(`  ${label.padEnd(18)} ${missing(err)}`);
  }
}

/** Whether a file starts the way a private key does (OpenSSH, PEM or PuTTY). */
async function isPrivateKey(path) {
  let file;
  try {
    file = await open(path, "r");
    const { buffer, bytesRead } = await file.read(Buffer.alloc(64), 0, 64, 0);
    const head = buffer.subarray(0, bytesRead).toString("latin1");
    return (
      (head.startsWith("-----BEGIN ") && head.includes("PRIVATE KEY-----")) ||
      head.startsWith("PuTTY-User-Key-File-")
    );
  } catch {
    return false;
  } finally {
    await file?.close();
  }
}

const [sshLabel, ssh] = sshDir();
try {
  const names = await readdir(ssh);
  let keys = 0;
  for (const name of names) if (await isPrivateKey(join(ssh, name))) keys++;
  const config = names.includes("config") ? "config, " : "";
  const known = names.includes("known_hosts") ? "known_hosts, " : "";
  console.log(
    `  ${sshLabel.padEnd(18)} visible: ${config}${known}${keys} private key(s)`,
  );
} catch (err) {
  console.log(`  ${sshLabel.padEnd(18)} ${missing(err)}`);
}
