// Check an agent's signed run records with the engine's public key alone (FOYU Agent Spec v0.2, section 9).
// From the root of this repository:
//   npm install
//   npm run verify                                  checks the example records that come with the spec
//   npm run verify -- records.json public-key.pem   checks your own
import { readFileSync } from "node:fs";
import { verifyRunChain } from "@foyu/agent-spec";

const examples = new URL("../node_modules/@foyu/agent-spec/vectors/", import.meta.url);
const [records = new URL("example-records.json", examples), key = new URL("example-public-key.pem", examples)] = process.argv.slice(2);
const { ok, results } = verifyRunChain(JSON.parse(readFileSync(records, "utf8")), readFileSync(key, "utf8"));
if (ok) console.log(`All ${results.length} records verify and follow each other.`);
else console.log("A record does not verify:", results);
process.exit(ok ? 0 : 1);
