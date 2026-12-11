/** Home → the signed-in user's referral code, using the existing referral feature. */
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { referralCode } from '@/lib/referral'
import { useApp } from '@/store/AppStore'

export function ReferralCodeCard() {
  const { state } = useApp()
  const [copied, setCopied] = useState(false)
  const code = referralCode(state.user.firstName)

  const copy = async () => {
    await navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <Card className="flex flex-col">
      <h2 className="card-title text-primary">Your referral code</h2>
      <p className="body mt-2 text-secondary">Share this code with a friend who wants to try WhisperFlow.</p>
      <div className="mt-5 flex items-center justify-between gap-3 rounded-md border border-line bg-surface-chip px-4 py-3">
        <span className="body-strong text-primary">{code}</span>
        <Button variant="ghost" size="sm" onClick={copy}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
    </Card>
  )
}
