const assert = require('assert');
const LRUCache = require('./index.js');
const c = new LRUCache(2);
c.set('a',1); c.set('b',2); c.set('c',3); // evicts 'a'
assert.strictEqual(c.get('a'), 1, "expected 'a' present"); // BUG: 'a' was evicted
assert.strictEqual(c.get('b'), 2);
console.log('ok');
