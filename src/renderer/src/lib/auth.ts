/**
 * Front-end validation for the auth screens (WF-117). There is no real auth:
 * the in-memory account signs in, and signup replaces it with the new account.
 */
import { isValidReferralCode } from './referral'

/** The one account the prototype accepts for email/password sign-in. */
export const DEMO_CREDENTIALS = {
  email: 'farhan.kabir@company.com',
  password: 'WhisperFlow@2026'
} as const

export function isDemoCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password
}

export interface LoginForm {
  email: string
  password: string
}

export interface SignupForm extends LoginForm {
  firstName: string
  lastName: string
  /** Optional friend's referral code; adds a month to the free trial. */
  referralCode?: string
}

type Errors<T> = Partial<Record<keyof T, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: string): boolean {
  return EMAIL.test(value.trim())
}

export function validateLogin(form: LoginForm): Errors<LoginForm> {
  const errors: Errors<LoginForm> = {}
  if (!isValidEmail(form.email)) errors.email = 'Enter a valid email address'
  if (!form.password) errors.password = 'Enter your password'
  return errors
}

export function validateSignup(form: SignupForm): Errors<SignupForm> {
  const errors: Errors<SignupForm> = {}
  if (!form.firstName.trim()) errors.firstName = 'Required'
  if (!form.lastName.trim()) errors.lastName = 'Required'
  if (!isValidEmail(form.email)) errors.email = 'Enter a valid email address'
  if (form.password.length < 8) errors.password = 'Use at least 8 characters'
  if (form.referralCode?.trim() && !isValidReferralCode(form.referralCode)) {
    errors.referralCode = 'Enter a valid referral code, or leave it blank'
  }
  return errors
}
