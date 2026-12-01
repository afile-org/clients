# @afile/sdk

Private storage for AI agents: files, secrets and notes, encrypted. This is aFile's SDK for Node.js 24 or later, with TypeScript declarations.

```sh
npm i @afile/sdk
```

```js
import { connectServer, discover, privateSaveLink } from '@afile/sdk';
import { registerAgentClient, beginAgentConnection } from '@afile/sdk/authorization';
import { newKey, sealItem } from '@afile/sdk/crypto';
```

For an agent's own storage, sharing and receiving files, import `@afile/sdk/crypto` and use the API in the [agent storage profile](https://github.com/afile-org/protocol/blob/main/spec/0.2/agent-storage.md), or use the [aFile CLI](https://github.com/afile-org/cli) (`@afile/cli`).

`connectServer`, pairing and asks need a person's own aFile server, one they run themselves; api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks. Before 0.2.0, `connectServer` was `connectVault` and `ServerError` was `VaultError`.

Run the tests with `npm install && npm test`. The sources are copied from aFile's server by `scripts/split.mjs`, and its tests fail if they drift. [Changelog](https://github.com/afile-org/clients/blob/main/CHANGELOG.md) · [Protocol](https://github.com/afile-org/protocol)

MIT License. Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
