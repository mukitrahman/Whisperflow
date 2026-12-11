/**
 * Electron main process.
 * Opens the single WhisperFlow window in a macOS style: hidden-inset title bar
 * with traffic lights, at 1280×800 to match the design artboards.
 * There is no backend; everything else lives in the renderer.
 */
import { join } from 'node:path'
import { app, BrowserWindow, clipboard, ipcMain, shell } from 'electron'
import { buildMenu } from './menu'
import { closeDictationDrawer, isDrawerOpen, openDictationDrawer } from './overlay'
import type { DrawerDraft } from '../preload'

let mainWindow: BrowserWindow | null = null

function createWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 680,
    title: 'WhisperFlow',
    backgroundColor: '#0c0c14',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 18 },
    show: false,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  // Show only once painted, so the user never sees a white flash. Force activation so a
  // double-click always brings the window to the front instead of opening behind.
  win.once('ready-to-show', () => {
    win.show()
    if (process.platform === 'darwin') app.focus({ steal: true })
  })

  mainWindow = win
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null
  })

  // Links to the outside world open in the default browser, not inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
  return win
}

app.setName('WhisperFlow')

app.whenReady().then(() => {
  buildMenu()
  ipcMain.on('open-dictation-drawer', (_e, draft?: DrawerDraft) => openDictationDrawer(draft))
  ipcMain.on('open-command-drawer', () => openDictationDrawer(undefined, 'command'))
  ipcMain.on('close-dictation-drawer', () => closeDictationDrawer())
  ipcMain.on('copy-text', (_e, text: string) => clipboard.writeText(text))
  createWindow()
  // macOS: clicking the dock icon reopens or restores the main window, even if it was
  // hidden or minimized (it does not exist only when the app is quitting).
  app.on('activate', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.show()
      mainWindow.focus()
      return
    }
    createWindow()
  })
})

app.on('window-all-closed', () => {
  // Single-window prototype: quit when the window closes so the next launch always
  // opens a desktop window instead of leaving a windowless process running.
  // Do not quit while the drawer is closing — its window is short-lived.
  if (isDrawerOpen()) return
  app.quit()
})
