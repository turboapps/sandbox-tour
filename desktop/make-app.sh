#!/bin/sh
# npm run app: build the native Mac app into desktop/out/Works On My Machine.app.
# Needs Apple's command-line tools (xcode-select --install).
set -e
cd "$(dirname "$0")"
APP="out/Works On My Machine.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
swiftc -O -parse-as-library ExcuseApp.swift -o "$APP/Contents/MacOS/WorksOnMyMachine"
cp Info.plist "$APP/Contents/Info.plist"
node --input-type=module -e '
  import { excuses } from "../src/excuses.mjs";
  process.stdout.write(JSON.stringify(excuses));
' > "$APP/Contents/Resources/excuses.json"
codesign --force --sign - "$APP"
echo "built desktop/$APP"
echo "open it with: open \"desktop/$APP\""
