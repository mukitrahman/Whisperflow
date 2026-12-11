/** WF-122, WF-402, WF-403: usage meter, plan picker and invoice list. */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Download, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { planLimit, usageSummary } from '@/lib/usage'
import { planPrice } from '@/lib/checkout'
import { useApp } from '@/store/AppStore'
import type { BillingCycle, PlanId } from '@/data/types'

interface PlanCard {
  id: PlanId
  name: string
  tagline: string
  features: string[]
}

const PLANS: PlanCard[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'For individuals getting started',
    features: ['60 minutes per month', '3 snippet slots', 'Basic export (TXT)', '7-day history']
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For power users and professionals',
    features: [
      '500 minutes per month',
      'Unlimited snippets',
      'All export formats',
      'AI Rephrase',
      'Unlimited history',
      'Priority support'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For teams and organizations',
    features: [
      'Unlimited minutes',
      'Team management',
      'SSO & SAML',
      'Custom integrations',
      'Dedicated support',
      'On-prem deployment'
    ]
  }
]

export function BillingScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const [cycle, setCycle] = useState<BillingCycle>(state.subscription.cycle)
  const summary = usageSummary(state.usage.usedMinutes, planLimit(state.subscription.plan))

  const choose = (plan: PlanId) => {
    if (plan === state.subscription.plan) return
    if (plan === 'pro') {
      navigate('/billing/checkout', { state: { cycle } })
    } else if (plan === 'free') {
      dispatch({
        type: 'setPlan',
        subscription: { plan: 'free', cycle: 'monthly', trialDays: state.subscription.trialDays }
      })
    }
    // Enterprise opens "Contact sales" in a real product.
  }

  return (
    <div className="flex flex-col">
      <header>
        <h1 className="title text-primary">Billing and usage</h1>
        <p className="body mt-1 text-secondary">Track your usage and manage your WhisperFlow plan.</p>
      </header>

      <section className="wf-card mt-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="card-title text-primary">Monthly usage</h2>
          <Badge tone="accent">
            <Sparkles className="h-3 w-3" />{' '}
            {state.subscription.plan === 'pro' ? 'Pro plan' : `${state.subscription.trialDays}-day trial`}
          </Badge>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-6">
          <Stat value={summary.used} unit="min" label="Used this month" />
          <Stat value={summary.limit ?? '∞'} unit="min" label="Monthly limit" />
          <Stat
            value={summary.remaining ?? '∞'}
            unit="min"
            label="Remaining"
            tone={summary.level === 'warning' ? 'warning' : summary.level === 'exceeded' ? 'danger' : 'default'}
          />
        </div>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-surface-chip">
          <div
            className={`h-full rounded-full ${
              summary.level === 'exceeded' ? 'bg-danger' : summary.level === 'warning' ? 'bg-warning' : 'bg-accent'
            }`}
            style={{ width: `${summary.percent}%` }}
          />
        </div>
        <p className="label mt-2 text-secondary">
          Resets{' '}
          {new Date(state.usage.cycleEnd).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </p>
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between">
          <h2 className="title text-primary">Choose a plan</h2>
          <div className="flex items-center gap-1 rounded-lg border border-line bg-surface p-1">
            {(['monthly', 'annual'] as BillingCycle[]).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                className={`no-drag rounded-md px-3 py-1.5 body-strong transition ${
                  cycle === c ? 'bg-accent text-on-accent' : 'text-secondary'
                }`}
              >
                {c === 'monthly' ? 'Monthly' : 'Annual (-31%)'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <PlanCardView
              key={plan.id}
              plan={plan}
              cycle={cycle}
              current={state.subscription.plan === plan.id}
              onChoose={() => choose(plan.id)}
            />
          ))}
        </div>
      </section>

      <section className="wf-card mt-8">
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="card-title text-primary">Invoice history</h2>
          <span className="label text-secondary">{state.invoices.length} invoices</span>
        </header>
        <table className="w-full body">
          <thead>
            <tr className="label text-left text-secondary">
              <th className="px-6 py-2 font-medium">Date</th>
              <th className="px-6 py-2 font-medium">Description</th>
              <th className="px-6 py-2 font-medium">Amount</th>
              <th className="px-6 py-2 font-medium">Status</th>
              <th className="px-6 py-2" />
            </tr>
          </thead>
          <tbody>
            {state.invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t border-line">
                <td className="px-6 py-3 text-secondary">{invoice.date}</td>
                <td className="px-6 py-3 text-primary">{invoice.description}</td>
                <td className="px-6 py-3 text-secondary">${invoice.amount.toFixed(2)}</td>
                <td className="px-6 py-3">
                  <Badge tone={invoice.status === 'Paid' ? 'success' : 'warning'}>{invoice.status}</Badge>
                </td>
                <td className="px-6 py-3 text-right">
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

function Stat({
  value,
  unit,
  label,
  tone = 'default'
}: {
  value: React.ReactNode
  unit: string
  label: string
  tone?: 'default' | 'warning' | 'danger'
}) {
  const color = tone === 'danger' ? 'text-danger' : tone === 'warning' ? 'text-warning' : 'text-primary'
  return (
    <div>
      <div className="flex items-baseline gap-1">
        <span className={`greeting ${color}`}>{value}</span>
        <span className="label text-secondary">{unit}</span>
      </div>
      <div className="label mt-1 text-secondary">{label}</div>
    </div>
  )
}

function PlanCardView({
  plan,
  cycle,
  current,
  onChoose
}: {
  plan: PlanCard
  cycle: BillingCycle
  current: boolean
  onChoose: () => void
}) {
  const price = planPrice(plan.id, cycle)
  const highlight = plan.id === 'pro'
  return (
    <article
      className={`wf-card wf-card--pad relative flex flex-col ${highlight ? 'border-accent bg-accent-subtle' : ''}`}
    >
      {highlight ? (
        <span className="absolute -top-2.5 left-5">
          <Badge tone="accent">Most popular</Badge>
        </span>
      ) : null}
      <h3 className="card-title text-primary">{plan.name}</h3>
      <p className="body mt-1 text-secondary">{plan.tagline}</p>
      <div className="mt-4 flex items-baseline gap-1">
        {plan.id === 'enterprise' ? (
          <span className="title text-primary">Custom</span>
        ) : (
          <>
            <span className="title text-primary">${price}</span>
            <span className="label text-secondary">/{cycle === 'monthly' ? 'mo' : 'yr'}</span>
          </>
        )}
      </div>
      <ul className="body mt-4 flex-1 space-y-2 text-secondary">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        variant={current ? 'secondary' : highlight ? 'primary' : 'secondary'}
        className="mt-5 w-full"
        onClick={onChoose}
        disabled={current}
      >
        {current
          ? 'Current plan'
          : plan.id === 'enterprise'
            ? 'Contact sales'
            : plan.id === 'free'
              ? 'Downgrade'
              : 'Upgrade to Pro'}
      </Button>
    </article>
  )
}
