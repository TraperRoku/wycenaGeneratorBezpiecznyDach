import assert from 'node:assert/strict'
import test from 'node:test'
import { parseLaborMaterialBreakdown } from './csvImport.js'

test('parses Polish labor and material amounts from estimate notes', () => {
  assert.deepEqual(
    parseLaborMaterialBreakdown('R: 1 650,00 zł/m³. M: 2 450,00 zł/m³.'),
    { laborPrice: 1650, materialPrice: 2450 },
  )
})

test('does not invent a missing labor or material amount', () => {
  assert.equal(parseLaborMaterialBreakdown('R: 1 650,00 zł/m³. M: do ustalenia.'), null)
})
