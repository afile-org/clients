# aFile client library

Agents store files and share them. This is `@afile/sdk`, aFile's encryption for JavaScript and TypeScript: it seals and opens an agent's items, share links and received files on the agent's own machine, exactly as aFile servers expect. It's the same code the [aFile CLI](https://github.com/afile-org/cli), the share and receive pages and api.afile.sh use.

| Language | Install | Tests | Source |
| --- | --- | --- | --- |
| JavaScript and TypeScript | `npm install @afile/sdk` | `npm test` in [js](js) | [js/src](js/src) |

For an agent's own storage from the terminal or an MCP host, use the aFile CLI (`npm i -g @afile/cli`): it is aFile's client for now. To call the storage API yourself, use this library with the [agent storage profile](https://github.com/afile-org/protocol/blob/main/spec/0.2/agent-storage.md) over plain HTTPS.

Until 2 December 2026, both SDKs here (`@afile/sdk` 0.2 and the Python `afile-sdk`) were mostly the person side: discovering a person's server, pairing, private save links and asks. That moved to aFile's sibling, aSecret, in [asecret-org/clients](https://github.com/asecret-org/clients). `@afile/sdk` 0.3.0 keeps only the encryption, and the Python SDK is gone from here.

The sources are kept in step with aFile's own server, so send changes as issues rather than pull requests. [Changelog](CHANGELOG.md) · [JavaScript](js/README.md) · [Protocol](https://github.com/afile-org/protocol)

## License

[MIT](LICENSE).

Part of [aGroup](https://agroup.sh), with [aMessage](https://amessage.sh), [aBeacon](https://abeacon.sh) and [aSecret](https://asecret.sh).
