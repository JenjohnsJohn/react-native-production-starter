const assert = require('node:assert/strict');
const model = require('./model');
assert.deepEqual(model(['a'],' a '),['a']);
assert.deepEqual(model([],'b'),['b']);
assert.deepEqual(model([],' '),[]);
