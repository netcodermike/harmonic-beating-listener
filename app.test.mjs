import assert from 'node:assert/strict';
import { beatRate, envelope } from './app.mjs';
assert.equal(beatRate(440,445),5);
assert.equal(beatRate(445,440),5);
assert.ok(envelope(440,445,.1)<1e-12);
assert.equal(envelope(440,440,.5),1);
