<template>
  <div class="app" :class="currentStage">
    <div class="app-header">
      <h1>🍅 番茄时钟</h1>
      <button class="settings-btn" @click="showSettings = !showSettings">
        ⚙️
      </button>
    </div>

    <div class="stage-tabs">
      <button
        :class="{ active: currentStage === 'work' }"
        @click="changeStage('work')"
        :disabled="isRunning"
      >
        工作
      </button>
      <button
        :class="{ active: currentStage === 'shortBreak' }"
        @click="changeStage('shortBreak')"
        :disabled="isRunning"
      >
        短休息
      </button>
      <button
        :class="{ active: currentStage === 'longBreak' }"
        @click="changeStage('longBreak')"
        :disabled="isRunning"
      >
        长休息
      </button>
    </div>

    <Timer
      :time="time"
      :total-time="totalTime"
      :is-running="isRunning"
      :current-stage="currentStage"
      @start="startTimer"
      @pause="pauseTimer"
      @reset="resetTimer"
      @skip="skipStage"
      @stop-alarm="stopAlarm"
    />

    <div class="stats-bar">
      <span>🍅 今日完成: {{ todayCount }}</span>
      <span>📊 本周期: {{ pomodoroCount }}/{{ longBreakInterval }}</span>
    </div>

    <div class="tab-buttons">
      <button
        :class="{ active: activeTab === 'stats' }"
        @click="activeTab = 'stats'"
      >
        统计
      </button>
      <button
        :class="{ active: activeTab === 'history' }"
        @click="activeTab = 'history'"
      >
        历史
      </button>
    </div>

    <div class="tab-content">
      <Statistics v-if="activeTab === 'stats'" />
      <History v-if="activeTab === 'history'" />
    </div>

    <Settings
      v-if="showSettings"
      @close="showSettings = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useTimerStore } from './store'
import Timer from './components/Timer.vue'
import Settings from './components/Settings.vue'
import Statistics from './components/Statistics.vue'
import History from './components/History.vue'
import { stopAlarmSound } from './utils/audio'
import { applyTheme } from './config/themes'

const store = useTimerStore()

// 应用当前主题，并监听主题变化
applyTheme(store.settings.theme || 'default')
watch(
  () => store.settings.theme,
  (newTheme) => applyTheme(newTheme || 'default')
)
const showSettings = ref(false)
const activeTab = ref('stats')

const time = computed(() => store.time)
const totalTime = computed(() => store.totalTime)
const isRunning = computed(() => store.isRunning)
const currentStage = computed(() => store.currentStage)
const pomodoroCount = computed(() => store.pomodoroCount)
const longBreakInterval = computed(() => store.settings.longBreakInterval)

// 今日完成数：异步从磁盘读取，用 ref 承载结果
const todayCount = ref(0)
async function refreshTodayCount() {
  todayCount.value = await store.getTodayCount()
}
// 每次番茄计数变化（完成一次工作阶段）就刷新
watch(() => store.pomodoroCount, refreshTodayCount)

const startTimer = () => {
  stopAlarmSound()
  store.startTimer()
}
const pauseTimer = () => {
  stopAlarmSound()
  store.pauseTimer()
}
const resetTimer = () => {
  stopAlarmSound()
  store.resetTimer()
}
const skipStage = () => {
  stopAlarmSound()
  store.skipStage()
}
const changeStage = (stage) => store.setStage(stage)
const stopAlarm = () => stopAlarmSound()

onMounted(() => {
  refreshTodayCount()
  if (window.electronAPI) {
    window.electronAPI.onTrayAction((action) => {
      if (action === 'toggle') {
        isRunning.value ? pauseTimer() : startTimer()
      } else if (action === 'reset') {
        resetTimer()
      }
    })
  }
})
</script>

<style scoped>
.app {
  width: 100%;
  height: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  padding: 15px 20px 20px 20px;
  transition: background 0.5s ease;
  overflow-y: auto;
}

.app.work {
  background: var(--bg-gradient-work);
}

.app.shortBreak {
  background: var(--bg-gradient-short);
}

.app.longBreak {
  background: var(--bg-gradient-long);
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.app-header h1 {
  font-size: 24px;
  font-weight: 700;
}

.settings-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 5px;
  transition: transform 0.3s;
}

.settings-btn:hover {
  transform: rotate(30deg);
}

.stage-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.stage-tabs button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 20px;
  background: var(--surface-alpha);
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s;
}

.stage-tabs button.active {
  background: var(--primary-gradient);
  color: #fff;
}

.stage-tabs button:hover:not(:disabled) {
  filter: brightness(1.15);
}

.stage-tabs button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.stats-bar {
  display: flex;
  justify-content: space-around;
  padding: 15px;
  background: var(--surface-alpha);
  border-radius: 15px;
  margin-bottom: 15px;
  font-size: 14px;
  color: var(--text-secondary);
}

.tab-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.tab-buttons button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 10px;
  background: var(--surface-alpha);
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.tab-buttons button.active {
  background: var(--primary-gradient);
  color: #fff;
}

.tab-content {
  flex: 1;
  overflow-y: auto;
}
</style>
