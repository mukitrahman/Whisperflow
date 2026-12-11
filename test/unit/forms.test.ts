import { describe, expect, it } from 'vitest'
import { validateLogin, validateSignup } from '@/lib/auth'
import { formatCardNumber, formatExpiry, planPrice, validateCard } from '@/lib/checkout'
import { comboFromEvent } from '@/lib/shortcuts'

describe('auth validation (WF-117)', () => {
  it('requires a valid email and a password', () => {
    expect(validateLogin({ email: 'nope', password: '' })).toEqual({
      email: 'Enter a valid email address',
      password: 'Enter your password'
    })
    expect(validateLogin({ email: 'farhan@company.com', password: 'x' })).toEqual({})
  })

  it('signup needs names and an 8+ character password', () => {
    const errors = validateSignup({ firstName: '', lastName: 'Kabir', email: 'a@b.co', password: 'short' })
    expect(errors).toEqual({
      firstName: 'Required',
      password: 'Use at least 8 characters'
    })
  })
})

describe('checkout', () => {
  const now = new Date(2026, 11, 11)
  const good = { name: 'Farhan Kabir', number: '4242 4242 4242 4242', expiry: '12/28', cvc: '123', address: '1 Main St' }

  it('accepts a valid test card', () => {
    expect(validateCard(good, now)).toEqual({})
  })

  it('rejects a bad card number (Luhn), past expiry and short CVC', () => {
    expect(validateCard({ ...good, number: '4242 4242 4242 4241', expiry: '11/26', cvc: '1' }, now)).toEqual({
      number: 'Card number is invalid',
      expiry: 'Card has expired',
      cvc: 'CVC is 3 or 4 digits'
    })
  })

  it('formats input as the user types', () => {
    expect(formatCardNumber('42424242424242429999')).toBe('4242 4242 4242 4242')
    expect(formatExpiry('1228')).toBe('12/28')
  })

  it('prices Pro at $12/month or $99/year', () => {
    expect(planPrice('pro', 'monthly')).toBe(12)
    expect(planPrice('pro', 'annual')).toBe(99)
    expect(planPrice('free', 'annual')).toBe(0)
  })
})

describe('comboFromEvent (WF-113)', () => {
  it('builds key caps from a keyboard event', () => {
    expect(comboFromEvent({ key: 'w', metaKey: true, shiftKey: true, altKey: false, ctrlKey: false })).toEqual([
      '⌘',
      '⇧',
      'W'
    ])
    expect(comboFromEvent({ key: ' ', metaKey: false, shiftKey: false, altKey: false, ctrlKey: false })).toEqual([
      'Space'
    ])
  })

  it('ignores modifier-only presses and plain letters without a modifier', () => {
    expect(comboFromEvent({ key: 'Shift', metaKey: false, shiftKey: true, altKey: false, ctrlKey: false })).toBeNull()
    expect(comboFromEvent({ key: 'a', metaKey: false, shiftKey: false, altKey: false, ctrlKey: false })).toBeNull()
  })
})
