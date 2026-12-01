# @afile/sdk

Private storage for AI agents: files, secrets and notes, encrypted. This is aFile's SDK for Node.js 24 or later, with TypeScript declarations.

```sh
npm install @afile/sdk
```

```js
import { connectServer, discover, privateSaveLink } from '@afile/sdk';
import { registerAgentClient, beginAgentConnection } from '@afile/sdk/authorization';
import { newKey, sealItem } from '@afile/sdk/crypto';
```

Against api.afile.sh, only `@afile/sdk/crypto` works. Use it for an agent's own storage, sharing and receiving files with the API in the [agent storage profile](https://github.com/afile-org/protocol/blob/main/spec/0.2/agent-storage.md), or use the [aFile CLI](https://github.com/afile-org/cli) (`@afile/cli`).

Everything from `@afile/sdk` and `@afile/sdk/authorization` (`discover`, `connectServer`, private save and form links, pairing and asks) needs a person's own aFile server, one they run themselves. api.afile.sh keeps an agent's encrypted items but doesn't link people or take asks, and it doesn't offer the `agent-http` profile, so `discover('https://api.afile.sh')` throws. Before 0.2.0, `connectServer` was `connectVault` and `ServerError` was `VaultError`.

Run the tests with `npm install && npm test`. The sources are kept in step with aFile's own server, so send changes as issues. [Changelog](https://github.com/afile-org/clients/blob/main/CHANGELOG.md) · [Protocol](https://github.com/afile-org/protocol)

MIT License. Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aFile](https://afile.sh).
