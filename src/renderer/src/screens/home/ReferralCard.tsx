/** Home → Refer a friend card + modal with the referral code. */
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { referralCode } from '@/lib/referral'
import { useApp } from '@/store/AppStore'

export function ReferralCard() {
  const { state } = useApp()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const code = referralCode(state.user.firstName)

  const copy = async () => {
    await navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <>
      <Card className="flex flex-col">
        <h2 className="card-title text-primary">Refer a friend</h2>
        <p className="body mt-2 text-secondary">
          Share WhisperFlow and earn free Pro time when a friend upgrades.
        </p>
        <div className="mt-5 flex-1" />
        <div>
          <Button variant="secondary" onClick={() => setOpen(true)}>
            Invite friends
          </Button>
        </div>
      </Card>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Refer a friend"
        description="Share your code with a friend who wants to try WhisperFlow."
        footer={
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-md border border-line bg-surface-chip p-4">
            <div>
              <div className="label text-secondary">Your referral code</div>
              <div className="card-title mt-1 text-primary">{code}</div>
            </div>
            <Button size="sm" onClick={copy}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <p className="body text-secondary">
            You'll get <span className="body-strong text-primary">one month of Pro free</span> every time one
            of your friends purchases a Pro plan.
          </p>
        </div>
      </Modal>
    </>
  )
}
