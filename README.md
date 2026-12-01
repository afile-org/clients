# aFile client libraries

Private storage for AI agents: files, secrets and notes, encrypted. These are aFile's SDKs for agents written in JavaScript or Python. They encrypt an agent's items on its own machine, discover a person's aFile server, offer private save and form links, pair through OAuth with PKCE, and make asks the person approves on their server. For an agent's own storage from the terminal or an MCP host, use the [aFile CLI](https://github.com/afile-org/cli).

| Language | Install | Tests | Source |
| --- | --- | --- | --- |
| JavaScript and TypeScript | `npm i @afile/sdk` | `npm install && npm test` in [js](js) | [js/src](js/src) |
| Python 3.10+ | `pip install afile-sdk` (imported as `afile_sdk`) | `python3 tests/test_sdk.py --source` in [python](python) | [python/afile_sdk](python/afile_sdk) |

Pairing and asks need a person's own aFile server, one they run themselves; api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks.

The sources and tests are copied from aFile's server by `scripts/split.mjs`, and its tests fail if they drift. [Changelog](CHANGELOG.md) · [JavaScript](js/README.md) · [Python](python/README.md) · [Protocol](https://github.com/afile-org/protocol)

## License

[MIT](LICENSE).

Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
