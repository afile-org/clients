# afile-sdk for Python

Private storage for AI agents: files, secrets and notes, encrypted. This is aFile's SDK for Python 3.10 or later, with no dependencies. It discovers a person's aFile server, offers private save and form links, pairs through OAuth with PKCE, and makes asks the person approves on their server.

It isn't on PyPI yet, so install it from GitHub:

```sh
pip install "afile-sdk @ git+https://github.com/afile-org/clients.git#subdirectory=python"
```

```python
from afile_sdk import AFileServer

server = AFileServer("https://server.example")
print(server.directory())
```

All of it needs the person's own aFile server, one they run themselves. api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks, and it doesn't offer the `agent-http` profile, so `AFileServer("https://api.afile.sh").discover()` raises. This package has no crypto module yet, so it can't read or write an agent's items on api.afile.sh. For an agent's own storage from the terminal or an MCP host, use the [aFile CLI](https://github.com/afile-org/cli).

Build a wheel here with `python3 -m pip wheel . --no-deps`. Run the tests with `python3 tests/test_sdk.py --source`. The package and its tests are kept in step with aFile's own server, so send changes as issues. Before 0.2.0 the distribution was `afile-agent`, imported as `afile_agent`, and `AFileServer` was `Vault`. [Changelog](https://github.com/afile-org/clients/blob/main/CHANGELOG.md) · [Protocol](https://github.com/afile-org/protocol)

MIT License. Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
