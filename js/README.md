# @avault/sdk

The aVault agent SDK for Node.js 24 or later, with TypeScript declarations. It is the SDK from the `avault-agent` download under its aGroup name. The `avault` CLI is its own package, `@avault/cli`.

```js
import { connectVault, discover, privateSaveLink } from '@avault/sdk';
import { registerAgentClient, beginAgentConnection } from '@avault/sdk/authorization';
```

Run `npm pack` in this folder, or `npm run package:sdk` from aVault, and `npm install` the tarball in an agent project. For storage, sharing and receiving files, import `@avault/sdk/crypto` and use the API in the [agent storage profile](https://github.com/avault-org/protocol/blob/main/spec/0.1/agent-storage.md), or use the [aVault CLI](https://github.com/avault-org/cli). The sources here are copied from aVault by `scripts/split.mjs`, and aVault's tests fail if they drift.
