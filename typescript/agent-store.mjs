// List the FOYU Agent Store, then show the first agent's signed safety report.
// From the root of this repository:
//   npm install
//   FOYU_API_KEY=<your developer key> npm run agent-store
import { FoyuClient } from "@foyu/client";

if (!process.env.FOYU_API_KEY) {
  console.error("Set FOYU_API_KEY to a developer key. Access is by invitation: https://foyu.ai/business/developers/register-interest");
  process.exit(2);
}
const foyu = new FoyuClient({ apiKey: process.env.FOYU_API_KEY });
const store = await foyu.agentStore();
console.log(JSON.stringify(store, null, 2));
const first = store?.agents?.[0];
if (first) console.log(JSON.stringify(await foyu.agent(first.id), null, 2));
