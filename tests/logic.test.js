import test from 'node:test'
import assert from 'node:assert'
import { total, groupBy } from '../src/logic.js'
import { config } from '../src/config.js'

test('totals and grouping', () => {
  assert.strictEqual(total(config.rows), 480)
  assert.strictEqual(groupBy(config.rows, 'a').reduce((s, g) => s + g[1], 0), 480)
})
