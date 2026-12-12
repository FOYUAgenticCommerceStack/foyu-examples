# FOYU examples

**Working examples for building on FOYU: connect an AI assistant to FOYU's MCP servers, call the FOYU API from TypeScript and Python, and verify an agent's signed run records.** Copy what you need; every example is short and runs on its own.

[foyu.ai](https://foyu.ai) · [Developers](https://foyu.ai/developers) · [MCP servers](https://foyu.ai/docs/mcp) · [API docs](https://foyu.ai/docs/api)

| Folder | What it shows |
|---|---|
| [`mcp/`](mcp) | The four FOYU MCP addresses and how to add them to Claude and Claude Code |
| [`typescript/`](typescript) | The Agent Store and a Commerce Tools write with [`@foyu/client`](https://github.com/FOYUAgenticCommerceStack/foyu-typescript) |
| [`python/`](python) | The Agent Store with [`foyu`](https://github.com/FOYUAgenticCommerceStack/foyu-python) |
| [`agent-spec/`](agent-spec) | Checking signed run records with [`@foyu/agent-spec`](https://github.com/FOYUAgenticCommerceStack/foyu-agent-spec) |

## FAQ

**Do I need an account?** The MCP servers sign you in with your FOYU account. The API examples need a developer API key; access is by invitation today, at [foyu.ai/developers](https://foyu.ai/developers). The run-record check needs no account.

**Can an assistant buy something without me?** Only within the limits you signed with your passkey. FOYU's policy engine decides every order: placed, needs your yes, or not allowed. An assistant can never approve an order itself.

## Licence

Apache License 2.0. See [LICENSE](LICENSE).
