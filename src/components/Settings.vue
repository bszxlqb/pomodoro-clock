<template>
  <div class="settings-overlay" @click.self="closeSettings">
    <div class="settings-panel">
      <div class="settings-header">
        <h2>⚙️ 设置</h2>
        <button class="close-btn" @click="closeSettings">✕</button>
      </div>

      <div class="settings-content">
        <div class="setting-group">
          <h3>🎨 主题皮肤</h3>
          <div class="theme-grid">
            <div
              v-for="theme in THEMES"
              :key="theme.id"
              class="theme-card"
              :class="{ active: settings.theme === theme.id }"
              @click="selectTheme(theme.id)"
              :title="theme.name"
            >
              <div class="theme-swatches">
                <span
                  v-for="(color, idx) in theme.preview"
                  :key="idx"
                  class="swatch"
                  :style="{ background: color }"
                ></span>
              </div>
              <div class="theme-label">
                <span class="theme-emoji">{{ theme.emoji }}</span>
                <span class="theme-name">{{ theme.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="setting-group">
          <h3>⏱️ 时间设置</h3>
          <div class="setting-item">
            <label>工作时间 (分钟)</label>
            <input
              type="number"
              v-model.number="settings.workMinutes"
              min="1"
              max="120"
            />
          </div>
          <div class="setting-item">
            <label>短休息时间 (分钟)</label>
            <input
              type="number"
              v-model.number="settings.shortBreakMinutes"
              min="1"
              max="60"
            />
          </div>
          <div class="setting-item">
            <label>长休息时间 (分钟)</label>
            <input
              type="number"
              v-model.number="settings.longBreakMinutes"
              min="5"
              max="120"
            />
          </div>
          <div class="setting-item">
            <label>长休息间隔 (番茄数)</label>
            <input
              type="number"
              v-model.number="settings.longBreakInterval"
              min="1"
              max="10"
            />
          </div>
        </div>

        <div class="setting-group">
          <h3>🔊 声音设置</h3>
          <div class="setting-item">
            <label>启用声音提醒</label>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.soundEnabled" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="setting-item" v-if="settings.soundEnabled">
            <label>音量: {{ settings.volume }}%</label>
            <input
              type="range"
              v-model.number="settings.volume"
              min="1"
              max="100"
              class="volume-slider"
            />
          </div>
          <div class="setting-item" v-if="settings.soundEnabled">
            <label>提醒音乐</label>
            <select v-model="settings.alarmMusic" class="music-select" @change="onMusicChange">
              <option value="default">🎵 默认提示音</option>
              <option v-for="file in musicList" :key="file.path" :value="file.path">
                🎵 {{ file.name }}
              </option>
            </select>
          </div>
          <div class="setting-item" v-if="settings.soundEnabled && settings.alarmMusic !== 'default'">
            <small style="color: #aaa; word-break: break-all;">
              已选择: {{ settings.alarmMusic }}
            </small>
          </div>
          <div class="setting-item" v-if="settings.soundEnabled && settings.alarmMusic !== 'default'">
            <label></label>
            <div class="music-buttons">
              <button class="btn btn-small test-music-btn" @click="testMusic">
                🔊 试听
              </button>
              <button class="btn btn-small stop-music-btn" @click="stopAlarmSound">
                🔇 停止
              </button>
            </div>
          </div>
          <div class="setting-item music-hint" v-if="settings.soundEnabled">
            <small>将音乐文件放入程序目录的 music 文件夹即可显示</small>
          </div>
        </div>

        <div class="setting-group">
          <h3>⚡ 自动开始</h3>
          <div class="setting-item">
            <label>自动开始下一阶段</label>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.autoStartNext" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div class="settings-footer">
        <button class="btn btn-secondary" @click="resetToDefaults">
          恢复默认
        </button>
        <button class="btn btn-primary" @click="saveSettings">
          保存设置
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useTimerStore } from '../store'
import { playAlarmSound, stopAlarmSound } from '../utils/audio'
import { THEMES, applyTheme } from '../config/themes'

const store = useTimerStore()

// 直接引用 store 的设置，避免竞态问题
const settings = reactive({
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
})

// 确保设置加载完成后再同步
async function loadSettingsFromStore() {
  // 等待设置加载完成
  if (store.ensureSettingsLoaded) {
    await store.ensureSettingsLoaded()
  }
  // 复制最新的设置值
  Object.assign(settings, {
    workMinutes: store.settings.workMinutes,
    shortBreakMinutes: store.settings.shortBreakMinutes,
    longBreakMinutes: store.settings.longBreakMinutes,
    longBreakInterval: store.settings.longBreakInterval,
    soundEnabled: store.settings.soundEnabled,
    volume: store.settings.volume,
    autoStartNext: store.settings.autoStartNext,
    alarmMusic: store.settings.alarmMusic || 'default',
    theme: store.settings.theme || 'default'
    // musicList 不需要保存，每次启动时从文件系统读取
  })
}

// 主题预览：点击卡片时即时应用，保存或关闭时确认/回滚
function selectTheme(themeId) {
  settings.theme = themeId
  applyTheme(themeId)
}

const musicList = ref([])
const emit = defineEmits(['close'])

// 加载 music 目录下的音乐文件
async function loadMusicList() {
  try {
    // 使用 Electron API 读取 music 目录
    if (window.electronAPI && window.electronAPI.readMusicDirectory) {
      const files = await window.electronAPI.readMusicDirectory()
      musicList.value = files
    } else {
      // 浏览器环境下的降级处理
      console.log('Electron API not available, music list loading skipped')
      musicList.value = []
    }
  } catch (error) {
    console.error('Failed to load music list:', error)
    musicList.value = []
  }
}

// 音乐选择变化时
function onMusicChange() {
  console.log('音乐选择变化:', settings.alarmMusic)
}

// 测试播放音乐
function testMusic() {
  stopAlarmSound()
  console.log('当前选择的音乐:', settings.alarmMusic)
  console.log('音乐列表:', musicList.value)
  if (settings.alarmMusic && settings.alarmMusic !== 'default') {
    console.log('播放自定义音乐:', settings.alarmMusic)
    playAlarmSound(settings.volume, settings.alarmMusic)
  } else {
    console.log('播放默认音乐')
    playAlarmSound(settings.volume)
  }
}

function closeSettings() {
  stopAlarmSound()
  // 关闭时若未保存，回滚主题到 store 中的值
  const storeTheme = store.settings.theme || 'default'
  if (settings.theme !== storeTheme) {
    applyTheme(storeTheme)
  }
  emit('close')
}

const saveSettings = () => {
  stopAlarmSound()
  console.log('保存设置:', settings)
  // 将响应式对象转换为普通对象再保存，只保存可序列化的字段
  const plainSettings = {
    workMinutes: settings.workMinutes,
    shortBreakMinutes: settings.shortBreakMinutes,
    longBreakMinutes: settings.longBreakMinutes,
    longBreakInterval: settings.longBreakInterval,
    soundEnabled: settings.soundEnabled,
    volume: settings.volume,
    autoStartNext: settings.autoStartNext,
    alarmMusic: settings.alarmMusic,
    theme: settings.theme
    // musicList 不需要保存，每次启动时从文件系统读取
  }
  store.updateSettings(plainSettings)
  emit('close')
}

const resetToDefaults = () => {
  Object.assign(settings, {
    workMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    longBreakInterval: 4,
    soundEnabled: true,
    volume: 80,
    autoStartNext: false,
    alarmMusic: 'default',
    theme: 'default'
  })
  applyTheme('default')
}

onMounted(() => {
  loadSettingsFromStore()
  loadMusicList()
})
</script>

<style scoped>
.settings-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.settings-panel {
  background: var(--card-bg);
  border-radius: 20px;
  width: 90%;
  max-width: 350px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.settings-header h2 {
  font-size: 20px;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.3s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.settings-content {
  padding: 20px;
}

.setting-group {
  margin-bottom: 25px;
}

.setting-group h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: var(--text-secondary);
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.setting-item label {
  font-size: 14px;
}

.setting-item input[type="number"] {
  width: 70px;
  padding: 8px 10px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  text-align: center;
}

.setting-item input[type="number"]:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.15);
}

.volume-slider {
  width: 100px;
  cursor: pointer;
}

.toggle-switch {
  position: relative;
  width: 50px;
  height: 26px;
  cursor: pointer;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 26px;
  transition: 0.3s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  border-radius: 50%;
  transition: 0.3s;
}

input:checked + .slider {
  background: var(--primary-gradient);
}

input:checked + .slider:before {
  transform: translateX(24px);
}

.settings-footer {
  display: flex;
  gap: 10px;
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.settings-footer button {
  flex: 1;
}

.music-select {
  padding: 8px 12px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  cursor: pointer;
  min-width: 150px;
}

.music-select option {
  background: #16213e;
  color: white;
}

.music-select:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.15);
}

.music-buttons {
  display: flex;
  gap: 8px;
}

.test-music-btn {
  background: var(--primary-gradient);
  border: none !important;
  padding: 6px 16px !important;
  font-size: 12px !important;
  border-radius: 15px !important;
}

.stop-music-btn {
  background: var(--work-color);
  border: none !important;
  padding: 6px 16px !important;
  font-size: 12px !important;
  border-radius: 15px !important;
}

.music-hint {
  color: var(--text-secondary);
  opacity: 0.7;
}

.music-hint small {
  display: block;
  text-align: center;
}

/* 主题选择器 */
.theme-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.theme-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.25s ease;
}

.theme-card:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.theme-card.active {
  border-color: var(--work-color);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 4px 15px var(--primary-shadow);
}

.theme-swatches {
  display: flex;
  gap: 4px;
  height: 24px;
  border-radius: 6px;
  overflow: hidden;
}

.swatch {
  flex: 1;
  height: 100%;
}

.theme-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-primary);
}

.theme-emoji {
  font-size: 14px;
}

.theme-name {
  font-weight: 500;
}
</style>
