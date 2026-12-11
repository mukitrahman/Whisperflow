/**
 * Preload bridge: a small, safe API from the main process to the renderer.
 * The renderer reads it as `window.whisperflow` (typed in renderer/src/env.d.ts).
 */
import { contextBridge, ipcRenderer } from 'electron'

/** Commands the main process sends from the app menu or global shortcuts. */
export type AppCommand = 'toggle-dictation' | 'navigate'

/** A pre-filled drawer payload used by the Apps tab's test actions. */
export interface DrawerDraft {
  /** Target app id, e.g. 'slack'. */
  app: string
  /** Drawer heading, e.g. "Test Slack message". */
  title: string
  /** Body of the message/page/email. */
  text: string
  /** Send button label, e.g. "Send message". */
  actionLabel: string
  /** Confirmation shown after sending. */
  result: string
}

const api = {
  platform: process.platform,
  /** Subscribe to a menu/shortcut command. Returns an unsubscribe function. */
  onCommand(listener: (command: AppCommand, payload?: string) => void): () => void {
    const handler = (_e: unknown, command: AppCommand, payload?: string) => listener(command, payload)
    ipcRenderer.on('app-command', handler)
    return () => ipcRenderer.removeListener('app-command', handler)
  },
  /** Show the floating dictation drawer; optionally pre-fill it with a test draft. */
  openDictationDrawer(draft?: DrawerDraft): void {
    ipcRenderer.send('open-dictation-drawer', draft)
  },
  /** Open the same top drawer in command mode. */
  openCommandDrawer(): void {
    ipcRenderer.send('open-command-drawer')
  },
  /** Close the drawer from inside it (window.close() is unreliable in packaged builds). */
  closeDictationDrawer(): void {
    ipcRenderer.send('close-dictation-drawer')
  },
  /** Write to the system clipboard (the browser Clipboard API is unavailable on file://). */
  copyText(text: string): void {
    ipcRenderer.send('copy-text', text)
  }
}

contextBridge.exposeInMainWorld('whisperflow', api)

export type WhisperflowApi = typeof api
