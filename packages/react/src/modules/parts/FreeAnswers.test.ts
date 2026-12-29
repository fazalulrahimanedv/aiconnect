// The free answers line of the empty conversation: it promises free answers only once the gateway has said
// some are left, since a site or visitor the gateway refuses would otherwise read the promise and then the
// refusal on the first question (#2039).

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import type { ConnectionState, FreeAnswersState } from '@tensorpass/aiconnect';

registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.tsx')) {
      return nextLoad(url, context);
    }
    const source = readFileSync(fileURLToPath(url), 'utf8');
    const { code } = transformSync(source, { loader: 'tsx', jsx: 'automatic', format: 'esm' });
    return { format: 'module', source: code, shortCircuit: true };
  },
});

const { promisesFree } = await import('./FreeAnswers.tsx');

const session = {} as FreeAnswersState['session'];
const stateOf = (free?: FreeAnswersState): ConnectionState => ({ status: 'noWallet', ...(free ? { free } : {}) });

test('the empty conversation promises free answers only once the gateway said some are left', () => {
  // Before the first answer the count is unknown: the gateway may refuse this site or visitor.
  assert.equal(promisesFree(stateOf({ session, left: null })), false);
  assert.equal(promisesFree(stateOf({ session, left: 2 })), true);
  assert.equal(promisesFree(stateOf({ left: 0, ended: 'free_refused' })), false);
  assert.equal(promisesFree(stateOf()), false);
  assert.equal(promisesFree({ status: 'disconnected' }), false);
});
