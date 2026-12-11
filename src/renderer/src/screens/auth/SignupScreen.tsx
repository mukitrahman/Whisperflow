/** Sign up (WF-117). Front-end validation only; new accounts jump into onboarding. */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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

  const update = <K extends keyof SignupForm>(key: K, value: SignupForm[K]) => setForm((f) => ({ ...f, [key]: value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = validateSignup(form)
    setErrors(result)
    if (Object.keys(result).length === 0) {
      const referral = normalizeReferralCode(form.referralCode ?? '')
      dispatch({
        type: 'updateUser',
        patch: { firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim() }
      })
      dispatch({ type: 'signIn' })
      if (referral) dispatch({ type: 'extendTrial', days: REFERRAL_BONUS_DAYS })
      navigate('/onboarding')
    }
  }

  return (
    <AuthShell heading="Create your account" subheading="One minute to set up, a lifetime of saved keystrokes.">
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
            placeholder="••••••••"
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
        <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
          Create account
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
