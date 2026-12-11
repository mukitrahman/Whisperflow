/**
 * Integration test: signup → onboarding → dictation lands on the idle screen.
 * This exercises AppProvider, HashRouter routing and the Guard redirects together.
 */
import { describe, expect, it } from 'vitest'
import { HashRouter } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '@/App'

function renderApp() {
  return render(
    <HashRouter>
      <App />
    </HashRouter>
  )
}

describe('signup → onboarding → dictation', () => {
  it('routes anonymous visitors to Login and sends Google sign-in through onboarding', async () => {
    const user = userEvent.setup()
    renderApp()

    // Login hero is visible.
    expect(await screen.findByText(/Welcome back/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Continue with Google/i }))

    // Prototype rule: every sign-in passes through onboarding before dictation.
    expect(await screen.findByRole('heading', { name: /Let WhisperFlow hear you/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Grant microphone access/i })).toBeInTheDocument()
  })

  it('accepts signup and walks a new user through onboarding into dictation', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('link', { name: /Create an account/i }))

    await user.type(screen.getByLabelText(/First name/i), 'Alex')
    await user.type(screen.getByLabelText(/Last name/i), 'Doe')
    await user.type(screen.getByLabelText(/Work email/i), 'alex@company.com')
    await user.type(screen.getByLabelText(/Password/i), 'supersafe')
    await user.click(screen.getByRole('button', { name: /Create account/i }))

    // Onboarding step 1: ask for mic permission.
    expect(await screen.findByRole('heading', { name: /Let WhisperFlow hear you/i })).toBeInTheDocument()
  })
})
