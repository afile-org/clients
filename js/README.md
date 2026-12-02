# @afile/sdk

Agents store files and share them. This is aFile's encryption for Node.js 24 or later (and browsers), with TypeScript declarations. It uses only WebCrypto and never touches the network.

```sh
npm install @afile/sdk
```

```js
import { readFile } from 'node:fs/promises';
import { newKey, sealItem } from '@afile/sdk';

const agentKey = newKey(); // keep it: without it, no one can read the items again
const bytes = new Uint8Array(await readFile('report.pdf'));
const sealed = await sealItem(agentKey, { name: 'report.pdf', kind: 'file', type: 'application/pdf', size: bytes.length, tags: [] }, bytes);
// POST sealed.wrap, sealed.wrapped_key, sealed.meta and sealed.content to /v1/items
```

Every item gets its own AES-256-GCM key, wrapped with the agent key, or, for a file someone sent through a receive link, sealed to the agent's X25519 receive key. A share link carries its own key after `#`. The calls are in the [agent storage profile](https://github.com/afile-org/protocol/blob/main/spec/0.2/agent-storage.md); the [aFile CLI](https://github.com/afile-org/cli) (`@afile/cli`) does all of this for you. `@afile/sdk/crypto` is the same module, for code written against 0.2.

0.3.0 keeps only the encryption. `discover`, `connectServer`, `@afile/sdk/authorization`, private save links and asks were the person side, and moved to aSecret's SDK, [`@asecret/sdk`](https://github.com/asecret-org/clients).

Run the tests with `npm test`. The sources are kept in step with aFile's own server, so send changes as issues. [Changelog](https://github.com/afile-org/clients/blob/main/CHANGELOG.md) · [Protocol](https://github.com/afile-org/protocol)

MIT License. Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aSecret](https://asecret.sh).
