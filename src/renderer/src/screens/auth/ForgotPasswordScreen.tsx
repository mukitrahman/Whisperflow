/** Forgot password: email → 6-character code → new password → back to sign in. */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { OtpInput } from '@/components/auth/OtpInput'
import { AuthShell } from '@/components/layout/AuthShell'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { isValidEmail } from '@/lib/auth'
import { useApp } from '@/store/AppStore'

type Step = 'email' | 'verify' | 'reset' | 'done'

interface PasswordErrors {
  next?: string
  confirm?: string
}

export function ForgotPasswordScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [passwords, setPasswords] = useState({ next: '', confirm: '' })
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({})

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setEmailError('Enter a valid email address')
      return
    }
    if (email.trim().toLowerCase() !== state.user.email.trim().toLowerCase()) {
      setEmailError('No account found for that email')
      return
    }
    setEmailError('')
    setOtp('')
    setOtpError('')
    setStep('verify')
  }

  const verify = (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length !== 6) {
      setOtpError('Enter the 6-character code')
      return
    }
    setOtpError('')
    setPasswordErrors({})
    setStep('reset')
  }

  const reset = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: PasswordErrors = {}
    if (passwords.next.length < 8) nextErrors.next = 'Use at least 8 characters'
    if (passwords.next !== passwords.confirm) nextErrors.confirm = 'Passwords do not match'
    setPasswordErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    dispatch({ type: 'updateUser', patch: { password: passwords.next, passwordChangedDaysAgo: 0 } })
    setStep('done')
  }

  if (step === 'verify') {
    return (
      <AuthShell heading="Check your email" subheading={`We sent a 6-character code to ${email.trim()}.`}>
        <form onSubmit={verify} className="flex flex-col gap-4" noValidate>
          <OtpInput
            value={otp}
            onChange={(value) => {
              setOtp(value)
              setOtpError('')
            }}
            error={otpError}
            hint="Prototype — any 6 characters are accepted"
            autoFocus
          />
          <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
            Verify code
          </Button>
        </form>

        <div className="label mt-5 flex items-center justify-between text-secondary">
          <button
            type="button"
            onClick={() => {
              setStep('email')
              setOtp('')
              setOtpError('')
            }}
            className="text-accent hover:underline"
          >
            Use a different email
          </button>
          <Link to="/login" className="text-accent hover:underline">
            Back to sign in
          </Link>
        </div>
      </AuthShell>
    )
  }

  if (step === 'reset') {
    return (
      <AuthShell heading="Choose a new password" subheading="Use at least 8 characters.">
        <form onSubmit={reset} className="flex flex-col gap-4" noValidate>
          <Field label="New password" htmlFor="new-password" hint="At least 8 characters" error={passwordErrors.next}>
            <Input
              id="new-password"
              type="password"
              value={passwords.next}
              onChange={(e) => {
                setPasswords((p) => ({ ...p, next: e.target.value }))
                setPasswordErrors({})
              }}
              placeholder="Enter your new password"
              autoComplete="new-password"
              invalid={!!passwordErrors.next}
            />
          </Field>

          <Field label="Confirm new password" htmlFor="confirm-password" error={passwordErrors.confirm}>
            <Input
              id="confirm-password"
              type="password"
              value={passwords.confirm}
              onChange={(e) => {
                setPasswords((p) => ({ ...p, confirm: e.target.value }))
                setPasswordErrors({})
              }}
              placeholder="Re-enter your new password"
              autoComplete="new-password"
              invalid={!!passwordErrors.confirm}
            />
          </Field>

          <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
            Update password
          </Button>
        </form>
      </AuthShell>
    )
  }

  if (step === 'done') {
    return (
      <AuthShell heading="Password updated" subheading="Sign in with your new password.">
        <Button variant="primary" size="lg" className="w-full" onClick={() => navigate('/login')}>
          Back to sign in
        </Button>
      </AuthShell>
    )
  }

  return (
    <AuthShell heading="Reset your password" subheading="Enter the email on your account.">
      <form onSubmit={sendCode} className="flex flex-col gap-4" noValidate>
        <Field label="Email" htmlFor="reset-email" error={emailError}>
          <Input
            id="reset-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setEmailError('')
            }}
            placeholder="johndoe@gmail.com"
            autoComplete="email"
            autoFocus
            invalid={!!emailError}
          />
        </Field>

        <Button type="submit" variant="primary" size="lg" className="mt-1 w-full">
          Send code
        </Button>
      </form>

      <p className="body mt-5 text-center text-secondary">
        <Link to="/login" className="text-accent hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  )
}
