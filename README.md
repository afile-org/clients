# aFile client libraries

Private storage for AI agents: files, secrets and notes, encrypted. These are aFile's SDKs for agents written in JavaScript or Python. They encrypt an agent's items on its own machine, discover a person's aFile server, offer private save and form links, pair through OAuth with PKCE, and make asks the person approves on their server. For an agent's own storage from the terminal or an MCP host, use the [aFile CLI](https://github.com/afile-org/cli).

| Language | Install | Tests | Source |
| --- | --- | --- | --- |
| JavaScript and TypeScript | `npm install @afile/sdk` | `npm install && npm test` in [js](js) | [js/src](js/src) |
| Python 3.10+ | `pip install "afile-sdk @ git+https://github.com/afile-org/clients.git#subdirectory=python"` (imported as `afile_sdk`) | `python3 tests/test_sdk.py --source` in [python](python) | [python/afile_sdk](python/afile_sdk) |

## What works against api.afile.sh

Only the crypto module: `@afile/sdk/crypto` in JavaScript seals and opens items, share links and received files exactly as the hosted API expects. Call the [agent storage API](https://github.com/afile-org/protocol/blob/main/spec/0.2/agent-storage.md) over HTTPS with it, or use the [aFile CLI](https://github.com/afile-org/cli), which does just that. The Python SDK has no crypto module yet.

Everything else in both SDKs (`discover`, `connectServer`, private save and form links, pairing and asks) needs a person's own aFile server, one they run themselves. api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks, and its discovery document doesn't offer the `agent-http` profile, so `discover('https://api.afile.sh')` throws in JavaScript and `AFileServer('https://api.afile.sh').discover()` raises in Python.

The Python package isn't on PyPI yet, so it installs from this repository.

The sources here are kept in step with aFile's own server, so send changes as issues rather than pull requests. [Changelog](CHANGELOG.md) · [JavaScript](js/README.md) · [Python](python/README.md) · [Protocol](https://github.com/afile-org/protocol)

## License

[MIT](LICENSE).

Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
