// Update stock through a signed Commerce Tools connection. FOYU's policy engine answers allow, ask or deny;
// "ask" waits for the connection's owner. Re-running with the same idempotency key never writes twice.
// Sign a connection in the developer app first (Tools): that needs your passkey, and gives you the connection id.
// The key needs the scope tools:write. From the root of this repository:
//   npm install
//   FOYU_API_KEY=<your developer key> CONNECTION=<connection id> npm run commerce-tools
import { FoyuClient } from "@foyu/client";

if (!process.env.FOYU_API_KEY || !process.env.CONNECTION) {
  console.error("Set FOYU_API_KEY to a developer key and CONNECTION to a connection you signed. Access is by invitation: https://foyu.ai/business/developers/register-interest");
  process.exit(2);
}
const foyu = new FoyuClient({ apiKey: process.env.FOYU_API_KEY });
const result = await foyu.callTool({
  connection: process.env.CONNECTION,
  action: "stock.update",
  input: { sku: "OAT-1L", inStock: true },
  idempotencyKey: "example-stock-oat-1l-2026-12-12",
});
console.log(JSON.stringify(result, null, 2));
