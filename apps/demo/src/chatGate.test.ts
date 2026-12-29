import assert from 'node:assert/strict';
import { test } from 'node:test';
import { showsChat } from './chatGate.ts';

test('the demo chat shows for free answers, not only for a connected account', () => {
  const free = { status: 'noWallet', free: { session: { model: 'free-model' }, left: 3 } };
  assert.equal(showsChat(free as never), true);
  assert.equal(showsChat({ status: 'noWallet' } as never), false);
  assert.equal(showsChat({ status: 'connected' } as never), true);
});
