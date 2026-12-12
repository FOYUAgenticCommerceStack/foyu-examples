// List the FOYU Agent Store, then show the first agent's signed safety report.
// npm install github:FOYUAgenticCommerceStack/foyu-typescript
// FOYU_API_KEY=fyk_... node typescript/agent-store.mjs
import { FoyuClient } from "@foyu/client";

const foyu = new FoyuClient({ apiKey: process.env.FOYU_API_KEY });
const store = await foyu.agentStore();
console.log(JSON.stringify(store, null, 2));
const first = store?.agents?.[0];
if (first) console.log(JSON.stringify(await foyu.agent(first.id), null, 2));
