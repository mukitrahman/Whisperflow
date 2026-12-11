/** WF-401: checkout flow. Fake card form, Luhn validation, "subscribes" in-memory. */
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Lock, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { formatCardNumber, formatExpiry, planPrice, validateCard, type CardErrors, type CardForm } from '@/lib/checkout'
import { useApp } from '@/store/AppStore'
import type { BillingCycle } from '@/data/types'

const FEATURES = [
  'Unlimited dictation minutes',
  'AI Rephrase with all tones',
  'Unlimited snippets',
  'Priority support',
  'Cloud sync & backup'
]

export function CheckoutScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { state, dispatch } = useApp()
  const cycle = ((location.state as { cycle?: BillingCycle } | null)?.cycle ?? 'monthly') as BillingCycle
  const price = planPrice('pro', cycle)

  const [form, setForm] = useState<CardForm>({
    name: `${state.user.firstName} ${state.user.lastName}`,
    number: '',
    expiry: '',
    cvc: '',
    address: ''
  })
  const [errors, setErrors] = useState<CardErrors>({})
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle')

  const set = <K extends keyof CardForm>(k: K, v: CardForm[K]) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = validateCard(form)
    setErrors(result)
    if (Object.keys(result).length) return
    setStatus('processing')
    // Simulated 700ms network round-trip.
    setTimeout(() => {
      dispatch({
        type: 'setPlan',
        subscription: { plan: 'pro', cycle, trialDays: state.subscription.trialDays }
      })
      setStatus('done')
      setTimeout(() => navigate('/billing'), 1000)
    }, 700)
  }

  return (
    <div className="flex flex-col">
      <button onClick={() => navigate('/billing')} className="no-drag flex w-fit items-center gap-1.5 body text-secondary transition hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to plans
      </button>

      <div className="mt-6 grid grid-cols-[1fr_380px] gap-8">
        <section className="wf-card p-6">
          <h2 className="title text-primary">Payment details</h2>
          <p className="body mt-1 text-secondary">This is a prototype — no card is charged.</p>

          <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
            <Field label="Cardholder name" error={errors.name}>
              <Input value={form.name} onChange={(e) => set('name', e.target.value)} invalid={!!errors.name} />
            </Field>
            <Field label="Card number" error={errors.number}>
              <div className="relative">
                <Input
                  value={form.number}
                  onChange={(e) => set('number', formatCardNumber(e.target.value))}
                  placeholder="4242 4242 4242 4242"
                  invalid={!!errors.number}
                  inputMode="numeric"
                />
                <span className="label pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-secondary">
                  Visa
                </span>
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Expiry" error={errors.expiry}>
                <Input
                  value={form.expiry}
                  onChange={(e) => set('expiry', formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  invalid={!!errors.expiry}
                  inputMode="numeric"
                />
              </Field>
              <Field label="CVC" error={errors.cvc}>
                <Input
                  value={form.cvc}
                  onChange={(e) => set('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="123"
                  invalid={!!errors.cvc}
                  inputMode="numeric"
                />
              </Field>
            </div>
            <Field label="Billing address" error={errors.address}>
              <Input
                value={form.address}
                onChange={(e) => set('address', e.target.value)}
                placeholder="Street, city, country"
                invalid={!!errors.address}
              />
            </Field>

            <Button type="submit" variant="primary" size="lg" className="mt-2 w-full" disabled={status !== 'idle'}>
              {status === 'processing' ? (
                'Processing…'
              ) : status === 'done' ? (
                <>
                  <Check className="h-4 w-4" /> Subscribed
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Subscribe — ${price.toFixed(2)}/{cycle === 'monthly' ? 'mo' : 'yr'}
                </>
              )}
            </Button>

            <div className="label flex items-center justify-center gap-4 pt-2 text-secondary">
              <span className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                Secured by Stripe
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                30-day money-back guarantee
              </span>
            </div>
          </form>
        </section>

        <aside>
          <div className="wf-card p-6">
            <div className="label text-secondary">Order summary</div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="title text-primary">Pro plan</span>
              <span className="label text-secondary">${price}/{cycle === 'monthly' ? 'mo' : 'yr'}</span>
            </div>
            <ul className="body mt-5 space-y-2 text-secondary">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="body mt-6 space-y-2 border-t border-line pt-5">
              <div className="flex items-center justify-between">
                <span className="text-secondary">Pro plan ({cycle})</span>
                <span className="text-primary">${price.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary">Tax</span>
                <span className="text-primary">$0.00</span>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-2 body-strong text-primary">
                <span>Total</span>
                <span>
                  ${price.toFixed(2)}/{cycle === 'monthly' ? 'mo' : 'yr'}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
