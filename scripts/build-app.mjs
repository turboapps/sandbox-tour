// npm run app: build the native app for this computer into desktop/out/.
//
//   Mac:     desktop/out/Works On My Machine.app (Swift; needs xcode-select --install)
//   Windows: desktop/out/WorksOnMyMachine.exe (C#, with the compiler that comes with Windows)
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, rm, copyFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { excuses } from "../src/excuses.mjs";

const desktop = fileURLToPath(new URL("../desktop/", import.meta.url));
const out = join(desktop, "out");
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });

if (process.platform === "darwin") {
  const app = join(out, "Works On My Machine.app");
  await rm(app, { recursive: true, force: true });
  await mkdir(join(app, "Contents", "MacOS"), { recursive: true });
  await mkdir(join(app, "Contents", "Resources"), { recursive: true });
  run("swiftc", [
    "-O",
    "-parse-as-library",
    join(desktop, "mac", "ExcuseApp.swift"),
    "-o",
    join(app, "Contents", "MacOS", "WorksOnMyMachine"),
  ]);
  await copyFile(
    join(desktop, "mac", "Info.plist"),
    join(app, "Contents", "Info.plist"),
  );
  await writeFile(
    join(app, "Contents", "Resources", "excuses.json"),
    JSON.stringify(excuses),
  );
  run("codesign", ["--force", "--sign", "-", app]);
  console.log(
    `built desktop/out/Works On My Machine.app\nopen it with: open "desktop/out/Works On My Machine.app"`,
  );
} else if (process.platform === "win32") {
  const windir = process.env.WINDIR ?? "C:\\Windows";
  const csc = ["Framework64", "Framework"]
    .map((dir) => join(windir, "Microsoft.NET", dir, "v4.0.30319", "csc.exe"))
    .find((path) => existsSync(path));
  if (!csc) {
    console.error(
      "Can't find the C# compiler that comes with Windows (.NET Framework 4.x csc.exe).",
    );
    process.exit(1);
  }
  await mkdir(out, { recursive: true });
  run(csc, [
    "/nologo",
    "/target:winexe",
    "/optimize+",
    `/out:${join(out, "WorksOnMyMachine.exe")}`,
    "/r:System.Windows.Forms.dll",
    "/r:System.Drawing.dll",
    join(desktop, "windows", "ExcuseApp.cs"),
  ]);
  await writeFile(join(out, "excuses.txt"), excuses.join("\r\n"));
  console.log(
    `built desktop\\out\\WorksOnMyMachine.exe\nopen it with: start desktop\\out\\WorksOnMyMachine.exe`,
  );
} else {
  console.error(
    "The native app is for macOS and Windows. The web app (npm start) runs anywhere.",
  );
  process.exit(1);
}
