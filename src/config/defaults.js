// 共享的默认配置 - 主进程和渲染进程共用
export const DEFAULT_SETTINGS = {
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
  soundEnabled: true,
  volume: 80,
  autoStartNext: false,
  alarmMusic: 'default',
  theme: 'default'
  // musicList 不需要保存，每次启动时从文件系统读取
}

export const DEFAULT_HISTORY = []
