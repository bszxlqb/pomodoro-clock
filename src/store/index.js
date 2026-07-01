import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { playAlarmSound, stopAlarmSound } from '../utils/audio'
import { saveHistory, getTodayHistory } from '../utils/storage'
import { DEFAULT_SETTINGS } from '../config/defaults'
import { applyTheme } from '../config/themes'

export const useTimerStore = defineStore('timer', () => {
  const settings = ref({ ...DEFAULT_SETTINGS })

  const currentStage = ref('work')
  const time = ref(settings.value.workMinutes * 60)
  const isRunning = ref(false)
  const pomodoroCount = ref(0)
  const history = ref([])

  let startTime = null

  const totalTime = computed(() => {
    const stageSettings = {
      work: settings.value.workMinutes,
      shortBreak: settings.value.shortBreakMinutes,
      longBreak: settings.value.longBreakMinutes
    }
    return stageSettings[currentStage.value] * 60
  })

  const progress = computed(() => {
    return ((totalTime.value - time.value) / totalTime.value) * 100
  })

  const formattedTime = computed(() => {
    const minutes = Math.floor(time.value / 60)
    const seconds = time.value % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  })

  async function loadSettings() {
    try {
      // 使用 electron-store 持久化存储，打包后也能正常保存
      const savedSettings = await window.electronAPI.getSettings()
      // 即使是空对象 {} 也进行合并，确保保存的空对象不会被跳过
      if (savedSettings !== null && savedSettings !== undefined) {
        // 合并保存的设置和默认设置，确保新字段存在
        settings.value = { ...DEFAULT_SETTINGS, ...savedSettings }
        time.value = settings.value.workMinutes * 60
        // 加载完成后立即应用主题
        applyTheme(settings.value.theme || 'default')
      }
    } catch (e) {
      console.error('Failed to load settings:', e)
    }
  }

  async function saveSettings() {
    try {
      // 彻底转换为普通对象，去除所有响应式代理
      const plainSettings = JSON.parse(JSON.stringify(settings.value))
      await window.electronAPI.saveSettings(plainSettings)
      return true
    } catch (e) {
      console.error('Failed to save settings:', e)
      throw e // 向上传播错误，便于调试
    }
  }

  function updateSettings(newSettings) {
    Object.assign(settings.value, newSettings)
    saveSettings() // 异步保存，不阻塞
    // 若切换了主题则立即应用
    if (newSettings.theme) {
      applyTheme(newSettings.theme)
    }
    if (!isRunning.value) {
      time.value = totalTime.value
    }
  }

  // 监听主进程定时器事件 - 避免后台节流
  function setupTimerListeners() {
    window.electronAPI.onTimerTick((newTime) => {
      time.value = newTime
    })

    window.electronAPI.onTimerComplete(() => {
      completeStage()
    })
  }

  function startTimer() {
    if (isRunning.value) return
    isRunning.value = true
    startTime = Date.now()
    // 使用主进程定时器，避免窗口后台时被 Chromium 节流
    window.electronAPI.startMainTimer(time.value)
  }

  function pauseTimer() {
    isRunning.value = false
    window.electronAPI.pauseMainTimer()
  }

  function resetTimer() {
    pauseTimer()
    time.value = totalTime.value
    startTime = null
  }

  function completeStage() {
    pauseTimer()

    if (settings.value.soundEnabled) {
      console.log('时间到！播放提醒音乐:', settings.value.alarmMusic)
      playAlarmSound(settings.value.volume, settings.value.alarmMusic)
    }

    if (currentStage.value === 'work') {
      pomodoroCount.value++
      saveHistory({
        id: Date.now(),
        startTime: new Date(startTime).toISOString(),
        endTime: new Date().toISOString(),
        duration: settings.value.workMinutes * 60,
        type: 'work',
        completed: true
      })
    }

    setNextStage()

    if (settings.value.autoStartNext) {
      setTimeout(() => startTimer(), 500)
    }
  }

  function setNextStage() {
    if (currentStage.value === 'work') {
      if (pomodoroCount.value % settings.value.longBreakInterval === 0) {
        currentStage.value = 'longBreak'
      } else {
        currentStage.value = 'shortBreak'
      }
    } else {
      currentStage.value = 'work'
    }
    time.value = totalTime.value
    // 同步新时间到主进程
    window.electronAPI.resetMainTimer(time.value)
  }

  function skipStage() {
    pauseTimer()
    setNextStage()
  }

  function setStage(stage) {
    if (isRunning.value) return
    currentStage.value = stage
    time.value = totalTime.value
  }

  async function getTodayCount() {
    const history = await getTodayHistory()
    return history.length
  }

  // 标记设置是否已加载完成
  let settingsLoaded = false
  let settingsPromise = null

  async function ensureSettingsLoaded() {
    if (settingsLoaded) return
    if (!settingsPromise) {
      settingsPromise = loadSettings()
    }
    await settingsPromise
    settingsLoaded = true
  }

  // 开始加载设置
  ensureSettingsLoaded()

  // 设置定时器监听器 - 使用主进程定时器避免后台节流
  setupTimerListeners()

  return {
    settings,
    currentStage,
    time,
    isRunning,
    pomodoroCount,
    history,
    totalTime,
    progress,
    formattedTime,
    startTimer,
    pauseTimer,
    resetTimer,
    skipStage,
    setStage,
    updateSettings,
    getTodayCount,
    ensureSettingsLoaded
  }
})
