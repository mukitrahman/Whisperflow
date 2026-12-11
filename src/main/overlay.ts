/**
 * Floating dictation drawer: a frameless, transparent, always-on-top window anchored
 * top-center of the screen so it reads as dropping from the MacBook notch. It loads the
 * renderer's /overlay route and closes itself after its countdown (see DictationOverlay).
 *
 * The renderer owns the dictation lifetime: it starts the 5-second countdown after the
 * transcript finishes and asks to close over IPC instead of calling window.close()
 * (unreliable in packaged builds). A 60-second fallback timer guarantees the drawer never
 * lingers. When it closes, the main window is restored, so the app never appears "closed".
 *
 * A `draft` (from the Apps test buttons) or a command-mode request is passed through the
 * overlay URL; both are interactive, so they wait for the user rather than the 5s countdown.
 */
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { app, BrowserWindow, screen } from 'electron'
import type { DrawerDraft } from '../preload'

const WIDTH = 640
const HEIGHT = 210
const COMMAND_HEIGHT = 360
/** Safety net only — the renderer closes the drawer after the dictation plus its countdown. */
const FALLBACK_MS = 60_000

export type DrawerMode = 'dictation' | 'command'

let drawer: BrowserWindow | null = null
let lifetime: ReturnType<typeof setTimeout> | null = null
let restore: { win: BrowserWindow | null; visible: boolean; focused: boolean } = {
  win: null,
  visible: false,
  focused: false
}

export function isDrawerOpen(): boolean {
  return Boolean(drawer && !drawer.isDestroyed())
}

export function closeDictationDrawer(): void {
  if (drawer && !drawer.isDestroyed()) drawer.close()
}

function armLifetime(): void {
  if (lifetime) clearTimeout(lifetime)
  lifetime = setTimeout(() => {
    if (drawer && !drawer.isDestroyed()) drawer.close()
  }, FALLBACK_MS)
}

function disarmLifetime(): void {
  if (lifetime) clearTimeout(lifetime)
  lifetime = null
}

function drawerUrl(draft?: DrawerDraft, mode: DrawerMode = 'dictation'): string {
  const suffix =
    mode === 'command' ? '?mode=command' : draft ? `?draft=${encodeURIComponent(JSON.stringify(draft))}` : ''
  const hash = `#/overlay${suffix}`
  if (process.env.ELECTRON_RENDERER_URL) return `${process.env.ELECTRON_RENDERER_URL}${hash}`
  return `${pathToFileURL(join(__dirname, '../renderer/index.html')).toString()}${hash}`
}

export function openDictationDrawer(draft?: DrawerDraft, mode: DrawerMode = 'dictation'): void {
  const height = mode === 'command' ? COMMAND_HEIGHT : HEIGHT

  // Re-summoning while it is open restarts the stream / swaps in the new draft.
  if (drawer && !drawer.isDestroyed()) {
    if (draft) disarmLifetime()
    else armLifetime()
    drawer.setSize(WIDTH, height)
    drawer.show()
    drawer.focus()
    drawer.loadURL(drawerUrl(draft, mode))
    return
  }

  const windows = BrowserWindow.getAllWindows()
  const main = windows.find((w) => w.isVisible()) ?? windows[0] ?? null
  restore = { win: main, visible: main?.isVisible() ?? false, focused: main?.isFocused() ?? false }

  const display = screen.getPrimaryDisplay()
  const { workArea } = display

  drawer = new BrowserWindow({
    width: WIDTH,
    height,
    // Just below the menu bar, centered — the drawer animates down from the top edge.
    x: Math.round(workArea.x + (workArea.width - WIDTH) / 2),
    y: workArea.y,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    hasShadow: false,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    show: false,
    acceptFirstMouse: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  drawer.setAlwaysOnTop(true, 'floating')
  // Do NOT pin the drawer to all workspaces: on macOS that hides the app's main window
  // while the drawer is open, which looks like the app closed. Keep it on the current space.
  drawer.once('ready-to-show', () => {
    drawer?.show()
    drawer?.focus()
  })
  if (draft) disarmLifetime()
  else armLifetime()

  drawer.on('closed', () => {
    if (lifetime) clearTimeout(lifetime)
    lifetime = null
    drawer = null

    // Put the user back where they were: if the main window was visible/focused when the
    // drawer opened, make sure it is again (this is what stops the app "disappearing").
    const win = restore.win
    if (win && !win.isDestroyed()) {
      if (restore.visible && !win.isVisible()) win.show()
      if (restore.focused) {
        if (process.platform === 'darwin') {
          app.show()
          app.focus({ steal: true })
        }
        win.show()
        win.focus()
      }
    }

    if (BrowserWindow.getAllWindows().length === 0) app.quit()
  })

  drawer.loadURL(drawerUrl(draft, mode))
}
