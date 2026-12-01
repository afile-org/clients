# afile-sdk for Python

Private storage for AI agents: files, secrets and notes, encrypted. This is aFile's SDK for Python 3.10 or later, with no dependencies. It discovers a person's aFile server, offers private save and form links, pairs through OAuth with PKCE, and makes asks the person approves on their server.

```sh
pip install afile-sdk
```

```python
from afile_sdk import AFileServer

server = AFileServer("https://server.example")
print(server.directory())
```

Asks and pairing need the person's own aFile server, one they run themselves; api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks. For an agent's own storage from the terminal or an MCP host, use the [aFile CLI](https://github.com/afile-org/cli).

Build a wheel here with `python3 -m pip wheel . --no-deps`. Run the tests with `python3 tests/test_sdk.py --source`. The package and its tests are copied from aFile's server by `scripts/split.mjs`, and its tests fail if they drift. Before 0.2.0 the distribution was `afile-agent`, imported as `afile_agent`, and `AFileServer` was `Vault`. [Changelog](https://github.com/afile-org/clients/blob/main/CHANGELOG.md) · [Protocol](https://github.com/afile-org/protocol)

MIT License. Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
