const { app, BrowserWindow, Tray, Menu, ipcMain } = require('electron')
const path = require('path')
const Store = require('electron-store')

// 初始化持久化存储 - 默认设置由前端统一管理
const store = new Store({
  name: 'pomodoro-config',
  defaults: {
    settings: {},
    history: []
  }
})

let mainWindow
let tray

// 后台定时器 - 使用 Node.js 的 setInterval 避免 Chromium 节流
let timerInterval = null
let currentTime = 0
let isTimerRunning = false

/**
 * 统一的资源路径解析函数
 * 解决开发环境和打包环境路径不一致的问题
 */
function getAssetPath(relativePath) {
  if (app.isPackaged) {
    // 打包后：从 app.asar 内部读取
    return path.join(app.getAppPath(), relativePath)
  } else {
    // 开发环境：从项目根目录读取
    return path.join(__dirname, '../', relativePath)
  }
}

// 设置中文菜单栏
function setupMenu() {
  const template = [
    {
      label: '文件',
      submenu: [
        {
          label: '最小化到托盘',
          accelerator: 'Ctrl+M',
          click: () => {
            mainWindow.hide()
          }
        },
        {
          label: '显示窗口',
          accelerator: 'Ctrl+Shift+M',
          click: () => {
            mainWindow.show()
          }
        },
        { type: 'separator' },
        {
          label: '退出',
          accelerator: 'Ctrl+Q',
          click: () => {
            app.isQuiting = true
            app.quit()
          }
        }
      ]
    },
    {
      label: '编辑',
      submenu: [
        { label: '撤销', accelerator: 'Ctrl+Z', role: 'undo' },
        { label: '重做', accelerator: 'Ctrl+Y', role: 'redo' },
        { type: 'separator' },
        { label: '剪切', accelerator: 'Ctrl+X', role: 'cut' },
        { label: '复制', accelerator: 'Ctrl+C', role: 'copy' },
        { label: '粘贴', accelerator: 'Ctrl+V', role: 'paste' },
        { label: '全选', accelerator: 'Ctrl+A', role: 'selectAll' }
      ]
    },
    {
      label: '视图',
      submenu: [
        { label: '重新加载', accelerator: 'Ctrl+R', role: 'reload' },
        { label: '强制重新加载', accelerator: 'Ctrl+Shift+R', role: 'forceReload' },
        { label: '开发者工具', accelerator: 'F12', role: 'toggleDevTools' },
        { type: 'separator' },
        { label: '实际大小', accelerator: 'Ctrl+0', role: 'resetZoom' },
        { label: '放大', accelerator: 'Ctrl+=', role: 'zoomIn' },
        { label: '缩小', accelerator: 'Ctrl+-', role: 'zoomOut' },
        { type: 'separator' },
        { label: '全屏', accelerator: 'F11', role: 'togglefullscreen' }
      ]
    },
    {
      label: '帮助',
      submenu: [
        {
          label: '关于番茄时钟',
          click: () => {
            app.showAboutPanel()
          }
        }
      ]
    }
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

function setupTray() {
  try {
    const iconPath = getAssetPath('build/icon.png')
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
  } catch (e) {
    console.log('Tray setup skipped:', e.message)
  }
}

const fs = require('fs').promises

// 定时器控制函数 - 在主进程运行，避免后台节流
function startMainTimer(initialTime) {
  if (isTimerRunning) return
  isTimerRunning = true
  currentTime = initialTime

  timerInterval = setInterval(() => {
    if (currentTime > 0) {
      currentTime--
      mainWindow?.webContents.send('timer-tick', currentTime)
    } else {
      pauseMainTimer()
      mainWindow?.webContents.send('timer-complete')
    }
  }, 1000)
}

function pauseMainTimer() {
  isTimerRunning = false
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

function resetMainTimer(newTime) {
  pauseMainTimer()
  currentTime = newTime
  mainWindow?.webContents.send('timer-tick', currentTime)
}

function setupIpc() {
  // 设置存储相关 IPC
  ipcMain.handle('get-settings', () => {
    const settings = store.get('settings')
    console.log('GET settings:', settings)
    return settings
  })

  ipcMain.handle('save-settings', (_, settings) => {
    console.log('SAVE settings:', settings)
    store.set('settings', settings)
    // 保存后立即读取验证
    const saved = store.get('settings')
    console.log('VERIFIED saved settings:', saved)
    return true
  })

  // 历史记录存储相关 IPC
  ipcMain.handle('get-history', () => {
    return store.get('history')
  })

  ipcMain.handle('save-history', (_, history) => {
    store.set('history', history)
    return true
  })
  ipcMain.on('minimize-to-tray', () => {
    mainWindow.hide()
  })

  ipcMain.on('quit-app', () => {
    app.isQuiting = true
    app.quit()
  })

  // 定时器控制 IPC - 使用主进程定时器避免后台节流
  ipcMain.on('timer-start', (_, initialTime) => {
    startMainTimer(initialTime)
  })

  ipcMain.on('timer-pause', () => {
    pauseMainTimer()
  })

  ipcMain.on('timer-reset', (_, newTime) => {
    resetMainTimer(newTime)
  })

  // 读取 music 目录下的音频文件
  ipcMain.handle('read-music-directory', async () => {
    try {
      // 音乐文件始终放在程序可执行文件同级目录
      const baseDir = app.isPackaged
        ? path.dirname(app.getPath('exe'))
        : process.cwd()

      const musicDir = path.join(baseDir, 'music')

      try {
        await fs.access(musicDir)
      } catch {
        await fs.mkdir(musicDir, { recursive: true })
        return []
      }

      const files = await fs.readdir(musicDir)
      const audioExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac']
      return files
        .filter(file => audioExtensions.includes(path.extname(file).toLowerCase()))
        .map(file => ({
          name: file,
          path: 'file:///' + path.join(musicDir, file).replace(/\\/g, '/')
        }))
    } catch (error) {
      console.error('Failed to read music directory:', error)
      return []
    }
  })
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 700,
    resizable: true,
    frame: true,
    title: '番茄时钟',
    minWidth: 400,
    minHeight: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      webSecurity: false
    }
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.on('close', (e) => {
    if (!app.isQuiting) {
      e.preventDefault()
      mainWindow.hide()
    }
    return false
  })

  setupTray()
  setupIpc()
  setupMenu()
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
