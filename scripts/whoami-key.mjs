// The tour's "Start the agent": which API key does this project see?
//
// Prints a short fingerprint of an API key from the environment: its start, its last four
// characters, its length and a hash. Never the key itself.
//
//   npm run tour:key                    # EXCUSES_API_KEY
//   npm run tour:key -- OPENAI_API_KEY  # any other name
import { createHash } from "node:crypto";

const name = process.argv[2] ?? "EXCUSES_API_KEY";
const key = process.env[name];

if (!key) {
  console.log(`${name} isn't set here.`);
  process.exit(0);
}

const hash = createHash("sha256").update(key).digest("hex").slice(0, 12);
console.log(
  `${name}  ${key.slice(0, 6)}…${key.slice(-4)}  (${key.length} characters, sha256 ${hash})`,
);
