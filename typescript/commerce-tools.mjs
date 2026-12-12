// Update stock through a signed Commerce Tools connection. FOYU's policy engine answers allow, ask or deny;
// "ask" waits for the connection's owner. Re-running with the same idempotency key never writes twice.
// FOYU_API_KEY=fyk_... CONNECTION=conn_... node typescript/commerce-tools.mjs
import { FoyuClient } from "@foyu/client";

const foyu = new FoyuClient({ apiKey: process.env.FOYU_API_KEY });
const result = await foyu.callTool({
  connection: process.env.CONNECTION,
  action: "stock.update",
  input: { sku: "OAT-1L", inStock: 24 },
  idempotencyKey: "example-stock-oat-1l-2026-12-12",
});
console.log(JSON.stringify(result, null, 2));
