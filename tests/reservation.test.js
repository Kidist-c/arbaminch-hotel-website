import assert from 'node:assert/strict'
import test from 'node:test'
import { countNights, validateReservation } from '../src/utils/reservation.js'

const today = '2027-01-10'
const valid = {
  name: 'Test Guest', email: 'guest@example.com', phone: '+251 900 000 000',
  room: 'deluxe-garden-room', checkIn: today, checkOut: '2027-01-12', guests: '2', requests: '',
}
const check = (changes) => validateReservation({ ...valid, ...changes }, today)

test('valid request has no errors', () => assert.deepEqual(check(), {}))

test('invalid values are rejected', () => {
  const cases = [
    ['name', ' '], ['email', 'a@b'], ['phone', '12345'], ['phone', 'call 0900000000'], ['room', ''],
    ['checkIn', '2027-01-09'], ['checkIn', '2027-02-30'], ['checkOut', today], ['checkOut', '2027-01-08'],
    ['guests', '0'], ['guests', '1.5'], ['guests', ''], ['guests', '3'],
  ]
  for (const [key, value] of cases) assert.ok(check({ [key]: value })[key], `${key}=${value}`)
})

test('family suite takes four guests', () => assert.deepEqual(check({ room: 'family-suite', guests: '4' }), {}))
test('counts nights across a month end', () => assert.equal(countNights('2027-01-31', '2027-02-02'), 2))
