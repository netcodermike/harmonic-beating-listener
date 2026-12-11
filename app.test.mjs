import assert from 'node:assert/strict';
import { test } from 'node:test';
import { beatRate, envelope } from './app.mjs';
assert.equal(beatRate(440,445),5);
assert.equal(beatRate(445,440),5);
assert.ok(envelope(440,445,.1)<1e-12);
assert.equal(envelope(440,440,.5),1);

test('unequal tones preserve the analytic minimum and a muted tone is flat', () => {
  assert.ok(Math.abs(envelope(440, 445, .1, .25) - .6) < 1e-12);
  assert.equal(envelope(440, 700, 1.234, 0), 1);
  assert.throws(() => envelope(440, 445, .1, 1.1), RangeError);
});
