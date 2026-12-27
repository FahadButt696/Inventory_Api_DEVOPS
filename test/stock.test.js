const test = require('node:test');
const assert = require('node:assert');
const { remainingStock } = require('../stock');

test('valid: 10 in stock, 4 sold leaves 6', () => {
  assert.strictEqual(remainingStock(10, 4), 6);
});

test('invalid: sold more than quantity is rejected', () => {
  assert.throws(() => remainingStock(5, 8), /cannot exceed/);
});
