/** Settings → Account. Profile, security, sign out and delete. */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Field, Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { SettingsPage, SettingsRow, SettingsSection } from './SettingsLayout'
import { useApp } from '@/store/AppStore'

export function AccountSettingsScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const { user, subscription } = state
  const [deleting, setDeleting] = useState(false)
  const [nameOpen, setNameOpen] = useState(false)
  const [nameForm, setNameForm] = useState({ firstName: user.firstName, lastName: user.lastName })
  const [nameError, setNameError] = useState('')
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [passwordError, setPasswordError] = useState('')

  const signOut = () => {
    dispatch({ type: 'signOut' })
    navigate('/login')
  }

  const openName = () => {
    setNameForm({ firstName: user.firstName, lastName: user.lastName })
    setNameError('')
    setNameOpen(true)
  }

  const saveName = () => {
    const firstName = nameForm.firstName.trim()
    const lastName = nameForm.lastName.trim()
    if (!firstName || !lastName) {
      setNameError('Enter your first and last name')
      return
    }
    dispatch({ type: 'updateUser', patch: { firstName, lastName } })
    setNameOpen(false)
  }

  const openPassword = () => {
    setPasswordForm({ current: '', next: '', confirm: '' })
    setPasswordError('')
    setPasswordOpen(true)
  }

  const savePassword = () => {
    if (passwordForm.current !== user.password) {
      setPasswordError('Current password is incorrect')
      return
    }
    if (passwordForm.next.length < 8) {
      setPasswordError('Use at least 8 characters')
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordError('Passwords do not match')
      return
    }
    dispatch({ type: 'updateUser', patch: { password: passwordForm.next, passwordChangedDaysAgo: 0 } })
    setPasswordOpen(false)
  }

  const passwordAge =
    user.passwordChangedDaysAgo === 0 ? 'Last changed today' : `Last changed ${user.passwordChangedDaysAgo} days ago`

  return (
    <SettingsPage title="Account" description="Manage your profile and security.">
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
          control={
            <Button variant="secondary" size="sm" onClick={openName}>
              Change
            </Button>
          }
        />
        <SettingsRow
          title="Email address"
          description={user.email}
          control={<span className="label text-secondary">Read-only</span>}
        />
        <SettingsRow
          title="Password"
          description={passwordAge}
          control={
            <Button variant="secondary" size="sm" onClick={openPassword}>
              Change password
            </Button>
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
            <Button variant="secondary" onClick={() => setDeleting(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={signOut}>
              Yes, delete
            </Button>
          </>
        }
      >
        <p className="body text-secondary">
          For the real product this would sign you out and start a 30-day deletion window.
        </p>
      </Modal>

      <Modal
        open={nameOpen}
        onOpenChange={setNameOpen}
        title="Change your name"
        description="Update the name shown across WhisperFlow."
        footer={
          <>
            <Button variant="secondary" onClick={() => setNameOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={saveName}>
              Save
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" htmlFor="account-first">
            <Input
              id="account-first"
              value={nameForm.firstName}
              onChange={(e) => setNameForm((f) => ({ ...f, firstName: e.target.value }))}
            />
          </Field>
          <Field label="Last name" htmlFor="account-last">
            <Input
              id="account-last"
              value={nameForm.lastName}
              onChange={(e) => setNameForm((f) => ({ ...f, lastName: e.target.value }))}
            />
          </Field>
        </div>
        {nameError ? <p className="label mt-3 text-danger">{nameError}</p> : null}
      </Modal>

      <Modal
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
        title="Change password"
        description="Use at least 8 characters."
        footer={
          <>
            <Button variant="secondary" onClick={() => setPasswordOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={savePassword}>
              Update password
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label="Current password" htmlFor="account-current">
            <Input
              id="account-current"
              type="password"
              value={passwordForm.current}
              onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))}
              autoComplete="current-password"
            />
          </Field>
          <Field label="New password" htmlFor="account-next" hint="At least 8 characters">
            <Input
              id="account-next"
              type="password"
              value={passwordForm.next}
              onChange={(e) => setPasswordForm((f) => ({ ...f, next: e.target.value }))}
              autoComplete="new-password"
            />
          </Field>
          <Field label="Confirm new password" htmlFor="account-confirm">
            <Input
              id="account-confirm"
              type="password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))}
              autoComplete="new-password"
            />
          </Field>
        </div>
        {passwordError ? <p className="label mt-3 text-danger">{passwordError}</p> : null}
      </Modal>
    </SettingsPage>
  )
}
