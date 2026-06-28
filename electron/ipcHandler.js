const { ipcMain, app } = require('electron')

function setupIpc(mainWindow, tray) {
  ipcMain.on('minimize-to-tray', () => {
    mainWindow.hide()
  })

  ipcMain.on('quit-app', () => {
    app.isQuiting = true
    app.quit()
  })

  ipcMain.on('update-tray-title', (_, title) => {
    if (tray) {
      tray.setToolTip(title)
    }
  })
}

module.exports = { setupIpc }
