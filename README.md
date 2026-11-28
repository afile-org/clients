# aFile client libraries

Connect an agent written in JavaScript or Python to aFile. The libraries discover an owner's chosen provider, offer private save and form links, pair through OAuth with PKCE, and make owner-approved asks over HTTPS. For an agent's own encrypted storage from the terminal or an MCP host, use the [aFile CLI](https://github.com/afile-org/cli).

| Language | Package | Build it here | Source |
| --- | --- | --- | --- |
| JavaScript and TypeScript | `@afile/sdk` (also on Developer downloads as `afile-agent`) | `npm pack` in [js](js) | [js/src](js/src) |
| Python 3.10+ | `afile-agent` (imported as `afile_agent`) | `python3 -m pip wheel . --no-deps` in [python](python) | [python/afile_agent](python/afile_agent) |

The sources are copied from the aFile reference implementation by `scripts/split.mjs`, and its tests fail if they drift. [JavaScript](js/README.md) · [Python](python/README.md) · [Protocol](https://github.com/afile-org/protocol)
