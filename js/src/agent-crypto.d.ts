// Types for agent-crypto.js, which the SDK exports as @afile/sdk/crypto.

export function toBase64url(bytes: Uint8Array): string;
export function fromBase64url(text: string): Uint8Array;
/** A new random 32-byte key, base64url. */
export function newKey(): string;
export function sha256Hex(bytes: Uint8Array): Promise<string>;
/** A new X25519 receive key pair, base64url (raw public key, PKCS #8 private key). */
export function newReceiveKeys(): Promise<{ public: string; private: string }>;
export function fingerprint(publicKey: string): Promise<string>;
/** Seal bytes so only the holder of the receive private key can open them. */
export function sealToReceiveKey(publicKey: string, bytes: Uint8Array): Promise<string>;
export function wrapItemKey(agentKey: string, itemKey: Uint8Array): Promise<string>;
/** The raw key of a stored item, unwrapped with the agent key or the receive key, as `item.wrap` says. */
export function itemKeyOf(
  item: { wrap: string; wrapped_key: string },
  keys: { agentKey?: string; receivePrivate?: string; receivePublic?: string },
): Promise<Uint8Array>;
export function sealMeta(itemKey: Uint8Array, meta: unknown): Promise<string>;
export function openMeta(itemKey: Uint8Array, sealedMeta: string): Promise<any>;
export function sealContent(itemKey: Uint8Array, bytes: Uint8Array): Promise<Uint8Array>;
export function openContent(itemKey: Uint8Array, sealedBytes: Uint8Array): Promise<Uint8Array>;
/** A new item: its own key, wrapped with the agent key, with sealed metadata and contents. */
export function sealItem(
  agentKey: string,
  meta: unknown,
  bytes: Uint8Array,
): Promise<{ itemKey: Uint8Array; wrap: 'agent'; wrapped_key: string; meta: string; content: Uint8Array }>;
/** A file sent through a receive link, sealed to the agent's receive key. */
export function sealForReceiver(
  receivePublic: string,
  meta: unknown,
  bytes: Uint8Array,
): Promise<{ wrap: 'receive'; wrapped_key: string; meta: string; content: Uint8Array }>;
/** A copy of one item under a fresh key for a share link. The key goes after "#" in the link. */
export function sealShare(meta: unknown, bytes: Uint8Array): Promise<{ key: string; meta: string; content: Uint8Array }>;
export function openShare(
  key: string,
  sealedMeta: string,
  sealedBytes?: Uint8Array,
): Promise<{ meta: any; content: Uint8Array | undefined }>;
/** The media type of a framed item upload: application/afile-item. */
export const ITEM_TYPE: string;
export function frameItem(fields: Record<string, unknown>, content: Uint8Array): Uint8Array;
export function unframeItem(bytes: Uint8Array): { fields: any; content: Uint8Array };
