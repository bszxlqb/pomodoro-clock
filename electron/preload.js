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
  saveHistory: (history) => ipcRenderer.invoke('save-history', history),
  // 主进程定时器控制 - 避免后台节流
  startMainTimer: (initialTime) => ipcRenderer.send('timer-start', initialTime),
  pauseMainTimer: () => ipcRenderer.send('timer-pause'),
  resetMainTimer: (newTime) => ipcRenderer.send('timer-reset', newTime),
  onTimerTick: (callback) => {
    ipcRenderer.on('timer-tick', (_, time) => callback(time))
  },
  onTimerComplete: (callback) => {
    ipcRenderer.on('timer-complete', () => callback())
  },
  // 移除监听器
  removeTimerListeners: () => {
    ipcRenderer.removeAllListeners('timer-tick')
    ipcRenderer.removeAllListeners('timer-complete')
  }
})
