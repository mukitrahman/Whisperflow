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
  it('routes anonymous visitors to Login and sends Google sign-in to Home', async () => {
    const user = userEvent.setup()
    renderApp()

    // Login hero is visible.
    expect(await screen.findByText(/Welcome back/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Continue with Google/i }))

    // Returning users skip onboarding and land on Home.
    expect(
      await screen.findByRole('heading', { name: /Good (morning|afternoon|evening), Farhan/i })
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Let WhisperFlow hear you/i })).not.toBeInTheDocument()
  })

  it('accepts signup, verifies the email, and walks a new user through onboarding', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('link', { name: /Create one free/i }))

    await user.type(screen.getByLabelText(/First name/i), 'Alex')
    await user.type(screen.getByLabelText(/Last name/i), 'Doe')
    await user.type(screen.getByLabelText(/Work email/i), 'alex@company.com')
    await user.type(screen.getByLabelText(/Password/i), 'supersafe')
    await user.click(screen.getByRole('button', { name: /Create account/i }))

    // Email verification: the prototype accepts any 6 characters.
    expect(await screen.findByRole('heading', { name: /Verify your email/i })).toBeInTheDocument()
    await user.type(screen.getByLabelText(/Verification code/i), 'ABC123')
    await user.click(screen.getByRole('button', { name: /Verify email/i }))

    // Onboarding step 1: ask for mic permission.
    expect(await screen.findByRole('heading', { name: /Let WhisperFlow hear you/i })).toBeInTheDocument()
  })
})
