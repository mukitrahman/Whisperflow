/**
 * Native menu.
 * - Keeps the macOS defaults (Edit cuts/copies/pastes, Window minimize/zoom) because the
 *   renderer disables body-level user-select, and the OS Edit menu is how inputs still
 *   work with Cmd+C/V.
 * - Adds a WhisperFlow app menu with "New Dictation", which sends `toggle-dictation` via the
 *   preload bridge. It has no accelerator: the ⌘⌥ chord is modifier-only, which Electron
 *   cannot register as a global hotkey, so the renderer handles it while the window is focused.
 */
import { BrowserWindow, Menu, type MenuItemConstructorOptions } from 'electron'

/** Send an AppCommand to every open window. */
function broadcast(command: 'toggle-dictation' | 'navigate', payload?: string): void {
  for (const win of BrowserWindow.getAllWindows()) {
    win.webContents.send('app-command', command, payload)
    if (!win.isFocused()) win.show()
  }
}

export function buildMenu(): void {
  const isMac = process.platform === 'darwin'

  const template: MenuItemConstructorOptions[] = [
    ...(isMac
      ? ([
          {
            label: 'WhisperFlow',
            submenu: [
              { role: 'about' },
              { type: 'separator' },
              { label: 'Settings…', accelerator: 'Cmd+,', click: () => broadcast('navigate', '/settings') },
              { type: 'separator' },
              { role: 'services' },
              { type: 'separator' },
              { role: 'hide' },
              { role: 'hideOthers' },
              { role: 'unhide' },
              { type: 'separator' },
              { role: 'quit' }
            ]
          }
        ] satisfies MenuItemConstructorOptions[])
      : []),
    {
      label: 'File',
      submenu: [
        {
          label: 'New Dictation',
          click: () => broadcast('toggle-dictation')
        },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' }
      ]
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        // ⌘R is reserved for AI Rephrase in the recorder, so reload moves to ⌘⇧R.
        { label: 'Reload', accelerator: 'CmdOrCtrl+Shift+R', click: (_item, win) => {
          if (win instanceof BrowserWindow) win.webContents.reload()
        } },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    { role: 'windowMenu' }
  ]

  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}
