/// <reference types="vite/client" />
import type { WhisperflowApi } from '../../preload'

declare global {
  interface Window {
    /** Present inside Electron; undefined in tests and in a plain browser. */
    whisperflow?: WhisperflowApi
  }
}
