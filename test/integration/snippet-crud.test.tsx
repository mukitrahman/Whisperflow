/**
 * Integration test: create and delete a snippet from the Snippets screen.
 * Exercises AppStore state changes through the UI.
 */
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SnippetsScreen } from '@/screens/snippets/SnippetsScreen'
import { AppProvider } from '@/store/AppStore'

function renderScreen() {
  return render(
    <MemoryRouter>
      <AppProvider preloaded={{ authenticated: true, onboarded: true }}>
        <SnippetsScreen />
      </AppProvider>
    </MemoryRouter>
  )
}

describe('Snippets CRUD', () => {
  it('creates a new snippet and shows it in the list', async () => {
    const user = userEvent.setup()
    renderScreen()

    await user.click(screen.getByRole('button', { name: /New Snippet/i }))

    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByPlaceholderText('Email Sign-off'), 'Follow-up')
    await user.type(within(dialog).getByPlaceholderText('signoff'), 'followup')
    await user.type(within(dialog).getByPlaceholderText(/Best regards/i), 'Just following up on my last note.')

    await user.click(within(dialog).getByRole('button', { name: /Create snippet/i }))

    expect(await screen.findByRole('heading', { name: 'Follow-up' })).toBeInTheDocument()
    expect(screen.getByText('/followup')).toBeInTheDocument()
  })

  it('blocks saving when the trigger duplicates an existing one', async () => {
    const user = userEvent.setup()
    renderScreen()

    await user.click(screen.getByRole('button', { name: /New Snippet/i }))

    const dialog = screen.getByRole('dialog')
    await user.type(within(dialog).getByPlaceholderText('Email Sign-off'), 'Another sign-off')
    await user.type(within(dialog).getByPlaceholderText('signoff'), 'signoff') // dummy data already has /signoff
    await user.type(within(dialog).getByPlaceholderText(/Best regards/i), 'Content')

    await user.click(within(dialog).getByRole('button', { name: /Create snippet/i }))
    expect(await within(dialog).findByText(/already in use/i)).toBeInTheDocument()
  })

  it('deletes a snippet from the edit modal', async () => {
    const user = userEvent.setup()
    renderScreen()

    // Open the existing "Email Sign-off" card.
    await user.click(screen.getByRole('heading', { name: 'Email Sign-off' }))

    const dialog = screen.getByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: /Delete/i }))

    expect(screen.queryByRole('heading', { name: 'Email Sign-off' })).not.toBeInTheDocument()
  })
})
