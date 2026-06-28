const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  onTimerUpdate: (callback) => {
    ipcRenderer.on('timer-update', (_, time) => callback(time))
  },
  onStageChange: (callback) => {
    ipcRenderer.on('stage-change', (_, stage) => callback(stage))
  },
  minimizeToTray: () => ipcRenderer.send('minimize-to-tray'),
  quitApp: () => ipcRenderer.send('quit-app'),
  onTrayAction: (callback) => {
    ipcRenderer.on('tray-action', (_, action) => callback(action))
  },
  readMusicDirectory: () => ipcRenderer.invoke('read-music-directory'),
  // 设置存储相关
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  // 历史记录存储相关
  getHistory: () => ipcRenderer.invoke('get-history'),
  saveHistory: (history) => ipcRenderer.invoke('save-history', history)
})
