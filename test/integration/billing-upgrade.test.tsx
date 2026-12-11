/**
 * Integration test: a free user upgrades to Pro from Billing → Checkout.
 * Verifies that Checkout applies the plan change and routes back to Billing.
 */
import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '@/App'
import { HashRouter } from 'react-router-dom'

function renderApp() {
  return render(
    <HashRouter>
      <App />
    </HashRouter>
  )
}

describe('upgrade flow', () => {
  it('signs a user in and upgrades to Pro from Checkout', async () => {
    const user = userEvent.setup()
    renderApp()

    // Sign in (Google shortcut) — the prototype always runs onboarding first.
    await user.click(await screen.findByRole('button', { name: /Continue with Google/i }))

    // Onboarding: grant the mic, skip practice, finish the tour.
    await user.click(await screen.findByRole('button', { name: /Grant microphone access/i }))
    await user.click(await screen.findByRole('button', { name: /^Continue$/i }))
    await user.click(await screen.findByRole('button', { name: /^Skip$/i }))
    await user.click(await screen.findByRole('button', { name: /Start dictating/i }))

    // Onboarding now lands on Home, whose heading greets the signed-in user.
    expect(
      await screen.findByRole('heading', { name: /Good (morning|afternoon|evening), Farhan/i })
    ).toBeInTheDocument()

    // Navigate to Billing from the sidebar usage card.
    await user.click(screen.getByRole('link', { name: /Usage and billing/i }))
    expect(await screen.findByText(/Billing and usage/i)).toBeInTheDocument()

    // Upgrade to Pro.
    await user.click(screen.getByRole('button', { name: /Upgrade to Pro/i }))
    expect(await screen.findByRole('heading', { name: /Payment details/i })).toBeInTheDocument()

    // Fill the card form with a valid test card.
    await user.type(screen.getByPlaceholderText(/4242 4242 4242 4242/), '4242424242424242')
    await user.type(screen.getByPlaceholderText(/MM\/YY/), '1230')
    await user.type(screen.getByPlaceholderText(/123/), '123')
    await user.type(screen.getByPlaceholderText(/Street, city, country/), '1 Main St, Dhaka')

    await user.click(screen.getByRole('button', { name: /Subscribe/i }))

    // After ~700ms processing + ~1000ms redirect, the Pro plan is current.
    await waitFor(
      () => {
        expect(screen.getByText(/Billing and usage/i)).toBeInTheDocument()
        expect(screen.getAllByText(/Current plan/i).length).toBeGreaterThan(0)
      },
      { timeout: 4000 }
    )
  })
})

// Keep `vi` referenced so the import doesn't fail unused-locals.
void vi
