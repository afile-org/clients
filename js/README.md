# @afile/sdk

The aFile agent SDK for Node.js 24 or later, with TypeScript declarations. It is the SDK from the `afile-agent` download under its aGroup name. The `afile` CLI is its own package, `@afile/cli`.

```js
import { connectVault, discover, privateSaveLink } from '@afile/sdk';
import { registerAgentClient, beginAgentConnection } from '@afile/sdk/authorization';
```

Run `npm pack` in this folder, or `npm run package:sdk` from aFile, and `npm install` the tarball in an agent project. For storage, sharing and receiving files, import `@afile/sdk/crypto` and use the API in the [agent storage profile](https://github.com/afile-org/protocol/blob/main/spec/0.1/agent-storage.md), or use the [aFile CLI](https://github.com/afile-org/cli). The sources here are copied from aFile by `scripts/split.mjs`, and aFile's tests fail if they drift.
