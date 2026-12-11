/**
 * Integration test: a settings change is visible across the app
 * (WF-112 — the mic chosen in Audio shows up in the dictation status bar).
 */
import { describe, expect, it } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppProvider } from '@/store/AppStore'
import { AudioSettingsScreen } from '@/screens/settings/AudioSettingsScreen'
import { StatusBar } from '@/components/dictation/StatusBar'

function Harness({ initial = '/audio' }: { initial?: string }) {
  return (
    <MemoryRouter initialEntries={[initial]}>
      <AppProvider preloaded={{ authenticated: true, onboarded: true }}>
        <>
          <Routes>
            <Route path="/audio" element={<AudioSettingsScreen />} />
          </Routes>
          {/* Both screens share the store, so the status bar updates when Audio changes. */}
          <StatusBar />
        </>
      </AppProvider>
    </MemoryRouter>
  )
}

describe('settings changes propagate', () => {
  it('shows the newly selected microphone in the status bar', async () => {
    const user = userEvent.setup()
    render(<Harness />)

    // Starts on the dummy mic.
    expect(screen.getByText(/MacBook Pro Microphone/)).toBeInTheDocument()

    // Pick AirPods Pro from the first combobox on the page (Input Device).
    const [micSelect] = screen.getAllByRole('combobox')
    await user.selectOptions(micSelect, 'airpods-pro')

    expect(await screen.findByText(/AirPods Pro/)).toBeInTheDocument()
  })
})
