/**
 * Checkout helpers (WF-401, WF-402): plan prices and card-form validation.
 * Payments are simulated; nothing is sent anywhere.
 */
import type { BillingCycle, PlanId } from '@/data/types'

const PRICES: Record<PlanId, Record<BillingCycle, number>> = {
  free: { monthly: 0, annual: 0 },
  pro: { monthly: 12, annual: 99 },
  enterprise: { monthly: 0, annual: 0 } // custom pricing: "Contact Sales"
}

/** Price in USD for one billing period. */
export function planPrice(plan: PlanId, cycle: BillingCycle): number {
  return PRICES[plan][cycle]
}

export interface CardForm {
  name: string
  number: string
  expiry: string
  cvc: string
  address: string
}

export type CardErrors = Partial<Record<keyof CardForm, string>>

/** Luhn checksum, the standard check used for card numbers. */
function luhn(digits: string): boolean {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2 === 1) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return sum % 10 === 0
}

export function validateCard(form: CardForm, now = new Date()): CardErrors {
  const errors: CardErrors = {}
  const digits = form.number.replace(/\D/g, '')

  if (!form.name.trim()) errors.name = 'Enter the name on the card'
  if (digits.length < 13 || digits.length > 19 || !luhn(digits)) errors.number = 'Card number is invalid'

  const m = form.expiry.match(/^(\d{2})\/(\d{2})$/)
  if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) errors.expiry = 'Use MM/YY'
  else {
    // A card is valid through the last day of its expiry month.
    const endOfMonth = new Date(2000 + Number(m[2]), Number(m[1]), 1)
    if (endOfMonth <= now) errors.expiry = 'Card has expired'
  }

  if (!/^\d{3,4}$/.test(form.cvc)) errors.cvc = 'CVC is 3 or 4 digits'
  if (!form.address.trim()) errors.address = 'Enter a billing address'
  return errors
}

/** Group digits in fours as the user types; max 16 digits. */
export function formatCardNumber(input: string): string {
  return input
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** "1228" → "12/28". */
export function formatExpiry(input: string): string {
  const d = input.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}
