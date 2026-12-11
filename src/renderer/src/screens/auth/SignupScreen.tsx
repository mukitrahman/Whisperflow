/** Sign up (WF-117). Validate details, verify the email code, then run onboarding. */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { OtpInput } from '@/components/auth/OtpInput'
import { AuthShell } from '@/components/layout/AuthShell'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { normalizeReferralCode, REFERRAL_BONUS_DAYS } from '@/lib/referral'
import { useApp } from '@/store/AppStore'
import { validateSignup, type SignupForm } from '@/lib/auth'

export function SignupScreen() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  const [form, setForm] = useState<SignupForm>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    referralCode: ''
  })
  const [errors, setErrors] = useState<Partial<Record<keyof SignupForm, string>>>({})
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'details' | 'verify'>('details')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [verifying, setVerifying] = useState(false)

  const update = <K extends keyof SignupForm>(key: K, value: SignupForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const signUpWithGoogle = () => {
    if (loading) return
    setLoading(true)
    window.setTimeout(() => {
      dispatch({ type: 'signIn' })
      navigate('/onboarding')
    }, 600)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    const result = validateSignup(form)
    setErrors(result)
    if (Object.keys(result).length === 0) {
      setOtp('')
      setOtpError('')
      setStep('verify')
    }
  }

  const verify = (e: React.FormEvent) => {
    e.preventDefault()
    if (verifying) return
    if (otp.length !== 6) {
      setOtpError('Enter the 6-character code')
      return
    }
    setOtpError('')
    setVerifying(true)
    const referral = normalizeReferralCode(form.referralCode ?? '')
    window.setTimeout(() => {
      dispatch({
        type: 'updateUser',
        patch: {
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          password: form.password
        }
      })
      dispatch({ type: 'signIn' })
      if (referral) dispatch({ type: 'extendTrial', days: REFERRAL_BONUS_DAYS })
      navigate('/onboarding')
    }, 600)
  }

  if (step === 'verify') {
    return (
      <AuthShell heading="Verify your email" subheading={`We sent a 6-character code to ${form.email.trim()}.`}>
        <form onSubmit={verify} className="flex flex-col gap-4" noValidate>
          <OtpInput
            value={otp}
            onChange={(value) => {
              setOtp(value)
              setOtpError('')
            }}
            error={otpError}
            hint="Prototype — any 6 characters are accepted"
            disabled={verifying}
            autoFocus
          />
          <Button type="submit" variant="primary" size="lg" className="mt-1 w-full" disabled={verifying}>
            {verifying ? 'Verifying…' : 'Verify email'}
          </Button>
        </form>

        <div className="label mt-5 flex items-center justify-between text-secondary">
          <button
            type="button"
            onClick={() => {
              setStep('details')
              setOtp('')
              setOtpError('')
            }}
            className="text-accent hover:underline"
          >
            Edit details
          </button>
          <Link to="/login" className="text-accent hover:underline">
            Back to sign in
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell heading="Create your account" subheading="Start dictating in minutes.">
      <Button
        variant="secondary"
        size="lg"
        className="w-full"
        onClick={signUpWithGoogle}
        type="button"
        disabled={loading}
      >
        <GoogleG /> Continue with Google
      </Button>

      <div className="my-5 flex items-center gap-3 label text-secondary">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" htmlFor="first" error={errors.firstName}>
            <Input
              id="first"
              value={form.firstName}
              onChange={(e) => update('firstName', e.target.value)}
              placeholder="Farhan"
              invalid={!!errors.firstName}
            />
          </Field>
          <Field label="Last name" htmlFor="last" error={errors.lastName}>
            <Input
              id="last"
              value={form.lastName}
              onChange={(e) => update('lastName', e.target.value)}
              placeholder="Kabir"
              invalid={!!errors.lastName}
            />
          </Field>
        </div>

        <Field label="Work email" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="johndoe@gmail.com"
            invalid={!!errors.email}
          />
        </Field>

        <Field label="Password" htmlFor="password" hint="At least 8 characters" error={errors.password}>
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            placeholder="Enter your password"
            invalid={!!errors.password}
          />
        </Field>

        <Field
          label="Referral code"
          htmlFor="referral"
          hint="Optional — adds 30 days to your 14-day free trial"
          error={errors.referralCode}
        >
          <Input
            id="referral"
            value={form.referralCode ?? ''}
            onChange={(e) => update('referralCode', e.target.value)}
            placeholder="JOHNDOE-XYZ"
            invalid={!!errors.referralCode}
          />
        </Field>

        <Button type="submit" variant="primary" size="lg" className="mt-1 w-full" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="label mt-5 text-center text-secondary">
        By continuing, you agree to WhisperFlow's Terms and Privacy Notice.
      </p>
      <p className="body mt-3 text-center text-secondary">
        Already have an account?{' '}
        <Link to="/login" className="text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4">
      <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.3h6.2c-.3 1.4-1.1 2.6-2.4 3.4v2.8h3.9c2.2-2.1 3.3-5.1 3.3-8.2z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-2.8c-1.1.7-2.5 1.1-4 1.1-3.1 0-5.6-2.1-6.6-4.9H1.4v3C3.4 21.3 7.4 24 12 24z" />
      <path fill="#FBBC05" d="M5.4 14.5c-.2-.7-.4-1.4-.4-2.5s.1-1.8.4-2.5v-3H1.4C.5 8.2 0 10 0 12s.5 3.8 1.4 5.5l4-3z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3C6.4 6.9 8.9 4.8 12 4.8z" />
    </svg>
  )
}
