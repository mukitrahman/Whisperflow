/** Settings → Account. Profile, email, password, linked Google, sign out and delete. */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { SettingsPage, SettingsRow, SettingsSection } from './SettingsLayout'
import { useApp } from '@/store/AppStore'

export function AccountSettingsScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { user, subscription } = state
  const [deleting, setDeleting] = useState(false)

  const signOut = () => {
    dispatch({ type: 'signOut' })
    navigate('/login')
  }

  return (
    <SettingsPage title="Account" description="Manage your profile, security, and connected accounts.">
      <section className="wf-card flex items-center gap-4 p-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-line bg-surface-chip text-[18px] font-semibold text-primary">
          {user.firstName.charAt(0)}
          {user.lastName.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="card-title text-primary">
            {user.firstName} {user.lastName}
          </div>
          <div className="body text-secondary">{user.email}</div>
        </div>
        <Badge tone={subscription.plan === 'pro' ? 'accent' : 'default'}>{subscription.plan} plan</Badge>
      </section>

      <SettingsSection title="Personal information">
        <SettingsRow
          title="Full name"
          description={`${user.firstName} ${user.lastName}`}
          control={<Button variant="secondary" size="sm">Change</Button>}
        />
        <SettingsRow
          title="Email address"
          description={user.email}
          control={<Button variant="secondary" size="sm">Change</Button>}
        />
        <SettingsRow
          title="Password"
          description={`Last changed ${user.passwordChangedDaysAgo} days ago`}
          control={<Button variant="secondary" size="sm">Change password</Button>}
        />
      </SettingsSection>

      <SettingsSection title="Connected accounts">
        <SettingsRow
          title="Google"
          description={user.googleEmail ?? 'Not linked'}
          control={
            user.googleEmail ? (
              <Button variant="secondary" size="sm" onClick={() => dispatch({ type: 'updateUser', patch: { googleEmail: null } })}>
                Unlink
              </Button>
            ) : (
              <Button variant="secondary" size="sm" onClick={() => dispatch({ type: 'updateUser', patch: { googleEmail: 'farhan.kabir@gmail.com' } })}>
                Link
              </Button>
            )
          }
        />
      </SettingsSection>

      <section className="flex items-center justify-between rounded-lg border border-line bg-surface-chip p-4">
        <div>
          <div className="body-strong text-primary">Sign out</div>
          <div className="label text-secondary">End this session on this device.</div>
        </div>
        <Button variant="secondary" onClick={signOut}>
          <LogOut className="h-4 w-4" /> Sign out
        </Button>
      </section>

      <section className="rounded-xl border border-danger/30 bg-danger/5 p-6">
        <h2 className="card-title text-danger">Delete account</h2>
        <p className="body mt-1 text-secondary">
          Permanently delete your WhisperFlow account and all associated data. This includes all transcripts, snippets,
          settings, and billing information. This action cannot be undone.
        </p>
        <Button variant="danger" className="mt-4" onClick={() => setDeleting(true)}>
          Delete my account
        </Button>
      </section>

      <Modal
        open={deleting}
        onOpenChange={setDeleting}
        title="Delete your account?"
        description="This is a prototype — the button is here to show the flow, but nothing is permanently removed."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleting(false)}>Cancel</Button>
            <Button variant="danger" onClick={signOut}>Yes, delete</Button>
          </>
        }
      >
        <p className="body text-secondary">
          For the real product this would sign you out and start a 30-day deletion window.
        </p>
      </Modal>
    </SettingsPage>
  )
}
