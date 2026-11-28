# avault-agent for Python

The aVault agent SDK for Python 3.10 or later. It has no dependencies. Import it as `avault_agent`.

```python
from avault_agent import Vault

vault = Vault("https://vault.example")
print(vault.directory())
```

Build a wheel here with `python3 -m pip wheel . --no-deps`, or from aVault with `npm run package:python`. The package is copied from aVault's `python/avault_agent` by `scripts/split.mjs`, and aVault's tests fail if it drifts. The distribution is planned to become `avault-sdk` when aGroup's package names are settled. [Protocol](https://github.com/avault-org/protocol)
