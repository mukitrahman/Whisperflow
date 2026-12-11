/** Referral code shown on Home and in the referral modal. */
export function referralCode(firstName: string): string {
  return `${firstName.toUpperCase()}-K7Q2`
}

/** A new account starts with two weeks; a referral code adds a month. */
export const DEFAULT_TRIAL_DAYS = 14
export const REFERRAL_BONUS_DAYS = 30

const REFERRAL_PATTERN = /^[A-Z0-9-]+-[A-Z0-9]{3,}$/

export function normalizeReferralCode(value: string): string {
  return value.trim().toUpperCase()
}

export function isValidReferralCode(value: string): boolean {
  return REFERRAL_PATTERN.test(normalizeReferralCode(value))
}
