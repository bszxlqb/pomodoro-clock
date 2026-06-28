const { Tray, Menu, app, ipcMain } = require('electron')
const path = require('path')

let tray = null

function setupTray(mainWindow) {
  const iconPath = path.join(__dirname, '../build/icon.png')

  tray = new Tray(iconPath)
  tray.setToolTip('番茄时钟')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      click: () => {
        mainWindow.show()
      }
    },
    {
      label: '开始/暂停',
      click: () => {
        mainWindow.webContents.send('tray-action', 'toggle')
      }
    },
    {
      label: '重置',
      click: () => {
        mainWindow.webContents.send('tray-action', 'reset')
      }
    },
    {
      type: 'separator'
    },
    {
      label: '退出',
      click: () => {
        app.isQuiting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)

  tray.on('click', () => {
    mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show()
  })

  return tray
}

module.exports = { setupTray }
