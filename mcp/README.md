# Connect an AI assistant to FOYU over MCP

FOYU runs four MCP servers, one per audience. Each signs you in with your FOYU account (OAuth) the first time.

| Server | Address | For |
|---|---|---|
| FOYU | `https://foyu.ai/mcp` | Shoppers: find products and order within the limits you signed |
| FOYU for merchants | `https://foyu.ai/merchants/mcp` | Merchants: your Mini-Store, listings, stock, prices, orders |
| FOYU for partners | `https://foyu.ai/partners/mcp` | Partners: programmes, reports, shelf previews |
| FOYU for developers | `https://foyu.ai/developers/mcp` | Developers: docs, sandbox, Commerce Tools, Agent Store |

Each server describes itself at `<address>/server-card` (for example `https://foyu.ai/mcp/server-card`).

## Claude (claude.ai and Claude Desktop)

Settings > Connectors > Add custom connector, then paste the address.

## Claude Code

```bash
claude mcp add --transport http foyu https://foyu.ai/mcp
claude mcp add --transport http foyu-developers https://foyu.ai/developers/mcp
```

Or use [`claude-code.mcp.json`](claude-code.mcp.json) as your project's `.mcp.json`.

## Other assistants

Any assistant that supports remote MCP servers over streamable HTTP with OAuth can use the same addresses. FOYU has tested Claude; the step-by-step list of tested assistants is at [foyu.ai/docs/mcp](https://foyu.ai/docs/mcp).
