// Check an agent's signed run records with the engine's public key alone (FOYU Agent Spec v0.2, section 9).
// npm install github:FOYUAgenticCommerceStack/foyu-agent-spec
// node agent-spec/verify-run-records.mjs records.json public-key.pem
import { readFileSync } from "node:fs";
import { verifyRunChain } from "@foyu/agent-spec";

const [records, key] = process.argv.slice(2);
const { ok, results } = verifyRunChain(JSON.parse(readFileSync(records, "utf8")), readFileSync(key, "utf8"));
console.log(ok ? "All records verify and follow each other." : "A record does not verify:", results);
process.exit(ok ? 0 : 1);
