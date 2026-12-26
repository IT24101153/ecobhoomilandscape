import assert from 'node:assert/strict'
import test from 'node:test'
import { invalidFields, whatsappLink } from './booking.js'
import { PRICES, SERVICES } from './business.js'
import { content } from './content.js'
import { quoteTotals, rs } from './quote.js'

test('quotation totals add items, labour and transport', () => {
  const items = [
    { quantity: 500, price: 120 },
    { quantity: 250, price: 450 },
    { quantity: 10, price: 2500 },
  ]
  const totals = quoteTotals(items, [{ count: 3, costPerDay: 3500, days: 4 }], '8500')
  assert.deepEqual(totals, { subtotal: 197500, labour: 42000, transport: 8500, grand: 248000 })
  assert.equal(rs(totals.grand), 'Rs. 248,000.00')
  assert.equal(quoteTotals([], [], '-50').grand, 0)
  assert.equal(quoteTotals([], [], '').grand, 0)
})

const booking = {
  name: 'Test & Co',
  phone: '072 123 4567',
  location: 'Mawanella',
  service: 'Interlocks',
  date: '2026-12-28',
  time: 'Morning',
  message: '',
}

test('booking validation', () => {
  const today = '2026-12-25'
  assert.deepEqual(invalidFields(booking, today), [])
  assert.deepEqual(invalidFields({ ...booking, phone: '+94721234567' }, today), [])
  assert.deepEqual(invalidFields({ ...booking, phone: '072 64' }, today), ['phone'])
  assert.deepEqual(invalidFields({ ...booking, date: '2026-12-24' }, today), ['date'])
  assert.deepEqual(invalidFields({ ...booking, name: ' ', service: undefined }, today), ['name', 'service'])
})

test('both languages have the same texts', () => {
  const shape = (value) =>
    typeof value === 'string'
      ? value.length > 0
      : Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]))
  assert.deepEqual(shape(content.si), shape(content.en))
})

test('every service has a valid price or null', () => {
  assert.deepEqual(Object.keys(PRICES), SERVICES)
  for (const price of Object.values(PRICES)) assert.ok(price === null || (price.from > 0 && content.en.priceFrom[price.unit]))
})

test('WhatsApp link keeps special characters', () => {
  assert.match(new URL(whatsappLink(booking)).searchParams.get('text'), /Name: Test & Co\n/)
})
