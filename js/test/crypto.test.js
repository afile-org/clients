// @afile/sdk is aFile's encryption: what the CLI, the server's pages and api.afile.sh use. These
// tests seal and open each kind of value the agent storage API carries.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  fingerprint,
  frameItem,
  itemKeyOf,
  newKey,
  newReceiveKeys,
  openContent,
  openMeta,
  openShare,
  sealForReceiver,
  sealItem,
  sealShare,
  sealToReceiveKey,
  unframeItem,
} from '@afile/sdk';

const bytes = new TextEncoder().encode('Quarterly report');
const meta = { name: 'report.txt', kind: 'file', type: 'text/plain', size: bytes.length, tags: ['q3'] };

test('an item opens with the agent key, and not with another', async () => {
  const agentKey = newKey();
  const sealed = await sealItem(agentKey, meta, bytes);
  assert.equal(sealed.wrap, 'agent');
  assert.ok(!Buffer.from(sealed.content).toString('latin1').includes('Quarterly'));
  const itemKey = await itemKeyOf(sealed, { agentKey });
  assert.deepEqual(await openMeta(itemKey, sealed.meta), meta);
  assert.deepEqual(await openContent(itemKey, sealed.content), bytes);
  await assert.rejects(itemKeyOf(sealed, { agentKey: newKey() }));
});

test('a received file opens with the receive key only', async () => {
  const keys = await newReceiveKeys();
  const sent = await sealForReceiver(keys.public, meta, bytes);
  assert.equal(sent.wrap, 'receive');
  const itemKey = await itemKeyOf(sent, { receivePrivate: keys.private, receivePublic: keys.public });
  assert.deepEqual(await openContent(itemKey, sent.content), bytes);
  assert.match(await fingerprint(keys.public), /^[A-Za-z0-9_-]+$/);
  const other = await newReceiveKeys();
  await assert.rejects(itemKeyOf(sent, { receivePrivate: other.private, receivePublic: other.public }));
});

test('a share copy opens with the key after # in its link', async () => {
  const share = await sealShare(meta, bytes);
  const opened = await openShare(share.key, share.meta, share.content);
  assert.deepEqual(opened.meta, meta);
  assert.deepEqual(opened.content, bytes);
  await assert.rejects(openShare(newKey(), share.meta, share.content));
});

test('an escrow is sealed to a person key, and a framed upload reads back', async () => {
  const person = await newReceiveKeys();
  assert.equal(typeof (await sealToReceiveKey(person.public, new TextEncoder().encode('{"agent":"key"}'))), 'string');
  const framed = frameItem({ wrap: 'agent', meta: 'm' }, bytes);
  const { fields, content } = unframeItem(framed);
  assert.deepEqual(fields, { wrap: 'agent', meta: 'm' });
  assert.deepEqual(content, bytes);
});
