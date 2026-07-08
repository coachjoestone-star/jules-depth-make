const assert = require('assert');
const LRUCache = require('./index.js');
const c = new LRUCache(2);
c.set('a',1);
c.set('b',2);
c.get('a'); // touch 'a' to make it MRU
c.set('c',3); // evicts 'b'
assert.strictEqual(c.get('a'), 1, "expected 'a' present");
assert.strictEqual(c.get('b'), undefined, "expected 'b' evicted");
assert.strictEqual(c.get('c'), 3, "expected 'c' present");
console.log('ok');
