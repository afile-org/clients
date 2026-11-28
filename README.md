# aVault client libraries

Connect an agent written in JavaScript or Python to aVault. The libraries discover an owner's chosen provider, offer private save and form links, pair through OAuth with PKCE, and make owner-approved asks over HTTPS. For an agent's own encrypted storage from the terminal or an MCP host, use the [aVault CLI](https://github.com/avault-org/cli).

| Language | Package | Build it here | Source |
| --- | --- | --- | --- |
| JavaScript and TypeScript | `@avault/sdk` (also on Developer downloads as `avault-agent`) | `npm pack` in [js](js) | [js/src](js/src) |
| Python 3.10+ | `avault-agent` (imported as `avault_agent`) | `python3 -m pip wheel . --no-deps` in [python](python) | [python/avault_agent](python/avault_agent) |

The sources are copied from the aVault reference implementation by `scripts/split.mjs`, and its tests fail if they drift. [JavaScript](js/README.md) · [Python](python/README.md) · [Protocol](https://github.com/avault-org/protocol)
