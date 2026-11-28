# afile-agent for Python

The aFile agent SDK for Python 3.10 or later. It has no dependencies. Import it as `afile_agent`.

```python
from afile_agent import Vault

vault = Vault("https://vault.example")
print(vault.directory())
```

Build a wheel here with `python3 -m pip wheel . --no-deps`, or from aFile with `npm run package:python`. The package is copied from aFile's `python/afile_agent` by `scripts/split.mjs`, and aFile's tests fail if it drifts. The distribution is planned to become `afile-sdk` when aGroup's package names are settled. [Protocol](https://github.com/afile-org/protocol)
