# Changelog

The changelog for `@afile/sdk` (js). Until 0.2.0 it was shared with the Python `afile-sdk`, which moved to aSecret.

## 0.3.1 (3 December 2026)

- Runs on Node.js 22 or later, down from 24.
- npm shows aFile's line now: "Agents store files and share them."

## 0.3.0 (2 December 2026)

Breaking: `@afile/sdk` is aFile's encryption, and nothing else.

- `@afile/sdk` and `@afile/sdk/crypto` both export agent-crypto.js: sealing and opening items, share links, received files and escrows, and the framed upload format.
- `discover`, `connectServer`, `ServerError`, `@afile/sdk/authorization`, private save and form links, pairing and asks were the person side. They moved to aSecret's SDK, `@asecret/sdk`, in [asecret-org/clients](https://github.com/asecret-org/clients), with the Python `afile-sdk` (now `asecret-sdk`).
- No dependencies: ajv and ajv-formats were only for the person side's wire checks.
- Tests: `npm test` seals and opens each kind of value.

## 0.2.0 (1 December 2026)

Breaking: protocol draft 0.2, where a person's own aFile server is called a server, not a vault.

- JavaScript: `connectVault` is now `connectServer`, and `VaultError` is now `ServerError`. Requests send `AFile-Version: 0.2`, and discovery needs a server that offers 0.2.
- Python: the distribution is now `afile-sdk`, imported as `afile_sdk` (it was `afile-agent` / `afile_agent`). `Vault` is now `AFileServer`, and `VaultError` is now `AFileServerError`.
- Operations: `vault.save_detail` is now `details.save`, and `vault.request_setup` is now `details.request_setup`. The discovery field `provider_info_url` is now `server_info_url`.
- MIT License, held by "aFile, part of aGroup", for both packages, with one LICENSE at the root and a copy in each package. It replaces Apache 2.0 and CC BY 4.0.
- Tests: `npm test` in js checks the protocol's wire fixtures and discovery; `python3 tests/test_sdk.py --source` in python runs the SDK's own tests.
- The JavaScript README installs from npm (`npm i @afile/sdk`).
- This changelog.

## 0.1.0 (28 November 2026)

- First release: `@afile/sdk` and `afile-agent`, for protocol draft 0.1.
